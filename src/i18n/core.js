// The translation rules, without any state (index.js has that), as Ignis's
// i18n/core.js has them, so a catalog of one reads the same in the other.
//
// A catalog is a flat object: the ENGLISH text is the key, the translation
// the value, { "Save": "Speichern", "{n} files": "{n} Dateien" }. A text
// without an entry shows as written, in English.
//
// A context, for an English word that needs two translations, goes before a
// bar: t('verb|Open') and t('state|Open'). English shows the part after the
// bar; the catalog has the whole key.

export { tk } from './tk.js';

export const LANGS = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'ru', name: 'Русский' },
  { code: 'tr', name: 'Türkçe' },
];
export const LANG_CODES = LANGS.map((l) => l.code);
export const isLang = (l) => LANG_CODES.indexOf(l) !== -1;

// "de-AT", "de_AT.UTF-8", "DE" -> "de"; '' for a language that is not here.
export const langOf = (tag) => {
  const l = String(tag || '').toLowerCase().split(/[-_.]/)[0];
  return isLang(l) ? l : '';
};

// "verb|Open" -> "Open". Only a short lower-case word counts as a context, so
// English text that happens to hold a bar is left whole.
const CONTEXT = /^[a-z][a-z0-9-]{0,23}\|/;
export const stripContext = (text) => (CONTEXT.test(text) ? text.slice(text.indexOf('|') + 1) : text);

// {name} placeholders, from vars. One without a value stays as written, so a
// missing value is seen rather than silently empty.
export const fill = (s, vars) => (vars
  ? s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m))
  : s);

const has = (catalog, key) => !!catalog && Object.prototype.hasOwnProperty.call(catalog, key) && !!catalog[key];

export function translate(catalog, text, vars) {
  const key = String(text);
  return fill(has(catalog, key) ? catalog[key] : stripContext(key), vars);
}

// Which form a count takes. English, German, Spanish: one for exactly 1.
// French: one for 0 and 1. Russian: one for 1, 21, 31 ..., few for 2-4,
// 22-24 ..., many for 0, 5-20 ..., other for fractions. Turkish has one form:
// the noun stays singular after a number, so it is always "other".
export function pluralCategory(lang, n) {
  if (lang === 'tr') return 'other';
  if (lang === 'fr') return n === 0 || n === 1 ? 'one' : 'other';
  if (lang !== 'ru') return n === 1 ? 'one' : 'other';
  if (!Number.isInteger(n)) return 'other';
  const a = Math.abs(n); const d = a % 10; const h = a % 100;
  if (d === 1 && h !== 11) return 'one';
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? 'few' : 'many';
}
// English has only two forms, so the others are keys of their own, written as
// a context on the plural: 'few|{n} files' and 'many|{n} files'.
export const PLURAL_EXTRA = { ru: ['few', 'many'] };

export function translatePlural(catalog, lang, n, one, other, vars) {
  let cat = pluralCategory(lang, Number(n));
  const all = { n, ...vars };
  // A singular written without the number ("One file waits") means exactly 1,
  // while Russian's "one" is also 21 and French's also 0: those take the form
  // that has the number.
  if (cat === 'one' && Number(n) !== 1 && String(one).indexOf('{n}') === -1) cat = lang === 'ru' ? 'many' : 'other';
  if (cat === 'one') return translate(catalog, one, all);
  const key = `${cat}|${other}`;
  return translate(catalog, cat !== 'other' && has(catalog, key) ? key : other, all);
}

// ---- texts a server composes
//
// A CGI or a Go helper answers in English. The ones the page knows are
// templates here, with {placeholders} for what differs:
//
//   const said = serverTexts([tk('{file} is not there.'), tk('Unknown action.')]);
//   said(error)   -> the same in the user's language, or as it came
//
// The text is matched whole; the template with the most fixed letters wins.
// Several said in one, "first; second", are each looked up.
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function matcher(templates) {
  const list = templates.map((key) => {
    const names = [];
    const rx = stripContext(key).split(/(\{\w+\})/).map((p) => {
      if (!/^\{\w+\}$/.test(p)) return escape(p);
      names.push(p.slice(1, -1));
      return '([\\s\\S]+?)';
    }).join('');
    return { key, names, rx: new RegExp(`^${rx}$`), fixed: key.replace(/\{\w+\}/g, '').length };
  }).sort((a, b) => b.fixed - a.fixed);
  return (text) => {
    for (const x of list) {
      const m = x.rx.exec(text);
      if (m) return { key: x.key, vars: Object.fromEntries(x.names.map((n, i) => [n, m[i + 1]])) };
    }
    return null;
  };
}
