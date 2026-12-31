// The language of an app made with One UI.
//
//   import { t, tn, tk } from 'one-ui/i18n';
//   t('Save')                              "Speichern" in German
//   t('{name} is running', { name })       placeholders
//   t('verb|Open')                         a context (core.js)
//   tn(n, '{n} file', '{n} files')         {n} is the count, in the language's digits
//   tk('Overview')                         only marked; shown later with t(label)
//
// English is the source and the fallback, and needs nothing: without
// startLang() everything is English, and One UI's own words with it. The other
// languages are files of their own, loaded when one is chosen (docs/I18N.md).
import { useEffect, useState } from 'preact/hooks';
import {
  LANGS, LANG_CODES, isLang, langOf, tk, translate, translatePlural, matcher,
} from './core.js';
import withNodes from './withNodes.js';

export { LANGS, LANG_CODES, isLang, langOf, tk, withNodes };

let current = 'en';
let catalog = {};
let choice = '';
let conf = null;
const subscribers = new Set();
// The parts of the app's catalogs asked for: 'base' is the app's own, others
// come with the page that needs them (withPart).
const wanted = new Set(['base']);
const loaded = {};
// Those of them that are in `catalog`.
let there = new Set();

export const getLang = () => current;
// What was picked: a language's code, or '' for automatic.
export const getLangChoice = () => choice;
// Whether the app has languages at all: the appearance menu offers them then.
export const hasLangs = () => !!conf;

const emit = () => subscribers.forEach((fn) => { try { fn(current); } catch (e) { /* a component that is gone */ } });
export const onLangChange = (fn) => { subscribers.add(fn); return () => subscribers.delete(fn); };

const read = (key) => { try { return localStorage.getItem(key) || ''; } catch (e) { return ''; } };
const plain = (m) => (m && m.default) || m || {};

// A file that did not come is asked for again: on a busy NAS one request that
// fails is no reason for a page in English.
const AGAIN = [500, 1500, 4000];
const ask = async (fn, lang, part) => {
  for (let i = 0; ; i += 1) {
    try { return plain(fn ? await fn(lang, part) : {}); } catch (e) { // eslint-disable-line no-await-in-loop
      if (i >= AGAIN.length) throw e;
      await new Promise((r) => { setTimeout(r, AGAIN[i]); }); // eslint-disable-line no-await-in-loop
    }
  }
};

// One part in one language: the app's file, and with 'base' One UI's own
// words. One that cannot be had at all leaves its texts in English.
const load = (lang, part) => {
  const key = `${lang}/${part}`;
  if (!loaded[key]) {
    loaded[key] = Promise.all((part === 'base' ? [conf.own, conf.load] : [conf.load]).map((fn) => ask(fn, lang, part)))
      .then((parts) => Object.assign({}, ...parts))
      .catch(() => { delete loaded[key]; return {}; });
  }
  return loaded[key];
};
const gather = async (lang) => {
  if (lang === 'en') return { texts: {}, names: [...wanted] };
  let names; let parts;
  // Once more where a page asked for its part meanwhile.
  do { names = [...wanted]; parts = await Promise.all(names.map((p) => load(lang, p))); } while (names.length < wanted.size); // eslint-disable-line no-await-in-loop
  return { texts: Object.assign({}, ...parts.reverse()), names };
};

let turn = 0;
const show = async (lang) => {
  const l = isLang(lang) ? lang : 'en';
  turn += 1;
  const mine = turn;
  const { texts, names } = await gather(l);
  // Another one was chosen while this one loaded.
  if (mine !== turn) return current;
  current = l;
  catalog = texts;
  there = new Set(names);
  try { document.documentElement.lang = l; } catch (e) { /* no document */ }
  emit();
  return l;
};

const auto = async () => {
  let l = '';
  try { l = conf && conf.detect ? await conf.detect() : ''; } catch (e) { /* the browser's then */ }
  // A detector that knows the language answers with its code or 'en'; one
  // that knows nothing answers ''.
  return isLang(l) ? l : browserLang();
};

