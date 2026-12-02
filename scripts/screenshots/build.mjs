// Bundles the dashboard screens and compiles Tailwind (same setup as src/index.css: theme + utilities).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire((process.env.NODE_PATH || '.') + '/');
const { build } = require('esbuild');
const { compile } = require('tailwindcss');
const out = path.resolve('scripts/screenshots/out');
fs.mkdirSync(out, { recursive: true });
await build({
  entryPoints: ['scripts/screenshots/entry.jsx'],
  bundle: true, outfile: `${out}/bundle.js`, jsx: 'automatic',
  loader: { '.png': 'dataurl', '.otf': 'dataurl', '.svg': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: [process.env.NODE_PATH].filter(Boolean),
});
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : /\.(jsx?|html)$/.test(f) && files.push(p); } })('src/dashboard');
const cands = new Set();
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/[^\s"'`{}<>]+/g)) cands.add(m[0]);
const base = path.dirname(require.resolve('tailwindcss/package.json'));
const css = await compile(
  '@layer theme, base, components, utilities;\n@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/utilities.css" layer(utilities);',
  { base, loadStylesheet: async (id, b) => ({ base: path.dirname(path.join(base, id.replace(/^tailwindcss\//, ''))), path: id, content: fs.readFileSync(path.join(base, id.replace(/^tailwindcss\//, '')), 'utf8') }) },
);
fs.writeFileSync(`${out}/tw.css`, css.build([...cands]));
fs.writeFileSync(`${out}/index.html`, '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="tw.css"><link rel="stylesheet" href="bundle.css"><body style="margin:0"><div id="root"></div><script src="bundle.js"></script>');
console.log('built', cands.size, 'candidates');
