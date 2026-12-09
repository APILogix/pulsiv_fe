// Read-only source inventory; writes documentation under design-review only.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import ts from 'typescript';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const output = path.join(root, 'design-review', 'before');
fs.mkdirSync(output, { recursive: true });
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const relative = file => path.relative(root, file).replaceAll('\\', '/');
const sourceFiles = walk(path.join(root, 'src')).filter(f => /\.(tsx?|css)$/.test(f));
const sources = new Map(sourceFiles.map(f => [relative(f), fs.readFileSync(f, 'utf8')]));
const routes = [];
const routeImports = new Set();
for (const [file, text] of sources) {
  if (!file.startsWith('src/app/router/')) continue;
  const ast = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const prop = (node, name) => node.properties?.find(p => p.name?.getText(ast).replaceAll('"', '').replaceAll("'", '') === name);
  const pathOf = node => prop(node, 'path')?.initializer;
  const literal = value => value && ts.isStringLiteral(value) ? value.text : null;
  function visit(node) {
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      const target = node.arguments[0].text;
      if (target.startsWith('@/')) routeImports.add('src/' + target.slice(2));
    }
    if (ts.isObjectLiteralExpression(node) && (prop(node, 'path') || prop(node, 'index')) && (prop(node, 'element') || prop(node, 'children'))) {
      const parts = [];
      let ancestor = node;
      while (ancestor) {
        if (ts.isObjectLiteralExpression(ancestor)) {
          const part = literal(pathOf(ancestor));
          if (part !== null) parts.unshift(part);
        }
        ancestor = ancestor.parent;
      }
      const joined = parts.reduce((result, part) => part.startsWith('/') ? part : result.replace(/\/$/, '') + '/' + part, '') || '/';
      routes.push({ file, line: ast.getLineAndCharacterOfPosition(node.getStart(ast)).line + 1, path: joined, index: !!prop(node, 'index'), element: prop(node, 'element')?.initializer?.getText(ast).replace(/\s+/g, ' ') ?? '(layout children)' });
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
}

const inventory = [];
const evidence = { hex: [], motion: [], spinners: [], loading: [], empty: [], error: [], fixed: [] };
for (const [file, text] of sources) {
  text.split(/\r?\n/).forEach((line, i) => {
    const hit = { file, line: i + 1, text: line.trim().slice(0, 280) };
    if (/#[\da-f]{3,8}\b/i.test(line)) evidence.hex.push(hit);
    if (/grid-template-rows|background-position|stroke-dashoffset|type:\s*["']spring|\banimate=|\btransition=/.test(line)) evidence.motion.push(hit);
    if (/animate-spin|<Loader2\b|<Spinner\b/.test(line)) evidence.spinners.push(hit);
    if (/isLoading|isPending|Skeleton|fallback=|aria-busy/.test(line)) evidence.loading.push(hit);
    if (/EmptyState|EmptyNote|emptyState|emptyMessage|No .*found|No .*yet/.test(line)) evidence.empty.push(hit);
    if (/ErrorState|ErrorBoundary|isError|errorMessage|role=["']alert/.test(line)) evidence.error.push(hit);
    if (/min-w-\[|grid-cols-\[|w-\[\d{3,}px\]|h-\[100vh\]|h-screen/.test(line)) evidence.fixed.push(hit);
  });
  if (!file.endsWith('.tsx')) continue;
  const ast = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = new Set();
  function symbols(node) {
    if (ts.isFunctionDeclaration(node) && node.name && /^[A-Z]/.test(node.name.text)) names.add(node.name.text);
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && /^[A-Z][a-z]/.test(node.name.text) && node.initializer && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer) || /(?:memo|forwardRef)\(/.test(node.initializer.getText(ast)))) names.add(node.name.text);
    ts.forEachChild(node, symbols);
  }
  symbols(ast);
  const isRouteTarget = routeImports.has(file.slice(0, -4));
  const category = /\/layouts\//.test(file) ? 'Layouts and shell' : /\/pages\//.test(file) || isRouteTarget && /Page\.tsx$/.test(file) || file.endsWith('/DashboardPage.tsx') ? 'Pages and page-local components' : /^src\/(shared|components|theme)\//.test(file) ? 'Shared components and themes' : 'Feature components and providers';
  inventory.push({ file, category, routeImported: isRouteTarget, symbols: [...names], loading: /Skeleton|isLoading|isPending|fallback=/.test(text), empty: /EmptyState|EmptyNote|emptyState|emptyMessage/.test(text), error: /ErrorState|ErrorBoundary|isError|role=["']alert/.test(text), theme: /var\(--|useTheme|bg-background|text-foreground/.test(text) });
}

const assetList = walk(path.join(root, 'dist')).filter(f => /\.(js|css)$/.test(f)).map(file => {
  const bytes = fs.readFileSync(file);
  return { file: relative(file), bytes: bytes.length, gzipBytes: zlib.gzipSync(bytes).length };
});
const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const initialPaths = [...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+\.(?:js|css))"/g)].map(match => 'dist' + match[1]);
const initial = assetList.filter(asset => initialPaths.includes(asset.file));
const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);
const tracked = execFileSync('git', ['status', '--short', '--', 'src', 'index.html', 'package.json', 'package-lock.json', 'vite.config.ts'], { encoding: 'utf8' });
const data = { generated: new Date().toISOString(), counts: { sourceFiles: sources.size, tsxFiles: inventory.length, routes: routes.length, categories: Object.fromEntries([...new Set(inventory.map(i => i.category))].map(c => [c, inventory.filter(i => i.category === c).length])), hardcodedHexLines: evidence.hex.length, hardcodedHexComponentFiles: new Set(evidence.hex.filter(h => h.file.endsWith('.tsx')).map(h => h.file)).size, spinnerFiles: new Set(evidence.spinners.map(h => h.file)).size }, inventory, routes, evidence, assets: { provenance: 'Existing dist artifact and build-before.log; not a fresh build of current worktree', totals: { files: assetList.length, bytes: sum(assetList, 'bytes'), gzipBytes: sum(assetList, 'gzipBytes') }, initial: { files: initial, bytes: sum(initial, 'bytes'), gzipBytes: sum(initial, 'gzipBytes') }, largest: [...assetList].sort((a, b) => b.bytes - a.bytes).slice(0, 12) }, tracked };
fs.writeFileSync(path.join(output, 'source-audit.json'), JSON.stringify(data, null, 2) + '\n');
const lines = ['# Frontend source inventory', '', 'Generated from the current `src` tree with the TypeScript parser. All TSX files are listed, including page-local and feature components so route aliases and inline shared surfaces are not omitted. Named symbols are static candidates, not a claim that every symbol is mounted. State flags indicate a source reference; they do not prove a usable state or runtime coverage.', '', '## Counts', '', ...Object.entries(data.counts).filter(([key]) => key !== 'categories').map(([key, value]) => '- ' + key + ': ' + value), '', ...Object.entries(data.counts.categories).map(([key, value]) => '- ' + key + ': ' + value), ''];
for (const category of Object.keys(data.counts.categories)) {
  lines.push('## ' + category, '', '| File | Named components | L / E / X / T |', '|---|---|---|');
  for (const entry of inventory.filter(i => i.category === category)) lines.push('| `' + entry.file + '` | ' + (entry.symbols.join(', ') || '(default/anonymous/re-export)') + ' | ' + [entry.loading, entry.empty, entry.error, entry.theme].map(v => v ? 'yes' : '—').join(' / ') + ' |');
  lines.push('');
}
lines.push('L = loading reference; E = empty reference; X = error reference; T = theme token/hook reference.', '', '## Route declarations', '', 'Nested path literals are joined within each route file. Public/protected array spreads attach under the root `/`; index routes share their parent URL. Redirects and compatibility aliases are retained. This is a declaration inventory, not a count of distinct working screens.', '', '| Path | Element | Source |', '|---|---|---|');
for (const route of routes) lines.push('| `' + route.path + (route.index ? ' (index)' : '') + '` | `' + route.element.replaceAll('|', '\\|') + '` | `' + route.file + ':' + route.line + '` |');
fs.writeFileSync(path.join(root, 'design-review', 'UI_INVENTORY.md'), lines.join('\n') + '\n');
console.log(JSON.stringify({ counts: data.counts, assets: data.assets, currentSourceChanges: tracked }, null, 2));