// The first of the browser's languages, English where that is none of ours.
export const browserLang = () => {
  try { return langOf((navigator.languages && navigator.languages[0]) || navigator.language) || 'en'; } catch (e) { return 'en'; }
};

// Before the app is drawn:
//
//   startLang({ load: (lang) => import(`./i18n/${lang}.json`), own, detect }).then(() => render(...));
//
//   load     (lang, part) => the app's catalog; part is 'base', or what
//            withPart() names
//   own      One UI's own words: import { own } from 'one-ui/i18n/own'
//   detect   () => the language of the app's user where the app knows it, ''
//            where not (then the browser's): 'one-ui/i18n/dsm' has DSM's
//   key      where this browser keeps what was picked
//
// Resolves with the language once its texts are there: the first picture is in
// the right language, however slow the NAS is. Only after `wait` ms it goes on
// without them (a request that never ends), and the texts follow when they come.
export function startLang({ load: get, own, detect, key = 'arcLang', wait = 60000 } = {}) {
  conf = { load: get, own, detect, key };
  const kept = read(key);
  choice = isLang(kept) ? kept : '';
  try {
    // Picked in another window of the same browser.
    window.addEventListener('storage', (e) => { if (e.key === key) pick(e.newValue || ''); });
  } catch (e) { /* no window */ }
  const ready = choice ? show(choice) : auto().then((l) => (choice ? current : show(l)));
  return Promise.race([ready, new Promise((r) => { setTimeout(() => r(current), wait); })]);
}

const pick = async (code) => {
  choice = isLang(code) ? code : '';
  return show(choice || await auto());
};
// The user's choice: a code, or '' for automatic.
export function chooseLang(code) {
  try { if (isLang(code)) localStorage.setItem(conf.key, code); else localStorage.removeItem(conf.key); } catch (e) { /* this session only */ }
  return pick(code);
}

// A page with a part of the catalogs of its own (a long help), loaded with it:
//   lazyPage(withPart('help', () => import('./Help')))
// Pages may share a part: each waits for it, also where another one asked for
// it first and it is still on its way.
export const withPart = (part, get) => () => {
  wanted.add(part);
  const l = current;
  const texts = l !== 'en' && !there.has(part)
    ? load(l, part).then((x) => { if (current === l && !there.has(part)) { catalog = { ...x, ...catalog }; there.add(part); } }) : null;
  return Promise.all([get(), texts]).then(([m]) => m);
};

// Draws the calling component anew when the language changes; returns it. In
// the app's outermost component, once.
export function useLang() {
  const [, bump] = useState(0);
  useEffect(() => onLangChange(() => bump((n) => n + 1)), []);
  return current;
}

export const t = (text, vars) => translate(catalog, text, vars);
export const tn = (n, one, other, vars) => translatePlural(catalog, current, n, one, other, { n: formatNumber(n), ...vars });

// A table of words built at load, { close: tk('Close'), of: (n) => t(...) },
// in the language: what is text is translated, the rest stays.
export const words = (table) => Object.fromEntries(Object.entries(table).map(([k, v]) => [k, typeof v === 'string' ? t(v) : v]));

// What the system itself says, inside a server's texts.
const SYSTEM = [
  tk('Permission denied'), tk('No space left on device'), tk('Disk quota exceeded'), tk('Read-only file system'), tk('No such file or directory'),
  tk('Input/output error'), tk('Connection refused'), tk('Connection timed out'), tk('Device or resource busy'),
];

// Texts a server composed (core.js, matcher). What a placeholder caught may be
// such a text again: "The original stays: {why}".
export const serverTexts = (templates) => {
  const find = matcher([...templates, ...SYSTEM]);
  const one = (text) => {
    const hit = find(text);
    if (!hit) return null;
    return t(hit.key, Object.fromEntries(Object.entries(hit.vars).map(([k, v]) => [k, one(v) ?? v])));
  };
  return (text) => {
    if (current === 'en' || typeof text !== 'string' || !text) return text;
    const all = one(text);
    if (all !== null) return all;
    return text.indexOf('; ') < 0 ? text : text.split('; ').map((p) => { const x = one(p); return x === null ? p : x; }).join('; ');
  };
};

