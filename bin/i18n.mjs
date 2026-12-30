#!/usr/bin/env node
// The translations of an app made with One UI: what is missing, what is not
// translated yet, and the wrapping of its texts. docs/I18N.md is the guide.
//
//   node node_modules/one-ui/bin/i18n.mjs check          in the folder of package.json; exit 1 when something is wrong
//     --list                 with every key and place, not only the first ones
//     --same                 also what is the same as in English
//   ... texts [file ...]     the texts without t(), and how many there are
//   ... wrap <file ...>      puts t() around them; prints what is left to do by hand
//     --maybe                also what only looks like a text
//     --dry                  prints, writes nothing
//   ... stub [--from <dir>]  the missing keys as a table, filled where One UI's or
//                            another app's catalogs (Ignis: ui/src/i18n) have the text
//   ... merge <table.json>   puts such a table into the catalogs (and French's no-break spaces in)
//   ... sort                 sorts the catalogs and drops keys nothing uses
//
// package.json of the app:
//   "i18n": {
//     "src": "src/modern",                    where the texts are
//     "catalogs": "src/modern/i18n",          <lang>.json, or <lang>/<part>.json
//     "parts": { "help": ["services/helpContent.jsx"] },   files with a part of their own
//     "server": ["src/scripts"],              where the texts for serverTexts() come from
//     "skip": ["services/appNames.js"],       files without texts for people (lists of names)
//     "keep": ["Container Manager"],          names that stay
//     "same": ["Docker"] }                    keys whose translation is the English on purpose, or breaks a style rule on purpose
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findTexts, readKeys, sources, wrap } from './i18n-lib.mjs';
import { LANG_CODES, PLURAL_EXTRA } from '../src/i18n/core.js';

const here = dirname(fileURLToPath(import.meta.url));
const [cmd = 'check', ...rest] = process.argv.slice(2);
const flag = (n) => rest.includes(`--${n}`);
const opt = (n) => { const i = rest.indexOf(`--${n}`); return i >= 0 ? rest[i + 1] : ''; };
const files = rest.filter((x, i) => !x.startsWith('--') && rest[i - 1] !== '--from');
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const conf = { src: 'src', parts: {}, server: [], skip: [], keep: [], same: [], ...pkg.i18n };
conf.catalogs = conf.catalogs || join(conf.src, 'i18n');
const LANGS = LANG_CODES.filter((l) => l !== 'en');
const short = (f) => relative(process.cwd(), f).replace(/\\/g, '/');
const json = (f) => JSON.parse(readFileSync(f, 'utf8'));

// { part: { key: text } } of a language, from <lang>.json or <lang>/*.json.
const catalog = (dir, lang) => {
  const one = join(dir, `${lang}.json`), many = join(dir, lang);
  const out = {};
  if (existsSync(one)) out.base = json(one);
  if (existsSync(many)) for (const f of readdirSync(many).filter((x) => x.endsWith('.json'))) out[basename(f, '.json')] = json(join(many, f));
  return out;
};
const flat = (parts) => Object.assign({}, ...Object.values(parts));
const write = (lang, part, map) => {
  const many = existsSync(join(conf.catalogs, lang)) || Object.keys(conf.parts).length > 0;
  const f = many ? join(conf.catalogs, lang, `${part}.json`) : join(conf.catalogs, `${lang}.json`);
  mkdirSync(dirname(f), { recursive: true });
  const keys = Object.keys(map).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  writeFileSync(f, `${JSON.stringify(Object.fromEntries(keys.map((k) => [k, map[k]])), null, 1)}\n`);
};
const isOwn = resolve(conf.catalogs) === resolve(here, '../src/i18n/own');
const own = Object.fromEntries(LANGS.map((l) => [l, isOwn ? {} : flat(catalog(join(here, '../src/i18n/own'), l))]));

// Every key the app uses: key -> { at: [places], parts: Set, kind }.
const used = new Map();
const problems = [];
const partOf = (f) => { const r = short(relative(resolve(conf.src), resolve(f)) ? resolve(f) : f); return Object.keys(conf.parts).find((p) => conf.parts[p].some((x) => r === short(join(conf.src, x)) || r.startsWith(`${short(join(conf.src, x))}/`))) || 'base'; };
const all = () => sources(conf.src, [conf.catalogs, ...conf.skip.map((f) => join(conf.src, f))]);
const collect = () => {
  const use = (key, f, line, form) => {
    const u = used.get(key) || { at: [], parts: new Set(), forms: new Set() };
    u.at.push(`${short(f)}:${line}`); u.parts.add(partOf(f)); u.forms.add(form); used.set(key, u);
  };
  for (const f of all()) {
    const r = readKeys(readFileSync(f, 'utf8'));
    r.keys.forEach((k) => use(k.key, f, k.line, 'text'));
    r.plurals.forEach((p) => { use(p.one, f, p.line, 'one'); use(p.other, f, p.line, 'other'); });
    r.problems.forEach((p) => problems.push(`${short(f)}:${p.line} ${p.text}`));
  }
};
// The keys a language needs: its own plural forms, without those it has not.
const needed = (lang) => {
  const out = new Map();
  for (const [key, u] of used) {
    if (lang === 'tr' && u.forms.size === 1 && u.forms.has('one')) continue;
    out.set(key, u);
    if (u.forms.has('other')) for (const x of PLURAL_EXTRA[lang] || []) out.set(`${x}|${key}`, u);
  }
  return out;
};
const missingIn = (lang, have) => [...needed(lang)].filter(([k]) => !have[k] && !own[lang][k]);

