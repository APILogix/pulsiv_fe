import fs from 'node:fs';
const output=process.env.DESIGN_CHECK_DIR || 'design-review/phase-04';
fs.mkdirSync(output,{recursive:true});
const harness=fs.readFileSync('scripts/audit-cwv.mjs','utf8').replace(/main\(\);\s*$/, '');
const {ChromeRunner,CdpSession,AUTH_SEED_SCRIPT}=await import('data:text/javascript;base64,'+Buffer.from(harness).toString('base64'));
const runner=new ChromeRunner();let cdp;const checks=[],errors=[];const pause=ms=>new Promise(r=>setTimeout(r,ms));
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
 await runner.launch();cdp=new CdpSession(await runner.getPageTarget());await cdp.connect();await cdp.send('Page.enable');await cdp.send('Runtime.enable');cdp.on('Runtime.exceptionThrown',e=>errors.push(e.exceptionDetails.exception?.description??e.exceptionDetails.text));
 await cdp.send('Fetch.enable',{patterns:[{resourceType:'XHR'},{resourceType:'Fetch'}]});
 cdp.on('Fetch.requestPaused',async({requestId,request})=>{try{if(new URL(request.url).origin==='http://127.0.0.1:5178')return await cdp.send('Fetch.continueRequest',{requestId});await cdp.send('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'application/json'},{name:'Access-Control-Allow-Origin',value:'http://127.0.0.1:5178'},{name:'Access-Control-Allow-Credentials',value:'true'},{name:'Access-Control-Allow-Methods',value:'GET, POST, PUT, PATCH, DELETE, OPTIONS'},{name:'Access-Control-Allow-Headers',value:'authorization, content-type, x-org-id, x-organization-id, x-project-id, idempotency-key, x-request-id'}],body:Buffer.from(request.method==='OPTIONS'?'':JSON.stringify(fixture(request))).toString('base64')})}catch(e){errors.push(e.message)}});
 await cdp.send('Page.addScriptToEvaluateOnNewDocument',{source:AUTH_SEED_SCRIPT});
 await cdp.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});
 await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await cdp.send('Page.navigate',{url:'http://127.0.0.1:5178/acme/dashboard'});await waitFor("document.querySelector('h1')?.textContent==='Home'");await pause(300);
 check('Reduced motion has no running CSS or WAAPI animations',await evaluate("document.getAnimations().filter(a=>a.playState==='running').length===0"),await evaluate("document.getAnimations().map(a=>({state:a.playState,timing:a.effect?.getTiming()}))"));
 await evaluate("document.querySelector('button[aria-label=\"Open menu\"]').click()");await waitFor("!!document.querySelector('[role=dialog][data-state=open]')");await pause(30);
 check('Reduced motion drawer opens without animation',await evaluate("document.getAnimations().filter(a=>a.playState==='running').length===0"));
 await evaluate("document.querySelector('[role=dialog] button[aria-label=\"Open Observe\"]').click()");await pause(30);
 check('Reduced motion also disables Framer navigation layout motion',await evaluate("document.getAnimations().filter(a=>a.playState==='running').length===0"));
 check('Reduced motion keeps the drawer visible',await evaluate("getComputedStyle(document.querySelector('[role=dialog]')).opacity==='1'"));
 await key('Escape');await pause(100);
 await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 const frames=await evaluate("(async()=>{document.querySelector('button[aria-label=\"Open menu\"]').click();await new Promise(requestAnimationFrame);await new Promise(requestAnimationFrame);return JSON.stringify(document.getAnimations().filter(a=>a.playState==='running' && a.effect?.target?.closest('[data-slot=sheet-content],[data-slot=sheet-overlay]')).map(a=>({timing:a.effect.getTiming(),frames:a.effect.getKeyframes()})))})()");
 const animations=JSON.parse(frames);check('Normal drawer motion stays in the approved duration band',animations.length>0&&animations.every(a=>a.timing.duration>=120&&a.timing.duration<=250),animations);
 const allowed=new Set(['opacity','transform','offset','computedOffset','easing','composite']);check('Drawer keyframes animate only transform and opacity',animations.every(a=>a.frames.every(f=>Object.keys(f).every(k=>allowed.has(k)))),animations);
}catch(error){checks.push({name:'Run error',passed:false,error:error.message,state:cdp?await evaluate("document.body.innerText.slice(0,1800)"):null});process.exitCode=1}
finally{fs.writeFileSync(output+'/browser-motion.json',JSON.stringify({checks,errors},null,2));console.log(JSON.stringify(checks,null,2));cdp?.close();runner.kill();setTimeout(()=>process.exit(process.exitCode??0),1500)}
