// Isolated Chromium visual audit. API fixtures exist only in this browser
// session; application API calls, authentication and data flow are untouched.
import fs from 'node:fs';
import path from 'node:path';
const harness = fs.readFileSync('scripts/audit-cwv.mjs', 'utf8').replace(/main\(\);\s*$/, '');
const { ChromeRunner, CdpSession, AUTH_SEED_SCRIPT } = await import('data:text/javascript;base64,' + Buffer.from(harness).toString('base64'));
const censusSeed = AUTH_SEED_SCRIPT.replace("pathname.startsWith('/auth')", "(pathname.startsWith('/auth') && !['/auth/security','/auth/sessions','/auth/step-up'].includes(pathname))") + '\nif (["/auth/login/mfa","/auth/login/backup-code"].includes(location.pathname)) history.replaceState({usr:{challengeId:"visual-fixture",deviceType:"totp",availableMethods:[]},key:"visual",idx:0},"");';
const baseURL = process.env.DESIGN_BASE_URL || 'http://127.0.0.1:5178';
const output = path.resolve(process.env.DESIGN_CAPTURE_DIR || 'design-review/phase-06');
fs.mkdirSync(output, { recursive: true });
const runner = new ChromeRunner();
let cdp;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function saveManifest(value) {
  const target = path.join(output, 'browser-audit.json');
  const temporary = target + '.pending';
  for (let attempt=0; attempt<20; attempt++) {
    try { fs.writeFileSync(temporary, JSON.stringify(value,null,2)+'\n'); fs.renameSync(temporary,target); return; }
    catch (error) { if (attempt===19) throw error; await sleep(200); }
  }
}
const selectedPages = process.argv.slice(2);
const prior = selectedPages.length && fs.existsSync(path.join(output, 'browser-audit.json')) ? JSON.parse(fs.readFileSync(path.join(output, 'browser-audit.json'), 'utf8')) : null;
const results = prior ? prior.results.filter(r => !selectedPages.includes(r.page)) : [];
const requests = new Set();
const exceptions = [];
const org = { id: 'org_1', name: 'Acme · visual audit fixture', slug: 'acme', role: 'owner', isCurrent: true, status: 'active' };
const user = { id: 'u_audit_admin', email: 'auditor@example.test', name: 'Visual Auditor', first_name: 'Visual', last_name: 'Auditor', is_admin: true, email_verified: true };
const reviewProject = {id:'proj_1',publicId:'proj_1',orgId:'org_1',name:'Production',slug:'prod',description:'Visual review fixture',status:'active',timezone:'UTC',tags:[],icon:null,metadata:{},archivedAt:null,deletedAt:null,deletedBy:null,createdAt:'2026-11-01T00:00:00Z',updatedAt:'2026-11-01T00:00:00Z',version:1};
const reviewSettings = {id:'settings_1',projectId:'proj_1',organizationId:'org_1',dataRetentionDays:30,samplingRate:1,allowedDomains:[],blockedDomains:[],piiScrubbingEnabled:true,ipCollectionEnabled:false,releaseTrackingEnabled:true,sessionReplayEnabled:false,performanceMonitoringEnabled:true,errorMonitoringEnabled:true,logIngestionEnabled:true,metricIngestionEnabled:true,traceIngestionEnabled:true,profileIngestionEnabled:true,version:1,createdAt:'2026-11-01T00:00:00Z',updatedAt:'2026-11-01T00:00:00Z'};
const fixture = request => {
  const p = new URL(request.url).pathname;
  if (p === '/auth/mfa/challenge') return {data:{challenge_id:'visual-fixture',device_type:'totp',expires_at:'2099-01-01T00:00:00Z'}};
  if (p.endsWith('/latency/slow-requests')) return {data:[]};
  if (p === '/user/profile') return {success:true,data:{...user,display_name:'Visual Auditor',full_name:'Visual Auditor',avatar_url:null,timezone:'UTC',locale:'en',preferences:{marketing_emails:false,product_updates:true}}};
  if (p === '/user/account/overview') return {success:true,data:{user:{...user,display_name:'Visual Auditor',full_name:'Visual Auditor',avatar_url:null,timezone:'UTC',locale:'en'},security_health:{status:'attention',actions_needed:2,checks:{email_verified:true,mfa_enabled:false,backup_codes_remaining:0,has_trusted_devices:false,has_recovery_method:false}},mfa_summary:{enabled:false,methods:[]},sessions:{active_count:1},backup_codes:{remaining:0},trusted_devices:{count:0},passkeys:{count:0},recent_activity:[]}};
  if (/\/projects\/[^/]+\/overview$/.test(p)) return {data:{project:reviewProject,settings:reviewSettings,memberCount:0,apiKeyCount:0,usage:{totalEventsToday:0,totalBytesToday:0,peakHour:0,currentHourEvents:0,categoryBreakdown:{},eventTypeBreakdown:{},hourlyBreakdown:[],dailyTrend:[],heatmapData:[]}}};
  if (/\/projects\/[^/]+\/stats$/.test(p)) return {data:{...reviewProject,stats:{totalRequests:0,apiKeysCount:0,activeKeysCount:0,environmentCount:0}}};
  if (p.endsWith('/alerting/status')) return {data:{organizationId:'org_1',projectId:'proj_1',connectorAccess:{allowed:true,reason:'enabled'},connectorStatus:{configured:false,connected:false,primary:null,totalActive:0},defaultDestination:{type:'email',target:'auditor@example.test',source:'owner'},fallbackDestination:{type:'email',target:'auditor@example.test'},projectOwner:{userId:'u_audit_admin',email:'auditor@example.test'}}};
  if (p.includes('/latency/overview')) return {data:{totalRequests:0,avgLatencyMs:0,p50Ms:0,p95Ms:0,p99Ms:0,maxLatencyMs:0,statusCodes:{c2xx:0,c3xx:0,c4xx:0,c5xx:0},errorRate4xxPct:0,errorRate5xxPct:0,totalErrorRatePct:0,slowCount:0,slowRatePct:0,timeRange:{from:'2026-11-17T00:00:00Z',to:'2026-11-18T00:00:00Z',durationMs:86400000},comparison:null,dataQuality:{sampleCount:0,isSampled:false,confidence:'high',unit:'ms'}}};
  if (p.includes('/latency/')) return {data:{buckets:[],items:[],endpoints:[],totalRequests:0,p50Ms:0,p90Ms:0,p95Ms:0,p99Ms:0,summary:{totalRequests:0,avgLatencyMs:0,p95Ms:0},pagination:{page:1,limit:20,total:0,totalPages:1,hasMore:false},interval:'1h',timeRange:{from:'2026-11-17T00:00:00Z',to:'2026-11-18T00:00:00Z'},totals:{total:0,status2xx:0,status3xx:0,status4xx:0,status5xx:0}}};
  if (p.includes('/projects/by-public-id/')) return {data:reviewProject};
  if (p.includes('/organizations/by-slug/')) return { data: org };
  if (p === '/organizations') return { data: [org], meta: { total: 1, hasNext: false } };
  if (/\/members\/me$/.test(p)) return { data: { ...user, userId: user.id, role: 'owner', status: 'active' } };
  if (/\/auth\/(me|profile)$/.test(p)) return { data: user };
  if (/\/organizations\/org_1$/.test(p)) return { data: org };
  if (p.includes('/projects/') && p.endsWith('/settings')) return {data:reviewSettings};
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
      if (new URL(request.url).origin === baseURL) return await cdp.send('Fetch.continueRequest', { requestId });
      requests.add(request.method + ' ' + new URL(request.url).pathname);
      const missing = request.method !== 'OPTIONS' && new URL(request.url).pathname.split('/').includes('fixture');
      await cdp.send('Fetch.fulfillRequest', { requestId, responseCode: missing ? 404 : 200, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }, { name: 'Access-Control-Allow-Origin', value: baseURL }, { name: 'Access-Control-Allow-Credentials', value: 'true' }, { name: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, PATCH, DELETE, OPTIONS' }, { name: 'Access-Control-Allow-Headers', value: 'authorization, content-type, x-org-id, x-organization-id, x-project-id, idempotency-key, x-request-id' }], body: Buffer.from(request.method === 'OPTIONS' ? '' : JSON.stringify(missing ? {error:{code:'NOT_FOUND',message:'No matching record in this isolated visual fixture'},message:'No matching record in this isolated visual fixture'} : fixture(request))).toString('base64') });
    } catch (error) { exceptions.push('fixture: ' + error.message); }
  });
  const routeMap=JSON.parse(fs.readFileSync('design-review/route-map.json','utf8'));
  const unique=[...new Map(routeMap.filter(r=>!r.layout&&r.component!=='Navigate'&&!r.path.includes('*')&&!/Redirect$/.test(r.component)).map(r=>[r.component,r])).values()];
  const pages=unique.map(r=>({key:r.component,route:(r.path.replace(':orgSlug','acme').replace(':projectPublicId','proj_1').replace(/:[A-Za-z]+/g,'fixture').replace(/\/$/,'')||'/')+(['ResetPasswordPage','AccountUnlockConfirmPage','AccountDeletionConfirmPage'].includes(r.component)?'?token=visual-fixture':'')})).filter(p=>!selectedPages.length||selectedPages.includes(p.key));

  // Startup compiles the first lazy modules once; later captures remain bounded.
  for (const page of pages) {
    for (const theme of ['light', 'dark']) {
      const seed = await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: censusSeed + '\nlocalStorage.setItem("lynktrace-theme", ' + JSON.stringify(theme) + ');' });
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
      await cdp.send('Page.navigate', { url: baseURL + page.route });
      for (const width of (process.env.DESIGN_WIDTHS || "1440,360,768,1024").split(",").map(Number)) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
        await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
        const errorsBefore = exceptions.length;

        let metrics;
        for (let attempt = 0; attempt < 150; attempt++) {
          await sleep(200);
          const response = await cdp.send('Runtime.evaluate', { expression: `JSON.stringify({url:location.pathname, theme:document.documentElement.dataset.theme, text:document.body.innerText.slice(0,1800), boot:!!document.querySelector('.boot-splash'), h1:document.querySelector('h1')?.textContent,stateHeading:document.querySelector('h2,h3')?.textContent, width:innerWidth, scrollWidth:document.documentElement.scrollWidth, bodyWidth:document.body.scrollWidth, mainWidth:document.querySelector('#main-content')?.scrollWidth, background:getComputedStyle(document.body).backgroundColor, smallTargets:[...document.querySelectorAll('button,a,input:not([type=hidden]),select')].filter(e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&(r.width<44||r.height<44)}).length})`, returnByValue: true });
          try { metrics = JSON.parse(response.result.value); } catch { continue; }
          const gate = await cdp.send('Runtime.evaluate', { expression: `!!document.querySelector('.route-gate[data-gate="hidden"],.route-skeleton-overlay[data-state="visible"]') || (!!document.querySelector('[data-loading-presentation]') && !document.querySelector('h1'))`, returnByValue: true });
          if (!metrics.boot && !gate.result.value && (metrics.h1 || metrics.stateHeading || page.key === 'LoadingScreen' || /Something went wrong|Page not found/i.test(metrics.text))) break;
        }
        await sleep(300);
        await sleep(200);
        const geometry = await cdp.send('Runtime.evaluate', { expression: `JSON.stringify({scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,mainWidth:document.querySelector('#main-content')?.scrollWidth,mainClientWidth:document.querySelector('#main-content')?.clientWidth,gated:!!document.querySelector('.route-gate[data-gate="hidden"]'),controlTargets:[...document.querySelectorAll('button,[role=button],[role=tab],[role=menuitem],[data-slot=button],nav:not([aria-label=Breadcrumb]) a,input:not([type=hidden])')].map(e=>({name:e.getAttribute('aria-label')||e.innerText?.slice(0,70)||e.getAttribute('type'),r:e.getBoundingClientRect(),hidden:getComputedStyle(e).visibility==='hidden'||e.classList.contains('sr-only')||!!e.closest('[inert],[aria-hidden=true]')})).filter(e=>!e.hidden&&e.r.width>0&&e.r.height>0&&(e.r.width<43.5||e.r.height<43.5)).map(e=>({name:e.name,width:e.r.width,height:e.r.height}))})`, returnByValue: true });
        Object.assign(metrics, JSON.parse(geometry.result.value));
        if (metrics.mainWidth > metrics.mainClientWidth + 1) metrics.overflowing = JSON.parse((await cdp.send('Runtime.evaluate', {expression:"JSON.stringify([...document.querySelectorAll('#main-content *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1}).slice(0,30).map(e=>({scroller:e.closest('[data-table-scroll]')?.getAttribute('aria-label'),tag:e.tagName,cls:e.getAttribute('class'),text:e.textContent.slice(0,70),width:e.getBoundingClientRect().width,right:e.getBoundingClientRect().right})))",returnByValue:true})).result.value);
        if (/exception|could not load/i.test(metrics?.h1 || '')) metrics.errorDetail = (await cdp.send('Runtime.evaluate', {expression: "document.querySelector('details')?.textContent.slice(0,4500)", returnByValue:true})).result.value;
        const result = { page: page.key, requestedRoute: page.route, expectedTheme: theme, width, ...metrics, exceptions: exceptions.slice(errorsBefore) };
        if ((width === 360 || width === 1440) && (process.env.DESIGN_SCREENSHOTS !== 'none')) {
          const name = page.key + '-' + theme + '-' + width + '.png';
          const capture = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
          fs.writeFileSync(path.join(output, name), Buffer.from(capture.data, 'base64'));
          result.screenshot = name;
        }
        results.push(result);
        await saveManifest({ engine: 'Chrome headless via CDP; emulated CSS viewports, not physical devices or synthesized touch', baseline: 'Approved redesign current worktree', fixtures: 'Existing CWV auth seed, explicit org/profile fixtures and empty API collections; no live backend calls', requests: [...requests], results });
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
