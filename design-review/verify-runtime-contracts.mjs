import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';

// Type-only lint repairs must not change data behavior. Compare emitted JS
// for changed API, query, service and store files against the audited HEAD.
const changed = execFileSync('git', ['diff', '434f234', '--name-only', '--', 'src'], { encoding: 'utf8' }).trim().split(/\r?\n/);
const files = changed.filter(file => /^src\/modules\/[^/]+\/(api|hooks|services|store)\//.test(file) || file.startsWith('src/infrastructure/api-client/'));
const output = process.env.DESIGN_CHECK_DIR || 'design-review/phase-02';
fs.mkdirSync(output,{recursive:true});
function normalized(source, filename) {
  const javascript = ts.transpileModule(source, { fileName: filename, compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, removeComments: true } }).outputText;
  const ast = ts.createSourceFile('output.js', javascript, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const result = ts.transform(ast, [context => {
    const visit = node => ts.isParenthesizedExpression(node) ? ts.visitNode(node.expression, visit) : ts.visitEachChild(node, visit, context);
    return root => ts.visitNode(root, visit);
  }]);
  const output = ts.createPrinter({ removeComments: true }).printFile(result.transformed[0]);
  result.dispose();
  return output;
}
const results = files.map(file => {
  const before = execFileSync('git', ['show', '434f234:' + file], { encoding: 'utf8' });
  const current = fs.readFileSync(file, 'utf8');
  return { file, identicalRuntime: normalized(before, file) === normalized(current, file) };
});
const routes = ['src/app/router/routes.tsx', 'src/app/router/public-routes.tsx', 'src/app/router/protected-routes.tsx', 'src/app/router/route-guards.tsx', 'src/app/router/protected-route-guards.tsx', 'src/app/router/org-routes.ts'];
for (const file of routes) {
  const before = execFileSync('git', ['show', '434f234:' + file], { encoding: 'utf8' });
  results.push({ file, identicalRuntime: normalized(before, file) === normalized(fs.readFileSync(file, 'utf8'), file) });
}
fs.writeFileSync(output+'/runtime-contracts.json', JSON.stringify({ baseline: '434f234; these protected files had no source changes in the pre-design baseline', scope: 'All changed module API/query/service/store and infrastructure API-client files, plus the six router/guard files. Presentation useMediaQuery is a new UI hook; pages/services is a page folder, not a service implementation.', results }, null, 2) + '\n');
console.log(JSON.stringify({ checked: results.length, differences: results.filter(result => !result.identicalRuntime) }, null, 2));
if (results.some(result => !result.identicalRuntime)) process.exitCode = 1;
