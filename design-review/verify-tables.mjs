import fs from 'node:fs';
const output=process.env.DESIGN_CHECK_DIR || 'design-review/phase-06';
fs.mkdirSync(output,{recursive:true});
const source=fs.readFileSync('scripts/audit-cwv.mjs','utf8').replace(/main\(\);\s*$/,'');
const {ChromeRunner,CdpSession}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const runner=new ChromeRunner();let session;const checks=[];
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const evaluate=async expression=>(await session.send('Runtime.evaluate',{expression,returnByValue:true})).result.value;
async function waitFor(expression){for(let i=0;i<200;i++){if(await evaluate(expression))return;await pause(200)}throw new Error('Timed out: '+expression)}
function check(name,passed,actual){checks.push({name,passed:!!passed,actual});if(!passed)throw new Error(name)}
try {
 await runner.launch();session=new CdpSession(await runner.getPageTarget());await session.connect();await session.send('Page.enable');await session.send('Runtime.enable');
 await session.send('Emulation.setDeviceMetricsOverride',{width:360,height:900,deviceScaleFactor:1,mobile:false});
 await session.send('Page.navigate',{url:'http://127.0.0.1:5178/design-review/table-fixture.html'});
 await waitFor("document.querySelectorAll('article').length===2");
 check('Mobile cards keep every column visible',await evaluate("['status','latency','environment'].every(k=>[...document.querySelectorAll('dt')].some(e=>e.textContent===k))"));
 check('Mobile cards fit the page',await evaluate('document.documentElement.scrollWidth===360'));
 await evaluate("document.querySelector('button[aria-label=\"Select record one\"]').click()");await waitFor("document.querySelector('#selected').textContent==='one'");
 check('Mobile selection preserves the existing callback',true);
 await evaluate("[...document.querySelectorAll('button')].find(e=>e.textContent==='Open details').click()");await waitFor("document.querySelector('#opened').textContent==='one'");
 check('Open details preserves the row callback',true);
 await evaluate("[...document.querySelectorAll('button')].find(e=>e.textContent==='Show more records').click()");await waitFor("document.querySelectorAll('article').length===3");
 check('Show more keeps client pagination working',true);
 check('Table actions never submit a surrounding form',await evaluate("document.querySelector('#submits').textContent==='0'"));
 const capture=await session.send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(output+'/populated-mobile-table.png',Buffer.from(capture.data,'base64'));
 await session.send('Emulation.setDeviceMetricsOverride',{width:1024,height:900,deviceScaleFactor:1,mobile:false});await waitFor("!!document.querySelector('.infinite-table')");
 check('Desktop returns to the virtual table',await evaluate("document.querySelectorAll('article').length===0"));
 check('Selection survives the responsive change',await evaluate("document.querySelector('#selected').textContent==='one'"));
}catch(error){checks.push({name:'Run error',passed:false,error:error.message,state:session?await evaluate('document.body.innerText.slice(0,900)'):null});process.exitCode=1}
finally{fs.writeFileSync(output+'/table-checks.json',JSON.stringify({checks},null,2));console.log(JSON.stringify(checks,null,2));session?.close();runner.kill();setTimeout(()=>process.exit(process.exitCode??0),1500)}
