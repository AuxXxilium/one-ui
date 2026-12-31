// Builds the plain theme script and the demo.
//   node demo/build.mjs    (npm run build)
//
// plain/one-ui-plain.js     from plain/entry.js and src/theme.js
// demo/demo.js, demo.css    the demo, from demo/src
//
// The built files are committed: GitHub Pages serves the repository as it
// is, so the demo at /demo/ is exactly what is in this folder. Run this and
// commit the result after changing anything in src/, plain/ or demo/src/.
import * as esbuild from 'esbuild';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// The plain theme script stays readable: pages outside this repository load
// it as it is, and someone will open it to see what it does.
await esbuild.build({
  entryPoints: ['plain/entry.js'],
  bundle: true,
  outfile: 'plain/one-ui-plain.js',
  format: 'iife',
  target: ['es2017'],
  banner: { js: '/* One UI plain theme script - by AuxXxilium, designed by Fulcrum. Built from plain/entry.js; do not edit. */' },
  logLevel: 'info',
});

// `import css from './file.css?raw'` brings a file in as a string: the page
// builder puts the plain stylesheet and script, and the script its pages
// run, into the files it makes. Read when the demo is built, so the plain
// files above are the ones just built.
const raw = {
  name: 'raw',
  setup(build) {
    build.onResolve({ filter: /\?raw$/ }, (args) => ({ path: resolve(args.resolveDir, args.path.slice(0, -4)), namespace: 'raw' }));
    build.onLoad({ filter: /.*/, namespace: 'raw' }, (args) => ({ contents: readFileSync(args.path, 'utf8'), loader: 'text', watchFiles: [args.path] }));
  },
};

// The stylesheet of the page builder's newer elements (demo/src/builder/
// parts.jsx): the utilities One UI's components use there, made by Tailwind
// into a file of its own that goes into the pages the builder writes. They
// stand after the plain stylesheet and outside any layer, so they win over
// its element rules; there is no reset for the whole page, only one for the
// parts' own elements (parts-base.css).
const tailwind = (args) => new Promise((done, fail) => {
  const p = spawn(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', ...args], { stdio: 'inherit' });
  p.on('exit', (code) => (code === 0 ? done() : fail(new Error(`tailwind exited with ${code}`))));
});
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const cut = (css, from, to) => {
  const i = css.indexOf(from);
  if (i < 0) throw new Error(`demo/build.mjs: "${from}" is not in the stylesheet any more`);
  return css.slice(i, css.indexOf(to, i) + to.length);
};
const B = 'demo/src/builder';
const own = read('src/one-ui.css');
// .panel, without its layer.
const panel = cut(read('src/css/surfaces.css'), '  /* Every box on the page', '\n  /* Glass needs').replace(/\n  \/\* Glass needs$/, '');
const PARTS_OF = ['AppTile', 'BoardView', 'Button', 'CapacityBar', 'Card', 'Chips', 'CopyField', 'CoreBars', 'Drawings', 'Drive', 'Facts', 'Fan', 'Feedback', 'Figures', 'FileView',
  'Levels', 'Look', 'Machine', 'PathLine', 'Ring', 'Secret', 'SectionCard', 'Shares', 'Spark', 'StateCard', 'StateDot', 'StatusBadge', 'StepDialog', 'Thermo', 'Timeline', 'UsageFigures', 'WayMap'];
writeFileSync(`${B}/parts-in.css`, [
  "@import 'tailwindcss/theme.css' theme(default);",
  `@source './parts.jsx';\n@source './parts-runtime.js';\n@source '../../../src/icons.jsx';`,
  ...PARTS_OF.map((c) => `@source '../../../src/components/${c}.jsx';`),
  cut(own, '@custom-variant dark', ';'),
  cut(own, '@theme inline {', '\n}'),
  read(`${B}/parts-base.css`), panel,
  '@tailwind utilities source(none);',
  read(`${B}/parts-own.css`),
].join('\n'));
await tailwind(['-i', `${B}/parts-in.css`, '-o', `${B}/parts-made.css`]);
rmSync(`${B}/parts-in.css`);

// Classic JSX with h. An app on the automatic runtime reads the same files,
// since each imports h and Fragment.
const demo = esbuild.build({
  entryPoints: ['demo/src/main.jsx'],
  bundle: true,
  outfile: 'demo/demo.js',
  format: 'iife',
  jsx: 'transform',
  jsxFactory: 'h',
  jsxFragment: 'Fragment',
  minify: true,
  target: ['es2020'],
  plugins: [raw],
  logLevel: 'info',
});

const css = tailwind(['-i', 'demo/src/demo.css', '-o', 'demo/demo.css', '--minify']);

await Promise.all([demo, css]);

// Stamp each file the pages load with a fingerprint of its content -
// demo.css?v=3fa1c2 - so a browser fetches it again as soon as it changes.
// GitHub Pages tells browsers to keep files for ten minutes, and without this
// a visitor could get the new page with the old stylesheet.
const ASSETS = {
  'demo.js': 'demo/demo.js',
  'demo.css': 'demo/demo.css',
  'one-ui-plain.css': 'plain/one-ui-plain.css',
  'one-ui-plain.js': 'plain/one-ui-plain.js',
};
const fingerprint = (file) => createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8);
for (const page of ['demo/index.html', 'demo/plain.html']) {
  let html = readFileSync(page, 'utf8');
  for (const [name, file] of Object.entries(ASSETS)) {
    html = html.replace(new RegExp(`(${name.replace('.', '\\.')})(\\?v=[0-9a-f]+)?"`, 'g'), `$1?v=${fingerprint(file)}"`);
  }
  writeFileSync(page, html);
}
