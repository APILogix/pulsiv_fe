import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const output = 'design-review/before';
const directory = output + '/build';
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const assets = walk(directory).filter(f => /\.(js|css)$/.test(f)).map(file => {
  const bytes = fs.readFileSync(file);
  return { file: path.relative(directory, file).replaceAll('\\', '/'), bytes: bytes.length, gzipBytes: zlib.gzipSync(bytes).length };
});
const html = fs.readFileSync(directory + '/index.html', 'utf8');
const initialPaths = [...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+\.(?:js|css))"/g)].map(m => m[1].slice(1));
const initial = assets.filter(a => initialPaths.includes(a.file));
const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);
const lint = JSON.parse(fs.readFileSync(output + '/lint.json', 'utf8'));
const appLint = lint.filter(r => r.filePath.replaceAll('\\', '/').includes('/src/'));
const summarizeLint = rows => ({ files: rows.length, errorFiles: rows.filter(r => r.errorCount).length, errors: sum(rows, 'errorCount'), warnings: sum(rows, 'warningCount') });
const luminance = hex => {
  const rgb = hex.replace('#', '').match(/../g).map(c => parseInt(c, 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722;
};
const contrast = (a, b) => { const values = [luminance(a), luminance(b)].sort((x, y) => y - x); return +((values[0] + .05) / (values[1] + .05)).toFixed(2); };
const css = fs.readFileSync('src/styles/product-design.css', 'utf8');
const pairs = [];
for (const theme of ['light', 'dark']) {
  const block = css.match(new RegExp(':root\\[data-theme="' + theme + '"\\] \\{([\\s\\S]*?)\\}'))[1];
  const tokens = Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/g)].map(m => [m[1], m[2]]));
  for (const foreground of ['text', 'text2', 'text3']) for (const background of ['bg', 'bg1', 'bg2']) pairs.push({ theme, foreground, background, ratio: contrast(tokens[foreground], tokens[background]) });
  pairs.push({ theme, foreground: '#ffffff (destructive-solid text-white)', background: '--red', ratio: contrast('#ffffff', tokens.red) });
}
const summary = {
  baseline: 'Fresh current-worktree production build, before the newly requested redesign; includes the earlier unfinished theme edits',
  checks: { typecheck: { command: 'npx tsc -b --pretty false', exit: 0 }, build: { command: 'npm run build -- --outDir design-review/before/build', exit: 0 }, lint: { command: 'npm run lint -- --format json --output-file design-review/before/lint.json', exit: 1, all: summarizeLint(lint), src: summarizeLint(appLint) }, unitTests: 'Not run: no test script or Vitest dependency is declared; two existing test files import vitest.' },
  bundle: { files: assets.length, bytes: sum(assets, 'bytes'), gzipBytes: sum(assets, 'gzipBytes'), initialReferenced: { files: initial, bytes: sum(initial, 'bytes'), gzipBytes: sum(initial, 'gzipBytes'), jsBytes: sum(initial.filter(a => a.file.endsWith('.js')), 'bytes'), jsGzipBytes: sum(initial.filter(a => a.file.endsWith('.js')), 'gzipBytes') }, largest: [...assets].sort((a, b) => b.bytes - a.bytes).slice(0, 10), caveat: 'Initial referenced assets = document scripts, stylesheets and modulepreload references. Not a network waterfall or all transitive imports. gzip is measured per file, not transfer size.' },
  contrast: { method: 'WCAG relative luminance using solid CSS token colors. These pairs do not prove every rendered state; transparency, charts, overlays and focus remain to audit.', pairs },
};
fs.writeFileSync(output + '/verification-summary.json', JSON.stringify(summary, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
