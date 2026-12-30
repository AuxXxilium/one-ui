#!/usr/bin/env node
// A built page in every language, in headless Chrome, with made-up answers in
// place of the server: pictures, texts left in English, texts cut off.
//
//   node node_modules/one-ui/bin/i18n-look.mjs <built page's folder> <answers.js> <pictures' folder>
//     --langs de,tr        only these (English is always looked at first)
//     --screens jobs,rules:bad   only these
//     --sizes 1440x900,390x844
//     --keep "Holiday,volume1"   words of the made-up data, not to be reported
//
// answers.js (CommonJS): { <tab>: { <variant>: { cgi: { <script>: (_, request) => answer }, act } } };
// the page is opened with ?tab=<tab>, `<script>.cgi` gets the answer, act(page)
// presses what the picture needs. It names buttons in English: the names are
// put into the language here. Needs playwright (NODE_PATH).
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANG_CODES, matcher, stripContext, translate } from '../src/i18n/core.js';

const need = createRequire(join(process.cwd(), 'x.js'));
const { chromium } = need('playwright');
const [ui, answers, out, ...rest] = process.argv.slice(2);
const opt = (n, d) => { const i = rest.indexOf(`--${n}`); return i < 0 ? d : rest[i + 1]; };
const langs = ['en', ...opt('langs', LANG_CODES.join()).split(',').filter((l) => l !== 'en')];
const sizes = opt('sizes', '1440x900,390x844').split(',').map((s) => s.split('x').map(Number));
const SET = need(resolve(answers));
const screens = opt('screens', Object.entries(SET).flatMap(([t, v]) => Object.keys(v).map((k) => `${t}:${k}`)).join()).split(',');
const keep = opt('keep', '').split(',').filter(Boolean);
const own = join(dirname(fileURLToPath(import.meta.url)), '../src/i18n/own');
const read = (dir, l) => { const f = [join(dir, `${l}.json`), ...(existsSync(join(dir, l)) && statSync(join(dir, l)).isDirectory() ? readdirSync(join(dir, l)).map((x) => join(dir, l, x)) : [])].filter(existsSync); return Object.assign({}, ...f.map((x) => JSON.parse(readFileSync(x, 'utf8')))); };
const pkg = existsSync('package.json') ? JSON.parse(readFileSync('package.json', 'utf8')) : {};
const catalogs = opt('catalogs', pkg.i18n ? pkg.i18n.catalogs || join(pkg.i18n.src, 'i18n') : '');
const names = new Set((pkg.i18n && pkg.i18n.keep) || []);
const cat = Object.fromEntries(langs.map((l) => [l, l === 'en' ? {} : { ...read(own, l), ...(catalogs ? read(catalogs, l) : {}) }]));
const TYPE = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };

// A button's English name in the language, also one with a value in it.
const inLang = (lang) => {
  const find = matcher(Object.keys(cat[lang]).filter((k) => !/^(few|many)\|/.test(k)));
  return (name) => { if (lang === 'en' || typeof name !== 'string') return name; if (cat[lang][name]) return cat[lang][name]; const m = find(name); return m && m.key.replace(/\{\w+\}/g, '').length > 2 ? translate(cat[lang], m.key, m.vars) : name; };
};
const speak = (page, lang) => {
  const say = inLang(lang);
  const wrap = (o) => new Proxy(o, { get: (x, k) => {
    const v = x[k];
    if (typeof v !== 'function') return v;
    if (k === 'getByRole') return (r, a) => wrap(x.getByRole(r, a && { ...a, name: say(a.name) }));
    if (['getByLabel', 'getByText', 'getByTitle', 'getByPlaceholder'].includes(k)) return (n, a) => wrap(x[k](say(n), a));
    if (['locator', 'first', 'last', 'nth', 'filter', 'getByTestId'].includes(k)) return (...a) => wrap(v.apply(x, a));
    return v.bind(x);
  } });
  return wrap(page);
};