// ---- numbers, dates and times in the language

// The browser's own variant of the language where it has one (de-AT, es-MX).
// English where the browser's first language is another: British, so times
// have 24 hours and the day stands before the month, as the user has it
// everywhere else.
export function locale() {
  let list = [];
  try { list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]).map(String); } catch (e) { /* none */ }
  const is = (l) => l.toLowerCase().split('-')[0] === current;
  if (current === 'en' && list[0] && !is(list[0])) return 'en-GB';
  return list.find(is) || current;
}

// The same for what formats by itself: nothing without languages, so the
// browser's own stays.
export const ownLocale = () => (conf ? locale() : undefined);

export function formatNumber(v, opts) {
  const n = Number(v);
  if (v === null || v === '' || !Number.isFinite(n)) return String(v);
  try { return new Intl.NumberFormat(locale(), opts).format(n); } catch (e) { return String(n); }
}
export const formatFixed = (v, digits) => formatNumber(v, { minimumFractionDigits: digits, maximumFractionDigits: digits });
// From 0 to 100: "38%", "38 %", "%38".
export const formatPercent = (pct, digits = 0) => formatNumber(Number(pct) / 100, { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits });

// French counts octets (Ko, Mo, Go), Russian has letters of its own.
const UNITS = {
  B: tk('unit|B'), KB: tk('unit|KB'), MB: tk('unit|MB'), GB: tk('unit|GB'), TB: tk('unit|TB'), PB: tk('unit|PB'),
  KiB: tk('unit|KiB'), MiB: tk('unit|MiB'), GiB: tk('unit|GiB'), TiB: tk('unit|TiB'),
  'B/s': tk('unit|B/s'), 'KB/s': tk('unit|KB/s'), 'MB/s': tk('unit|MB/s'), 'GB/s': tk('unit|GB/s'),
};
export const unit = (u) => (UNITS[u] ? t(UNITS[u]) : u);

// Epoch seconds, milliseconds or a Date.
const asDate = (d) => (d instanceof Date ? d : new Date(typeof d === 'number' && d < 1e12 ? d * 1000 : d));
export function formatDate(d, opts = { dateStyle: 'medium' }) {
  const x = asDate(d);
  if (Number.isNaN(x.getTime())) return '';
  try { return new Intl.DateTimeFormat(locale(), opts).format(x); } catch (e) { return x.toDateString(); }
}
export const formatTime = (d, opts = { hour: '2-digit', minute: '2-digit' }) => formatDate(d, opts);
export const formatDateTime = (d, opts = { dateStyle: 'medium', timeStyle: 'medium' }) => formatDate(d, opts);

// How long: "45 s", "12 min", "2 h 5 min"; '' for nothing.
export const formatDuration = (seconds) => {
  const s = Number(seconds);
  if (!s || s < 0) return '';
  if (s < 60) return t('{n} s', { n: Math.round(s) });
  const m = Math.floor(s / 60);
  if (m < 60) return t('{n} min', { n: m });
  return t('{h} h {m} min', { h: Math.floor(m / 60), m: m % 60 });
};

// When something happened, as a list of notices says it: "Today, 14:30",
// "Yesterday, 09:12", "3 days ago", then the date.
export const formatWhen = (at) => {
  const d = asDate(at);
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const now = new Date();
  const days = Math.round((day(now) - day(d)) / 86400000);
  if (days <= 0) return t('Today, {time}', { time: formatTime(d) });
  if (days === 1) return t('Yesterday, {time}', { time: formatTime(d) });
  if (days < 7) return tn(days, '{n} day ago', '{n} days ago');
  return formatDate(d, { day: 'numeric', month: 'short', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' });
};
