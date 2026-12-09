import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
const source = fs.readFileSync('scripts/audit-cwv.mjs', 'utf8').replace(/main\(\);\s*$/, '');
const { ChromeRunner, CdpSession } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const runner = new ChromeRunner();
const output = path.resolve(process.env.DESIGN_CHECK_DIR || 'design-review/phase-02');
fs.mkdirSync(output, { recursive: true });
const checks = [];
const exceptions = [];
let session;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const evaluate = async expression => (await session.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
async function waitFor(expression) {
  for (let i = 0; i < 80; i++) { if (await evaluate(expression)) return; await pause(200); }
  throw new Error('Timed out: ' + expression);
}
function check(name, passed, actual) {
  checks.push({ name, passed: !!passed, actual });
  if (!passed) throw new Error(name + ': ' + JSON.stringify(actual));
}
async function screenshot(name) {
  const capture = await session.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(output, name), Buffer.from(capture.data, 'base64'));
}
try {
  await runner.launch();
  session = new CdpSession(await runner.getPageTarget());
  await session.connect();
  await session.send('Page.enable');
  await session.send('Runtime.enable');
  session.on('Runtime.exceptionThrown', event => exceptions.push(event.exceptionDetails.exception?.description ?? event.exceptionDetails.text));
  await session.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  const seed = await session.send('Page.addScriptToEvaluateOnNewDocument', { source: "localStorage.setItem('lynktrace-theme','light');" });
  await session.send('Fetch.enable', { patterns: [{ urlPattern: '*src/main.tsx*' }] });
  session.on('Fetch.requestPaused', ({ requestId }) => session.send('Fetch.fulfillRequest', { requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'text/javascript' }], body: '' }));
  await session.send('Page.navigate', { url: 'http://127.0.0.1:5178/auth/login' });
  await waitFor("document.readyState === 'complete' && !!window.__lynkTheme");
  const early = JSON.parse(await evaluate("JSON.stringify({theme:document.documentElement.dataset.theme,scheme:document.documentElement.style.colorScheme,background:getComputedStyle(document.body).backgroundColor,boot:!!document.querySelector('.boot-splash')})"));
  check('Stored light preference before React, despite dark OS', early.theme === 'light' && early.scheme === 'light' && early.background === 'rgb(244, 242, 238)' && early.boot, early);
  await screenshot('boot-light-before-react.png');
  await session.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: seed.identifier });
  await session.send('Fetch.disable');
  await session.send('Page.reload');
  await waitFor("!!document.querySelector('input[type=email]')");
  await evaluate("document.querySelector('button[aria-label=\"Switch to dark theme\"]').click()");
  await waitFor("document.documentElement.dataset.theme === 'dark'");
  check('Manual toggle persists', await evaluate("localStorage.getItem('lynktrace-theme') === 'dark'"));
  await screenshot('login-dark-1440.png');
  await session.send('Page.reload');
  await waitFor("!!document.querySelector('input[type=email]')");
  check('Manual selection survives reload', await evaluate("document.documentElement.dataset.theme === 'dark'"));
  await evaluate("localStorage.setItem('lynktrace-theme','system')");
  await session.send('Page.reload');
  await waitFor("!!document.querySelector('input[type=email]')");
  await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await waitFor("document.documentElement.dataset.theme === 'light'");
  check('System preference responds to OS changes', true);
  await evaluate("document.querySelector('button[aria-label=\"Switch to dark theme\"]').click()");
  await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  check('Manual choice stays independent of OS preference', await evaluate("document.documentElement.dataset.theme === 'dark'"));
  await session.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 900, deviceScaleFactor: 1, mobile: false });
  await screenshot('login-dark-360.png');
  await evaluate("document.querySelector('button[aria-label=\"Switch to light theme\"]').click()");
  await waitFor("document.documentElement.dataset.theme === 'light'");
  await screenshot('login-light-360.png');
  const target = await session.send('Target.createTarget', { url: 'http://127.0.0.1:5178/auth/login' });
  const port = runner.wsEndpoint.match(/:(\d+)\//)[1];
  const tabs = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
  const sibling = new CdpSession(tabs.find(tab => tab.id === target.targetId).webSocketDebuggerUrl);
  await sibling.connect();
  await pause(500);
  await sibling.send('Runtime.evaluate', { expression: "localStorage.setItem('lynktrace-theme','dark')" });
  await waitFor("document.documentElement.dataset.theme === 'dark'");
  check('A real sibling-tab storage change updates the theme', true);
  sibling.close();
  await session.send('Target.closeTarget', { targetId: target.targetId });
  const blocked = await session.send('Page.addScriptToEvaluateOnNewDocument', { source: "Storage.prototype.getItem = () => { throw new Error('storage disabled') }; Storage.prototype.setItem = () => { throw new Error('storage disabled') };" });
  await session.send('Page.reload');
  await waitFor("!!document.querySelector('input[type=email]')");
  check('Disabled storage falls back to the current OS theme', await evaluate("document.documentElement.dataset.theme === 'light'"));
  await evaluate("document.querySelector('button[aria-label=\"Switch to dark theme\"]').click()");
  await waitFor("document.documentElement.dataset.theme === 'dark'");
  check('Manual toggle still works with disabled storage', true);
  await session.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: blocked.identifier });
} catch (error) {
  const state = session ? await evaluate("JSON.stringify({url:location.href,state:document.readyState,theme:document.documentElement.dataset.theme,runtime:!!window.__lynkTheme,text:document.body?.innerText.slice(0,800)})") : null;
  checks.push({ name: 'Run error', passed: false, error: error.message, state, exceptions });
  process.exitCode = 1;
} finally {
  fs.writeFileSync(path.join(output, 'browser-checks.json'), JSON.stringify({ engine: 'Chrome headless via CDP, CSS viewport emulation', checks }, null, 2) + '\n');
  console.log(JSON.stringify(checks, null, 2));
  session?.close();
  if (runner.userDataDir) {
    const cleanup = path.resolve(runner.userDataDir);
    if (!cleanup.startsWith(path.resolve(os.tmpdir()) + path.sep) || !path.basename(cleanup).startsWith('cwv_chrome_')) {
      console.error('Unexpected browser cleanup path; leaving it untouched.');
      process.exitCode = 1;
    } else {
      runner.kill();
    }
  }
  setTimeout(() => process.exit(process.exitCode ?? 0), 1500);
}
