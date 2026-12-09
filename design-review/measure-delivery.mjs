import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const output='design-review/phase-07';
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
function measure(directory) {
  const assets=walk(directory).filter(f=>/\.(js|css)$/.test(f)).map(file=>{const b=fs.readFileSync(file);return {file:path.relative(directory,file).replaceAll('\\','/'),bytes:b.length,gzipBytes:zlib.gzipSync(b).length};});
  const html=fs.readFileSync(directory+'/index.html','utf8');
  const references=[...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+\.(?:js|css))"/g)].map(m=>m[1].slice(1));
  const initial=assets.filter(a=>references.includes(a.file));
  const sum=(items,key)=>items.reduce((s,a)=>s+a[key],0);
  const total=items=>({files:items.length,bytes:sum(items,'bytes'),gzipBytes:sum(items,'gzipBytes')});
  return {all:total(assets),documentReferenced:total(initial),documentJS:total(initial.filter(a=>a.file.endsWith('.js'))),css:total(assets.filter(a=>a.file.endsWith('.css'))),largest:[...assets].sort((a,b)=>b.bytes-a.bytes).slice(0,10)};
}
const before=measure('design-review/before/build');
const after=measure(output+'/build');
const delta=Object.fromEntries(['all','documentReferenced','documentJS','css'].map(k=>[k,{bytes:after[k].bytes-before[k].bytes,gzipBytes:after[k].gzipBytes-before[k].gzipBytes,gzipPercent:+((after[k].gzipBytes/before[k].gzipBytes-1)*100).toFixed(2)}]));
const report={method:'Same emitted JS/CSS walk and gzipSync defaults for both fresh production builds. Document references are scripts/styles/modulepreload links, not all transitive imports or actual HTTP transfer.',before,after,delta,fonts:{publicSansBytes:26832,jetBrainsMonoBytes:31432,totalWoff2Bytes:58264,excludedFromJSAndCSS:true}};
fs.writeFileSync(output+'/delivery.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({before,after,delta},null,2));