// What the page shows, and what of it does not fit.
const LOOK = () => {
  const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const texts = new Set(), cut = [];
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.closest('svg, script, style, pre, code')) continue;
    for (const a of ['title', 'aria-label', 'placeholder']) if (e.getAttribute(a)) texts.add(e.getAttribute(a));
    const mine = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).map((n) => n.data.trim());
    mine.forEach((x) => texts.add(x));
    const s = getComputedStyle(e);
    if (mine.length && !e.closest('select') && (s.overflowX === 'hidden' || s.overflowX === 'clip') && e.scrollWidth > e.clientWidth + 1 && !/sr-only/.test(e.className)) cut.push(`cut off: ${mine.join(' ').slice(0, 60)}`);
    if (e.tagName === 'BUTTON' && mine.length && e.scrollWidth > e.clientWidth + 2) cut.push(`button too narrow: ${mine.join(' ').slice(0, 60)}`);
  }
  // A word broken in two for want of room, without a hyphen.
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.closest('svg, script, style, pre, code, .sr-only, .font-mono') || getComputedStyle(e).hyphens === 'auto') continue;
    for (const n of e.childNodes) for (const m of n.nodeType === 3 ? n.data.matchAll(/(?<![\p{L}\p{N}._-])\p{L}{5,}(?![\p{L}\p{N}._-])/gu) : []) {
      const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
      if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) cut.push(`word broken: ${m[0]}`);
    }
  }
  const wide = document.documentElement.scrollWidth - window.innerWidth;
  if (wide > 0) cut.push(`page ${wide} px wider than the window`);
  for (const e of document.querySelectorAll('body *')) if (vis(e) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth && /auto|scroll/.test(getComputedStyle(e).overflowX) && !/PRE|TEXTAREA|INPUT|SELECT/.test(e.tagName)) cut.push(`scrolls sideways: ${String(e.className).slice(0, 50)}`);
  return { lang: document.documentElement.lang, texts: [...texts], cut };
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
let bad = 0;
const seen = {};
const jobs = langs.flatMap((l) => screens.flatMap((s) => sizes.map((z) => [l, s, z])));
const run = async () => {
  for (let x; (x = jobs.shift());) {
    const [lang, screen, [w, h]] = x, [tab, variant = 'some'] = screen.split(':'), name = `${tab}${variant === 'some' ? '' : `-${variant}`}-${w}-${lang}`;
    const c = (SET[tab] || {})[variant];
    if (!c) { console.log(`no answers for ${screen}`); bad += 1; continue; }
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, locale: 'en-US', hasTouch: w < 700 });
    await ctx.addInitScript((l) => { window.SYNO = { SDS: { Session: { SynoToken: 'x', lang: { en: 'enu', de: 'ger', fr: 'fre', es: 'spn', ru: 'rus', tr: 'trk' }[l] || l } } }; localStorage.setItem('darkMode', 'false'); }, lang);
    const page = await ctx.newPage(), err = [];
    page.on('pageerror', (e) => err.push(e.message));
    await page.route('**/*', async (r) => {
      const u = new URL(r.request().url()), cgi = (/([\w-]+)\.cgi$/.exec(u.pathname) || [])[1];
      if (cgi) { const f = c.cgi && c.cgi[cgi]; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(f ? await f({}, r.request()) : { success: true, events: [] }) }); }
      const rel = u.pathname.replace(/^\/a\/(b\/)?/, ''), f = [join(ui, rel || 'index.html'), join(ui, '..', rel), join(ui, basename(rel))].find((p) => existsSync(p) && statSync(p).isFile());
      return f ? r.fulfill({ body: readFileSync(f), contentType: TYPE[extname(f)] || 'application/octet-stream' }) : r.fulfill({ status: 404, body: '' });
    });
    await page.goto(`https://nas.example.com/a/b/index.html?tab=${tab}`); await page.waitForTimeout(Number(process.env.WAIT || 2500));
    if (c.act) try { await c.act(speak(page, lang)); } catch (e) { err.push(`act: ${e.message.split('\n')[0]}`); }
    const s = await page.evaluate(LOOK);
    await page.screenshot({ path: join(out, `${name}.png`), fullPage: false });
    seen[`${screen}|${w}|${lang}`] = s;
    if (s.lang !== lang) err.push(`<html lang="${s.lang}">`);
    if (err.length) { bad += 1; console.log(`${name}: ${err.join(' | ')}`); }
    await ctx.close();
  }
};
await Promise.all(Array.from({ length: 6 }, run));
await browser.close();

// Left in English: shown word for word as on the English page, though it is no
// name, no data and not the same word in the language.
const left = new Map();
for (const [k, s] of Object.entries(seen)) {
  const [screen, w, lang] = k.split('|'), en = seen[`${screen}|${w}|en`];
  if (lang === 'en' || !en) continue;
  const same = new Set(Object.entries(cat[lang]).filter(([a, b]) => stripContext(a) === b).map(([, b]) => b));
  for (const x of s.texts) {
    if (!en.texts.includes(x) || same.has(x) || names.has(x) || !/\p{Ll}{3}/u.test(x) || / › |\.\w{2,4}$/.test(x) || keep.some((n) => x.includes(n))) continue;
    if (!left.has(x)) left.set(x, new Set()); left.get(x).add(`${lang} ${screen}`);
  }
  const more = s.cut.filter((x) => !(/^(page|scrolls)/.test(x) ? en.cut.includes(x) : en.cut.some((y) => y.split(':')[0] === x.split(':')[0] && en.cut.length >= s.cut.length)));
  if (more.length) { bad += 1; console.log(`${screen} ${w} ${lang}: ${[...new Set(more)].join(' | ')}`); }
}
for (const [x, where] of left) { bad += 1; console.log(`the same as in English: ${x.slice(0, 110)}   (${[...where].slice(0, 3).join(', ')}${where.size > 3 ? ` and ${where.size - 3} more` : ''})`); }
console.log(bad ? `${bad} to look at` : `${Object.keys(seen).length} pictures, nothing in English, nothing cut off`);
process.exit(bad ? 1 : 0);