const holes = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
const STYLE = {
  fr: [[/[^\s\u00a0\u202f][:;?!»](?=[\s"»]|$)/u, 'no-break space missing before : ; ? ! »'], [/[ ][:;?!%»]/u, 'a plain space before : ; ? ! % », it must be a no-break one'], [/\d%/, 'no-break space missing before %'], [/\b(vous|votre|vos)\b/iu, 'vous: the user is tu'], [/\p{L}'\p{L}/u, 'the apostrophe is ’']],
  de: [[/\b(Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihnen)\b/u, 'Ihr/Ihnen: the user is du'], [/\p{L} (Sie)\b/u, 'Sie: the user is du']],
  es: [[/\busted(es)?\b/iu, 'usted: the user is tú'], [/^[^¿]*\?/u, '¿ missing']],
  ru: [[/(^|[^\p{L}])(вы|вас|вам|вами|ваш\p{L}*)(?!\p{L})/iu, 'вы: the user is ты']],
  tr: [[/\{\w+\}['’]?\p{L}/u, 'a suffix on a placeholder'], [/(^|[^\p{L}{’])(siz|sizin|size|sizi)(?!\p{L})/iu, 'siz: the user is sen'], [/\p{L}(ınız|iniz|unuz|ünüz)(?!\p{L})/iu, '-iniz: the user is sen'], [/\d ?%/, 'the percent sign stands before the number'], [/vazgeç|yükleyici/iu, 'not our word: at (discard), loader'], [/\p{L}'\p{L}/u, 'the apostrophe is ’']],
};
const show = (title, list, most = 12) => {
  if (!list.length) return;
  console.log(`${title}: ${list.length}`);
  const n = flag('list') ? list.length : most;
  list.slice(0, n).forEach((x) => console.log(`  ${x}`));
  if (list.length > n) console.log(`  ... ${list.length - n} more (--list)`);
};
const textsOf = (list) => list.map((f) => [f, findTexts(readFileSync(f, 'utf8'), { keep: conf.keep }).found]);

if (cmd === 'check') {
  collect();
  let bad = problems.length;
  show('Source', problems);
  const raw = textsOf(all()).flatMap(([f, l]) => l.filter((x) => x.sure).map((x) => `${short(f)}:${x.line} ${x.text.slice(0, 90)}`));
  bad += raw.length;
  show('Not translated yet', raw);
  if (conf.server.length) {
    // A template whose words the server no longer says is dead.
    const dirs = conf.server.flatMap((d) => (statSync(d).isDirectory() ? readdirSync(d, { recursive: true }).map((x) => join(d, String(x))).filter((x) => statSync(x).isFile() && !/\.(png|spk|tgz|gz)$/.test(x)) : [d]));
    const said = dirs.map((f) => readFileSync(f, 'utf8')).join('\n').replace(/\\(["'])/g, '$1').replace(/["'] ?\+ ?\n?\s*["']/g, '');
    // Most of the words of its longest piece, in a row: the server puts some
    // together from parts.
    const says = (piece) => { const w = piece.split(' '); for (let n = w.length; n >= w.length * 0.5; n -= 1) for (let i = 0; i + n <= w.length; i += 1) if (said.includes(w.slice(i, i + n).join(' '))) return true; return false; };
    const from = [];
    for (const f of all()) { const code = readFileSync(f, 'utf8'); if (/serverTexts\(/.test(code)) readKeys(code).keys.forEach((k) => { const best = k.key.split(/\{\w+\}/).sort((a, b) => b.length - a.length)[0].trim(); if (best && !says(best)) from.push(`${short(f)}:${k.line} ${k.key}`); }); }
    show('No longer said by the server', from);
    bad += from.length;
  }
  for (const lang of LANGS) {
    const parts = catalog(conf.catalogs, lang), have = flat(parts), need = needed(lang);
    const lost = missingIn(lang, have).map(([k, u]) => `${k}   (${u.at[0]})`);
    // In a part of its own, but used outside it: not there when it is shown.
    const early = Object.keys(parts).filter((p) => p !== 'base').flatMap((p) => Object.keys(parts[p]).filter((k) => need.has(k) && [...need.get(k).parts].some((x) => x !== p)).map((k) => `${p}: ${k}`));
    const dead = Object.keys(have).filter((k) => !need.has(k));
    const wrong = Object.entries(have).filter(([k, v]) => v && holes(k) !== holes(v) && !(/^(one|few)\|/.test(k))).map(([k, v]) => `${k} -> ${v}`);
    const edge = Object.entries(have).filter(([k, v]) => v && (v !== v.trim()) !== (k !== k.trim())).map(([k]) => k);
    const style = Object.entries(have).filter(([k]) => !conf.same.includes(k)).flatMap(([k, v]) => STYLE[lang].filter(([rx]) => rx.test(v)).map(([, why]) => `${v.slice(0, 70)}   ${why}`));
    const same = Object.entries(have).filter(([k, v]) => v === k && /\p{Ll}{3}/u.test(k) && !conf.same.includes(k) && !conf.keep.includes(k)).map(([k]) => k);
    console.log(`${lang}: ${Object.keys(have).length} texts, ${lost.length} missing`);
    show(`${lang}, missing`, lost); show(`${lang}, unused`, dead); show(`${lang}, placeholders differ`, wrong); show(`${lang}, spaces at the ends`, edge); show(`${lang}, used outside its part`, early); show(`${lang}, style`, style);
    if (flag('same')) show(`${lang}, as in English`, same);
    bad += lost.length + dead.length + wrong.length + edge.length + early.length + style.length;
  }
  console.log(bad ? `i18n: ${bad} to put right` : `i18n: ${used.size} texts in ${LANGS.length} languages, all there`);
  process.exit(bad ? 1 : 0);
} else if (cmd === 'texts') {
  const l = textsOf(files.length ? files.flatMap((f) => sources(f, [conf.catalogs])) : all());
  const uniq = new Map(); let maybe = 0;
  for (const [f, found] of l) {
    for (const x of found) { if (x.sure) uniq.set(x.text, (uniq.get(x.text) || 0) + 1); else maybe += 1; }
    if (flag('list')) found.forEach((x) => console.log(`${short(f)}:${x.line} ${x.sure ? '' : '(perhaps) '}${x.text}`));
    else if (found.length) console.log(`${String(found.filter((x) => x.sure).length).padStart(5)}  ${short(f)}`);
  }
  const words = [...uniq.keys()].join(' ').split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
  console.log(`${uniq.size} different texts, ${words} words, in ${l.filter((x) => x[1].length).length} files; ${maybe} more only look like one`);
} else if (cmd === 'wrap') {
  for (const f of files) {
    const code = readFileSync(f, 'utf8'), crlf = code.includes('\r\n');
    const r = wrap(code.replace(/\r\n/g, '\n'), { keep: conf.keep, maybe: flag('maybe') });
    if (!flag('dry')) writeFileSync(f, crlf ? r.code.replace(/\n/g, '\r\n') : r.code);
    console.log(`${short(f)}: ${r.done.length} wrapped, ${r.open.length} left`);
    r.done.filter((x) => x.note).forEach((x) => console.log(`  ${x.line}: ${x.note}: ${x.text}`));
    r.open.forEach((x) => console.log(`  ${x.line}: ${x.why}: ${x.text}`));
  }
} else if (cmd === 'stub') {
  collect();
  const from = opt('from'), other = Object.fromEntries(LANGS.map((l) => [l, from ? flat(catalog(from, l)) : {}]));
  const out = {};
  for (const lang of LANGS) for (const [k] of missingIn(lang, flat(catalog(conf.catalogs, lang)))) { out[k] = out[k] || {}; out[k][lang] = other[lang][k] || ''; }
  // [de, fr, es, ru, tr]; null where that language has or needs none.
  console.log(`{\n${Object.keys(out).map((k) => ` ${JSON.stringify(k)}: ${JSON.stringify(LANGS.map((l) => (l in out[k] ? out[k][l] : null)))}`).join(',\n')}\n}`);
} else if (cmd === 'merge') {
  collect();
  for (const lang of LANGS) {
    const parts = catalog(conf.catalogs, lang), touched = new Set();
    for (const f of files) {
      for (const [k, row] of Object.entries(json(f))) {
        let text = Array.isArray(row) ? row[LANGS.indexOf(lang)] : row[lang];
        if (!text) continue;
        // French: the space before : ; ? ! % » and after « does not break.
        if (lang === 'fr') text = text.replace(/ (?=[:;?!%»])/g, '\u00a0').replace(/« /g, '«\u00a0');
        const u = used.get(k.replace(/^(few|many)\|/, '')), p = u && u.parts.size === 1 ? [...u.parts][0] : 'base';
        parts[p] = parts[p] || {}; parts[p][k] = text; touched.add(p);
      }
    }
    touched.forEach((p) => write(lang, p, parts[p]));
    console.log(`${lang}: ${Object.keys(flat(parts)).length} texts`);
  }
} else if (cmd === 'sort') {
  collect();
  for (const lang of LANGS) {
    const need = needed(lang);
    for (const [p, map] of Object.entries(catalog(conf.catalogs, lang))) write(lang, p, Object.fromEntries(Object.entries(map).filter(([k]) => need.has(k))));
  }
} else { console.error(`i18n: no command "${cmd}"`); process.exit(2); }
