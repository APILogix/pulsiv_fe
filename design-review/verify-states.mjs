import fs from 'node:fs';
const output=process.env.DESIGN_CHECK_DIR || 'design-review/phase-05';
fs.mkdirSync(output,{recursive:true});
const source = fs.readFileSync('scripts/audit-cwv.mjs', 'utf8').replace(/main\(\);\s*$/, '');
const { ChromeRunner, CdpSession } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const runner = new ChromeRunner();
const checks = [];
let session;
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const evaluate = async expression => (await session.send('Runtime.evaluate', { expression, returnByValue: true })).result.value;
async function waitFor(expression) {
  for (let i = 0; i < 200; i++) { if (await evaluate(expression)) return; await pause(200); }
  throw new Error('Timed out: ' + expression);
}
function check(name, passed, actual) { checks.push({ name, passed: !!passed, actual }); if (!passed) throw new Error(name); }
try {
  await runner.launch();
  session = new CdpSession(await runner.getPageTarget());
  await session.connect();
  await session.send('Page.enable');
  await session.send('Runtime.enable');
  await session.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 900, deviceScaleFactor: 1, mobile: false });
  await session.send('Page.navigate', { url: 'http://127.0.0.1:5178/design-review/loading-fixture.html' });
  await waitFor('!!window.loadingPresentationResults');
  const result = JSON.parse(await evaluate('JSON.stringify(window.loadingPresentationResults)'));
  check('Skeleton reserves 200px before becoming visible', result.before.state === 'reserved' && result.before.height === 200, result);
  check('Slow loading becomes visible without resizing', result.after.state === 'visible' && result.after.height === 200, result);
  check('A 40ms loading state never flashes its skeleton', !result.flashed, result);
  await session.send('Page.navigate', { url: 'http://127.0.0.1:5178/error-preview' });
  await waitFor("!!document.querySelector('h1') && !document.querySelector('.boot-splash')");
  check('Technical diagnostics start collapsed', await evaluate("!!document.querySelector('details') && !document.querySelector('details').open"));
  const capture = await session.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(output+'/error-360.png', Buffer.from(capture.data, 'base64'));
} catch (error) {
  checks.push({ name: 'Run error', passed: false, error: error.message, state: session ? await evaluate('document.body.innerText.slice(0,1000)') : null });
  process.exitCode = 1;
} finally {
  fs.writeFileSync(output+'/browser-states.json', JSON.stringify({ checks }, null, 2));
  console.log(JSON.stringify(checks, null, 2));
  session?.close();
  runner.kill();
  setTimeout(() => process.exit(process.exitCode ?? 0), 1500);
}
