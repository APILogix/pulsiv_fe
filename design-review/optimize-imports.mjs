// Presentation-only import graph migration. No bindings or component bodies change.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const catalog=ts.createSourceFile('index.ts',fs.readFileSync('src/shared/motion/index.ts','utf8'),ts.ScriptTarget.Latest,true);
const owners=new Map();
for(const node of catalog.statements) if(ts.isExportDeclaration(node)&&node.moduleSpecifier&&node.exportClause&&ts.isNamedExports(node.exportClause)) {
  for(const item of node.exportClause.elements) owners.set(item.name.text,'@/shared/motion/'+node.moduleSpecifier.text.slice(2));
}
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const changed=[];
for(const file of walk('src').filter(f=>/\.tsx?$/.test(f))) {
  let source=fs.readFileSync(file,'utf8');
  const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,file.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
  const replacements=[];
  for(const node of ast.statements) if(ts.isImportDeclaration(node)&&node.moduleSpecifier.text==='@/shared/motion') {
    const clause=node.importClause;
    if(!clause||clause.name||!clause.namedBindings||!ts.isNamedImports(clause.namedBindings)) throw Error('Unrecognized motion import: '+file);
    const groups=new Map();
    for(const item of clause.namedBindings.elements) {
      const name=item.propertyName?.text??item.name.text;
      const owner=owners.get(name);
      if(!owner) throw Error('Missing owner: '+name);
      if(!groups.has(owner)) groups.set(owner,[]);
      groups.get(owner).push((item.isTypeOnly?'type ':'')+name+(item.propertyName?' as '+item.name.text:''));
    }
    replacements.push({start:node.getStart(ast),end:node.end,text:[...groups].map(([owner,items])=>'import '+(clause.isTypeOnly?'type ':'')+'{ '+items.join(', ')+' } from "'+owner+'";').join('\n')});
  }
  for(const patch of replacements.reverse()) source=source.slice(0,patch.start)+patch.text+source.slice(patch.end);
  if(replacements.length) {fs.writeFileSync(file,source);changed.push(file.replaceAll('\\','/'));}
}
fs.mkdirSync('design-review/phase-07',{recursive:true});
fs.writeFileSync('design-review/phase-07/import-migration.json',JSON.stringify({changed,scope:'Imports only; exported binding and owning module preserved'},null,2)+'\n');
console.log(JSON.stringify(changed));
