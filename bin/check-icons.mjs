#!/usr/bin/env node
// Every icon an app asks for must exist: a name nothing draws leaves an empty
// box on the page, without any error.
//
//   node node_modules/one-ui/bin/check-icons.mjs src/modern [more folders]
//
// Checked in all .js and .jsx files of the folders:
//   ICONS.name          against the ICONS the file imports, one-ui's or the
//                       app's own components/icons.jsx
//   icon="name", icon: 'name', and the names in icon={a ? 'x' : 'y'}
//                       against one-ui's names and those the app adds with
//                       Object.assign(ICONS, {...}); a table's icon: 'name' may
//                       also be a key into the app's own ICONS
// Names that are only known at run time are not seen here.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) return f === 'node_modules' ? [] : walk(p);
  return /\.jsx?$/.test(f) ? [p] : [];
});
const bare = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/(^|\s)\/\/.*$/gm, '$1');

// The keys of the object literal that starts at `from` ("{"), top level only.
const keysAt = (src, from) => {
  const keys = []; let depth = 0; let quote = '';
  for (let i = from; i < src.length; i += 1) {
    const c = src[i];
    if (quote) { if (c === '\\') i += 1; else if (c === quote) quote = ''; continue; }
    if (c === '"' || c === '`' || (c === "'" && /[\s,{(:=[?]/.test(src[i - 1]))) { quote = c; continue; }
    if ('{(['.includes(c)) depth += 1;
    else if ('})]'.includes(c)) { depth -= 1; if (!depth) break; }
    else if (depth === 1) {
      const m = /^([A-Za-z_$][\w$]*)\s*(:|,|\})/.exec(src.slice(i));
      if (m && /[{,]\s*$/.test(src.slice(from, i))) keys.push(m[1]);
      if (m) i += m[1].length - 1;
    }
  }
  return keys;
};
const objects = (src, re) => [...src.matchAll(re)].flatMap((m) => keysAt(src, m.index + m[0].length - 1));

const own = bare(readFileSync(join(here, '../src/icons.jsx'), 'utf8'));
const shared = new Set(objects(own, /export const ICONS = \{/g));

const roots = process.argv.slice(2);
if (!roots.length) { console.error('usage: check-icons.mjs <folder> [...]'); process.exit(2); }
const files = roots.flatMap((r) => walk(resolve(r))).map((path) => ({ path, src: bare(readFileSync(path, 'utf8')) }));
files.forEach(({ src }) => objects(src, /Object\.assign\(ICONS,\s*\{/g).forEach((k) => shared.add(k)));
const app = new Set(files.filter(({ path }) => /icons\.jsx?$/.test(path)).flatMap(({ src }) => objects(src, /\bICONS = \{/g)));

const wrong = [];
const line = (src, at) => src.slice(0, at).split('\n').length;
files.forEach(({ path, src }) => {
  const from = (/import\s*\{[^}]*\bICONS\b[^}]*\}\s*from\s*['"]([^'"]+)['"]/.exec(src) || [])[1];
  const names = from && /^one-ui/.test(from) ? shared : app.size ? app : shared;
  if (from || /icons\.jsx?$/.test(path)) {
    for (const m of src.matchAll(/\bICONS\.(\w+)/g)) if (!names.has(m[1])) wrong.push(`${path}:${line(src, m.index)}  ICONS.${m[1]}`);
  }
  const say = (name, at) => { if (!shared.has(name)) wrong.push(`${path}:${line(src, at)}  icon '${name}'`); };
  for (const m of src.matchAll(/\bicon(?:=|:\s*)["']([A-Za-z]\w*)["']/g)) if (m[0].includes('=') || !app.has(m[1])) say(m[1], m.index);
  for (const m of src.matchAll(/\bicon=\{([^{}]*)\}/g)) {
    // A result, not what is compared with: after ? : || or alone.
    for (const n of m[1].matchAll(/(?:^|\?|:|\|\|)\s*['"]([A-Za-z]\w*)['"](?!\s*\)?\s*[=!]==)/g)) say(n[1], m.index);
  }
});

if (wrong.length) { console.error(`No such icon:\n${wrong.join('\n')}`); process.exit(1); }
console.log(`icons: ${files.length} files, all there`);
