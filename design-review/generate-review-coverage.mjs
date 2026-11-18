import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import {execFileSync} from 'node:child_process';
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const files=walk('src').filter(f=>/\.tsx?$/.test(f)).map(f=>f.replaceAll('\\','/'));
const sources=new Map(files.map(f=>[f,fs.readFileSync(f,'utf8')]));
const changed=new Set(execFileSync('git',['diff','434f234','--name-only','--','src'],{encoding:'utf8'}).trim().split(/\r?\n/));
const results=JSON.parse(fs.readFileSync('design-review/phase-06/browser-audit.json','utf8')).results;
const resolve=(from,spec)=>{
  const base=spec.startsWith('@/')?'src/'+spec.slice(2):spec.startsWith('.')?path.posix.normalize(path.posix.join(path.posix.dirname(from),spec)):null;
  return base&&[base,base+'.tsx',base+'.ts',base+'/index.tsx',base+'/index.ts'].find(f=>sources.has(f));
};
const graph=new Map(),targets=new Map();
for(const [file,source] of sources){
  const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
  const edges=[];
  function visit(node){
    if((ts.isImportDeclaration(node)||ts.isExportDeclaration(node))&&node.moduleSpecifier&&ts.isStringLiteral(node.moduleSpecifier)) {const target=resolve(file,node.moduleSpecifier.text);if(target)edges.push(target);}
    if(ts.isCallExpression(node)&&node.expression.kind===ts.SyntaxKind.ImportKeyword&&node.arguments[0]&&ts.isStringLiteral(node.arguments[0])) {
      const target=resolve(file,node.arguments[0].text);if(target)edges.push(target);
      let ancestor=node.parent;while(ancestor&&!ts.isVariableDeclaration(ancestor))ancestor=ancestor.parent;
      if(target&&ancestor&&file.startsWith('src/app/router/'))targets.set(ancestor.name.getText(ast),target);
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);graph.set(file,edges);
}
const reachable=new Map();
for(const candidate of new Set(results.map(r=>r.page))){
  const start=targets.get(candidate);if(!start)continue;
  const seen=new Set();function visit(file){if(seen.has(file))return;seen.add(file);if(!reachable.has(file))reachable.set(file,[]);reachable.get(file).push(candidate);for(const child of graph.get(file)??[])visit(child);}visit(start);
}
const entries=files.filter(f=>f.endsWith('.tsx')).map(file=>{
  const direct=[...targets].filter(([,target])=>target===file).map(([name])=>name).filter(name=>results.some(r=>r.page===name));
  return {file,presentationEdited:changed.has(file),directCensus:direct,reachableFrom:[...new Set(reachable.get(file)??[])],status:direct.length?'Direct route candidate surveyed in both themes at four widths':reachable.has(file)?'Source audited; reachable from surveyed route; conditional state mounting not individually proven':'Source audited; no independent browser mount recorded'};
});
const output={baseline:'434f234',tsxFiles:entries.length,directRouteFiles:entries.filter(e=>e.directCensus.length).length,presentationEditedFiles:entries.filter(e=>e.presentationEdited).length,scope:'Static import reachability is not proof of mounting every component branch. Full route geometry is in phase-06/browser-audit.json.',entries};
fs.writeFileSync('design-review/phase-07/source-coverage.json',JSON.stringify(output,null,2)+'\n');
const inventory='design-review/UI_INVENTORY.md';let original=fs.readFileSync(inventory,'utf8').split('\n## Implementation coverage')[0];
const lines=['','## Implementation coverage','',`Current tree: ${entries.length} TSX files; ${output.presentationEditedFiles} edited/new TSX files; ${output.directRouteFiles} direct route-target TSX files. The inventory and state-reference flags above retain baseline provenance.`, '', 'Every current TSX file is accounted for below. Direct candidates have the eight-sample responsive census. Imported children share a surveyed parent but their conditional states are not claimed as independently mounted. Shared token inheritance alone is not a browser review pass. See source-coverage.json for full parent reachability.', '', '| File | Source status | Browser evidence |','|---|---|---|'];
for(const e of entries)lines.push('| `'+e.file+'` | '+(e.presentationEdited?'Edited / checked':'Source audited / shared recipes')+' | '+(e.directCensus.length?e.directCensus.join(', ')+' (8 samples each)':e.reachableFrom.length?'Reachable from surveyed parent; conditional branches unproven':'No independent mount recorded')+' |');
fs.writeFileSync(inventory,original.trimEnd()+'\n'+lines.join('\n')+'\n');
console.log(JSON.stringify({tsxFiles:output.tsxFiles,directRouteFiles:output.directRouteFiles,presentationEditedFiles:output.presentationEditedFiles}));
