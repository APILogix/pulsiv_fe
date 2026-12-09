import fs from 'node:fs';
const harness=fs.readFileSync('scripts/audit-cwv.mjs','utf8').replace(/main\(\);\s*$/, '');
const {ChromeRunner,CdpSession,AUTH_SEED_SCRIPT}=await import('data:text/javascript;base64,'+Buffer.from(harness).toString('base64'));
const runner=new ChromeRunner();let cdp;const checks=[],errors=[];const pause=ms=>new Promise(r=>setTimeout(r,ms));
const output=process.env.DESIGN_CHECK_DIR || 'design-review/phase-03';
fs.mkdirSync(output,{recursive:true});
const evaluate=async expression=>(await cdp.send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
async function waitFor(expression){for(let i=0;i<200;i++){if(await evaluate(expression))return;await pause(200)}throw Error('Timed out: '+expression)}
function check(name,passed,actual){checks.push({name,passed:!!passed,actual});if(!passed)throw Error(name+': '+JSON.stringify(actual))}
async function key(key,code=key){await cdp.send('Input.dispatchKeyEvent',{type:'keyDown',key,code});await cdp.send('Input.dispatchKeyEvent',{type:'keyUp',key,code})}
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
try{
 await runner.launch();cdp=new CdpSession(await runner.getPageTarget());await cdp.connect();await cdp.send('Page.enable');await cdp.send('Runtime.enable');
 await cdp.send('Fetch.enable',{patterns:[{resourceType:'XHR'},{resourceType:'Fetch'}]});
 cdp.on('Fetch.requestPaused',async({requestId,request})=>{try{if(new URL(request.url).origin==='http://127.0.0.1:5178')return await cdp.send('Fetch.continueRequest',{requestId});await cdp.send('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'application/json'},{name:'Access-Control-Allow-Origin',value:'http://127.0.0.1:5178'},{name:'Access-Control-Allow-Credentials',value:'true'},{name:'Access-Control-Allow-Methods',value:'GET, POST, PUT, PATCH, DELETE, OPTIONS'},{name:'Access-Control-Allow-Headers',value:'authorization, content-type, x-org-id, x-organization-id, x-project-id, idempotency-key, x-request-id'}],body:Buffer.from(request.method==='OPTIONS'?'':JSON.stringify(fixture(request))).toString('base64')})}catch(e){errors.push(e.message)}});
 await cdp.send('Page.addScriptToEvaluateOnNewDocument',{source:AUTH_SEED_SCRIPT});
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});
 await cdp.send('Page.navigate',{url:'http://127.0.0.1:5178/acme/observability'});await waitFor("document.querySelector('h1')?.textContent==='Overview' && !document.querySelector('.route-gate[data-gate=hidden]')");
 check('Mobile content has full viewport width',await evaluate("document.querySelector('#main-content').clientWidth===360"),await evaluate("document.querySelector('#main-content').clientWidth"));
 await evaluate("document.querySelector('button[aria-label=\"Open menu\"]').focus();document.querySelector('button[aria-label=\"Open menu\"]').click()");
 await waitFor("!!document.querySelector('[role=dialog][data-state=open]')");await pause(300);await cdp.send('Page.bringToFront');
 check('Drawer names and primary navigation are available',await evaluate("!!document.querySelector('[role=dialog] [aria-label=Primary]') && !!document.querySelector('[role=dialog][aria-labelledby]')"));
 let focusTrace=[];let inside=true;for(let i=0;i<35;i++){await key('Tab');await pause(20);focusTrace.push(await evaluate("document.activeElement?.outerHTML.slice(0,300)"));if(!await evaluate("document.querySelector('[role=dialog]').contains(document.activeElement)")){inside=false;break}}
 check('Keyboard Tab stays inside the modal drawer',inside,focusTrace);
 const shot=await cdp.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(output+'/navigation-drawer-360.png',Buffer.from(shot.data,'base64'));
 await key('Escape');await waitFor("!document.querySelector('[role=dialog][data-state=open]')");await pause(250);
 check('Escape restores focus to the menu trigger',await evaluate("document.activeElement?.getAttribute('aria-label')==='Open menu'"));
 await evaluate("document.querySelector('button[aria-label=\"Open menu\"]').click()");await waitFor("!!document.querySelector('[role=dialog][data-state=open]')");
 await evaluate("document.querySelector('[role=dialog] a[href=\"/acme/observability/logs\"]').click()");await waitFor("location.pathname.endsWith('/logs') && !document.querySelector('[role=dialog][data-state=open]')");
 check('Selecting a page closes the drawer and preserves the destination',true);
 await evaluate("document.querySelector('button[aria-label=\"Open menu\"]').click()");await waitFor("!!document.querySelector('[role=dialog][data-state=open]')");
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});await waitFor("!!document.querySelector('.app-shell > nav[aria-label=Primary]')");
 check('Desktop navigation returns after resize',true);
 await pause(350);
 check('Resizing an open drawer restores focus to visible desktop navigation',await evaluate("!!document.activeElement?.closest('nav[aria-label=Primary]') && document.activeElement.getClientRects().length>0"));
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});await pause(300);
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
 const tap=await evaluate("(()=>{const r=document.querySelector('button[aria-label=\"Open menu\"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()");
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[tap]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await waitFor("!!document.querySelector('[role=dialog][data-state=open]')");
 check('Synthesized touch opens the mobile drawer',true);await key('Escape');await pause(300);
 await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:false});
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:720,height:450,deviceScaleFactor:2,mobile:false});await pause(300);
 check('200 percent reflow model fits the available CSS viewport',await evaluate("document.documentElement.scrollWidth===720 && document.querySelector('#main-content').clientWidth===720"));
 await evaluate("document.querySelector('h1').textContent='A'.repeat(180)");await pause(100);
 check('Long unbroken page headings wrap without page overflow',await evaluate("document.documentElement.scrollWidth===720"));
}catch(error){checks.push({name:'Run error',passed:false,error:error.message,state:cdp?await evaluate("document.body.innerText.slice(0,1400)"):null});process.exitCode=1}
finally{fs.writeFileSync(output+'/navigation-checks.json',JSON.stringify({checks,errors},null,2));console.log(JSON.stringify(checks,null,2));cdp?.close();runner.kill();setTimeout(()=>process.exit(process.exitCode??0),1500)}
