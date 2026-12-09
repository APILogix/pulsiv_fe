import fs from 'node:fs';
const harness=fs.readFileSync('scripts/audit-cwv.mjs','utf8').replace(/main\(\);\s*$/,'');
const {ChromeRunner,CdpSession,AUTH_SEED_SCRIPT}=await import('data:text/javascript;base64,'+Buffer.from(harness).toString('base64'));
const runner=new ChromeRunner();let cdp;const checks=[];
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const evaluate=async expression=>(await cdp.send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
async function waitFor(expression){for(let i=0;i<150;i++){if(await evaluate(expression))return;await pause(200);}throw Error('Timed out: '+expression);}
function check(name,passed){checks.push({name,passed:!!passed});if(!passed)throw Error(name);}
try {
  await runner.launch();cdp=new CdpSession(await runner.getPageTarget());await cdp.connect();await cdp.send('Page.enable');await cdp.send('Runtime.enable');
  await cdp.send('Fetch.enable',{patterns:[{resourceType:'XHR'},{resourceType:'Fetch'}]});
  cdp.on('Fetch.requestPaused',async({requestId,request})=>{
    if(new URL(request.url).origin==='http://127.0.0.1:5178')return cdp.send('Fetch.continueRequest',{requestId});
    const p=new URL(request.url).pathname;
    const org={id:'org_1',name:'Acme',slug:'acme',role:'owner',status:'active'};
    const data=p.includes('/organizations/by-slug/')||p.endsWith('/organizations/org_1')?org:p==='/organizations'?[org]:p.endsWith('/members/me')?{id:'u_audit_admin',userId:'u_audit_admin',role:'owner',status:'active'}:[];
    await cdp.send('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'application/json'},{name:'Access-Control-Allow-Origin',value:'http://127.0.0.1:5178'},{name:'Access-Control-Allow-Credentials',value:'true'},{name:'Access-Control-Allow-Methods',value:'GET, POST, PUT, PATCH, DELETE, OPTIONS'},{name:'Access-Control-Allow-Headers',value:'authorization, content-type, x-org-id, x-organization-id, x-project-id, idempotency-key, x-request-id'}],body:Buffer.from(request.method==='OPTIONS'?'':JSON.stringify({data,items:[],meta:{total:0,hasNext:false}})).toString('base64')});
  });
  await cdp.send('Page.addScriptToEvaluateOnNewDocument',{source:AUTH_SEED_SCRIPT});
  await cdp.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});
  await cdp.send('Page.navigate',{url:'http://127.0.0.1:5178/acme/projects'});
  await waitFor("!!document.querySelector('[aria-label=\"Filter projects by status\"] [role=tab]')");
  await cdp.send('Page.bringToFront');
  await waitFor("!document.querySelector('.route-gate[data-gate=hidden]')");
  check('All filter choices fit within the mobile viewport',await evaluate("[...document.querySelectorAll('[aria-label=\"Filter projects by status\"] [role=tab]')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.width>=44&&r.height>=44})"));
  await evaluate("document.querySelector('[aria-label=\"Filter projects by status\"] [role=tab]').focus()");
  await cdp.send('Input.dispatchKeyEvent',{type:'keyDown',key:'End',code:'End'});await cdp.send('Input.dispatchKeyEvent',{type:'keyUp',key:'End',code:'End'});await pause(150);
  checks.push({name:'Keyboard probe state',passed:true,actual:await evaluate("JSON.stringify({active:document.activeElement?.outerHTML,tabs:[...document.querySelectorAll('[aria-label=\"Filter projects by status\"] [role=tab]')].map(e=>({text:e.textContent,selected:e.getAttribute('aria-selected')}))})")});
  check('End selects and focuses Archived',await evaluate("document.activeElement?.textContent.includes('Archived') && document.activeElement.getAttribute('aria-selected')==='true'"));
  await cdp.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  const point=await evaluate("(()=>{const r=document.querySelector('[aria-label=\"Filter projects by status\"] [role=tab]').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()");
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await pause(150);
  check('Touch selects All',await evaluate("document.querySelector('[aria-label=\"Filter projects by status\"] [role=tab]').getAttribute('aria-selected')==='true'"));
} catch(error) {checks.push({name:'Run error',passed:false,error:error.message});process.exitCode=1;}
finally {fs.mkdirSync('design-review/journal-round2',{recursive:true});fs.writeFileSync('design-review/journal-round2/filter-checks.json',JSON.stringify({checks},null,2)+'\n');cdp?.close();runner.kill();setTimeout(()=>process.exit(process.exitCode??0),1500);}
