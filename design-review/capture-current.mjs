// Isolated Chromium visual audit. API fixtures exist only in this browser
// session; application API calls, authentication and data flow are untouched.
import fs from 'node:fs';
import path from 'node:path';
const harness = fs.readFileSync('scripts/audit-cwv.mjs', 'utf8').replace(/main\(\);\s*$/, '');
const { ChromeRunner, CdpSession, AUTH_SEED_SCRIPT } = await import('data:text/javascript;base64,' + Buffer.from(harness).toString('base64'));
const output = path.resolve(process.env.DESIGN_CAPTURE_DIR || 'design-review/after');
fs.mkdirSync(output, { recursive: true });
const runner = new ChromeRunner();
let cdp;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const selectedPages = process.argv.slice(2);
const prior = selectedPages.length && fs.existsSync(path.join(output, 'browser-audit.json')) ? JSON.parse(fs.readFileSync(path.join(output, 'browser-audit.json'), 'utf8')) : null;
const results = prior ? prior.results.filter(r => !selectedPages.includes(r.page)) : [];
const requests = new Set();
const exceptions = [];
const org = { id: 'org_1', name: 'Acme · visual audit fixture', slug: 'acme', role: 'owner', isCurrent: true, status: 'active' };
const user = { id: 'u_audit_admin', email: 'auditor@example.test', name: 'Visual Auditor', first_name: 'Visual', last_name: 'Auditor', is_admin: true, email_verified: true };
const fixture = request => {
  const p = new URL(request.url).pathname;
  if (p.includes('/organizations/by-slug/')) return { data: org };
  if (p === '/organizations') return { data: [org], meta: { total: 1, hasNext: false } };
  if (/\/members\/me$/.test(p)) return { data: { ...user, userId: user.id, role: 'owner', status: 'active' } };
  if (/\/auth\/(me|profile)$/.test(p)) return { data: user };
  if (/\/organizations\/org_1$/.test(p)) return { data: org };
  if (p.endsWith('/settings')) return { data: { dataRegion: 'us-east-1', dataRetentionDays: 30, auditLogRetentionDays: 90, name: org.name } };
  return { data: [], items: [], summary: {}, statistics: {}, meta: { total: 0, hasNext: false }, pagination: { hasNext: false } };
};
try {
  await runner.launch();
  cdp = new CdpSession(await runner.getPageTarget());
  await cdp.connect();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  cdp.on('Runtime.exceptionThrown', ({ exceptionDetails }) => exceptions.push(exceptionDetails.exception?.description ?? exceptionDetails.text));
  await cdp.send('Fetch.enable', { patterns: [{ resourceType: 'XHR' }, { resourceType: 'Fetch' }] });
  cdp.on('Fetch.requestPaused', async ({ requestId, request }) => {
    try {
      // Vite's dependency and HMR requests must retain their real responses.
      if (new URL(request.url).origin === 'http://127.0.0.1:5178') return await cdp.send('Fetch.continueRequest', { requestId });
      requests.add(request.method + ' ' + new URL(request.url).pathname);
      await cdp.send('Fetch.fulfillRequest', { requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }, { name: 'Access-Control-Allow-Origin', value: 'http://127.0.0.1:5178' }, { name: 'Access-Control-Allow-Credentials', value: 'true' }, { name: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, PATCH, DELETE, OPTIONS' }, { name: 'Access-Control-Allow-Headers', value: 'authorization, content-type, x-org-id, x-organization-id, x-project-id, idempotency-key, x-request-id' }], body: Buffer.from(request.method === 'OPTIONS' ? '' : JSON.stringify(fixture(request))).toString('base64') });
    } catch (error) { exceptions.push('fixture: ' + error.message); }
  });
  const pages = [
    { key: 'login', route: '/auth/login' },
    { key: 'register', route: '/auth/register' },
    { key: 'recovery', route: '/auth/forgot-password' },
    { key: 'dashboard', route: '/acme/dashboard' },
    { key: 'observe', route: '/acme/observability' },
    { key: 'projects', route: '/acme/projects' },
    { key: 'incidents', route: '/acme/alerts/incidents' },
    { key: 'settings', route: '/acme/admin/settings' },
  ].filter(page => !selectedPages.length || selectedPages.includes(page.key));
  // Startup compiles the first lazy modules once; later captures remain bounded.
  for (const page of pages) {
    for (const theme of ['light', 'dark']) {
      const seed = await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: AUTH_SEED_SCRIPT + '\nlocalStorage.setItem("lynktrace-theme", ' + JSON.stringify(theme) + ');' });
      for (const width of (process.env.DESIGN_WIDTHS || "1440,360,768,1024").split(",").map(Number)) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
        await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
        const errorsBefore = exceptions.length;
        await cdp.send('Page.navigate', { url: 'http://127.0.0.1:5178' + page.route });
        let metrics;
        for (let attempt = 0; attempt < 150; attempt++) {
          await sleep(200);
          const response = await cdp.send('Runtime.evaluate', { expression: `JSON.stringify({url:location.pathname, theme:document.documentElement.dataset.theme, text:document.body.innerText.slice(0,1800), boot:!!document.querySelector('.boot-splash'), h1:document.querySelector('h1')?.textContent, width:innerWidth, scrollWidth:document.documentElement.scrollWidth, bodyWidth:document.body.scrollWidth, mainWidth:document.querySelector('#main-content')?.scrollWidth, background:getComputedStyle(document.body).backgroundColor, smallTargets:[...document.querySelectorAll('button,a,input:not([type=hidden]),select')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&(r.width<44||r.height<44)}).length})`, returnByValue: true });
          try { metrics = JSON.parse(response.result.value); } catch { continue; }
          const gate = await cdp.send('Runtime.evaluate', { expression: `!!document.querySelector('.route-gate[data-gate="hidden"]')`, returnByValue: true });
          if (!metrics.boot && !gate.result.value && (metrics.h1 || /Something went wrong|Page not found/i.test(metrics.text))) break;
        }
        await sleep(300);
        const geometry = await cdp.send('Runtime.evaluate', { expression: `JSON.stringify({mainClientWidth:document.querySelector('#main-content')?.clientWidth,gated:!!document.querySelector('.route-gate[data-gate="hidden"]')})`, returnByValue: true });
        Object.assign(metrics, JSON.parse(geometry.result.value));
        const result = { page: page.key, requestedRoute: page.route, expectedTheme: theme, width, ...metrics, exceptions: exceptions.slice(errorsBefore) };
        if (width === 360 || width === 1440) {
          const name = page.key + '-' + theme + '-' + width + '.png';
          const capture = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
          fs.writeFileSync(path.join(output, name), Buffer.from(capture.data, 'base64'));
          result.screenshot = name;
        }
        results.push(result);
        fs.writeFileSync(path.join(output, 'browser-audit.json'), JSON.stringify({ engine: 'Chrome headless via CDP; emulated CSS viewports, not physical devices or synthesized touch', baseline: 'Approved redesign current worktree', fixtures: 'Existing CWV auth seed, explicit org/profile fixtures and empty API collections; no live backend calls', requests: [...requests], results }, null, 2) + '\n');
        console.log(JSON.stringify({ page: page.key, theme, width, resolved: metrics?.url, heading: metrics?.h1, overflow: metrics?.scrollWidth > width, smallTargets: metrics?.smallTargets, errors: result.exceptions.length }));
      }
      await cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier: seed.identifier });
    }
  }
} finally {
  cdp?.close();
  runner.kill();
}

setTimeout(() => process.exit(0), 1500);
