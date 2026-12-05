// A small tree of HTML for the page builder, printed either as one line (for
// the canvas, redrawn on every change) or as indented markup a person reads
// (for the code people copy and the file they download).
//
//   el('div', { class: 'oui-row' }, el('span', null, 'Text'), raw('<svg>…</svg>'))
//
// An attribute that is null, undefined or false is left out, true is written
// bare (hidden, checked). Text is escaped when printed; raw() is not.

const VOID = new Set(['input', 'img', 'hr', 'br', 'meta', 'link']);

// Elements that can sit on a line with their neighbours. A block whose
// children are all of these, and short enough, is printed on one line.
const INLINE = new Set([
  'a', 'b', 'button', 'code', 'em', 'h1', 'h2', 'h3', 'img', 'input', 'label', 'option', 'p', 'small',
  'span', 'strong', 'summary', 'svg', 'td', 'th', 'textarea',
]);

// Whitespace inside these is part of the content, so they are never broken.
const KEEP = new Set(['pre', 'textarea']);

export const el = (tag, attrs, ...kids) => ({
  tag,
  attrs: attrs || {},
  kids: kids.flat(Infinity).filter((k) => k != null && k !== false && k !== ''),
});

export const raw = (html) => ({ raw: html });

export const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

const attrs = (a) => Object.entries(a)
  .filter(([, v]) => v != null && v !== false)
  .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escAttr(v)}"`))
  .join('');

const open = (n) => `<${n.tag}${attrs(n.attrs)}>`;

// The whole node on one line.
export const flat = (n) => {
  if (typeof n === 'string') return escText(n);
  if (n.raw != null) return n.raw;
  if (VOID.has(n.tag)) return open(n);
  return `${open(n)}${n.kids.map(flat).join('')}</${n.tag}>`;
};

const isInline = (k) => typeof k === 'string' || k.raw != null || INLINE.has(k.tag);

// The node as indented markup, four spaces a level, as demo/plain.html is.
export const pretty = (n, indent = '', width = 120) => {
  const line = flat(n);
  if (typeof n === 'string' || n.raw != null || VOID.has(n.tag) || !n.kids.length || KEEP.has(n.tag)) return indent + line;
  if (indent.length + line.length <= width && n.kids.every(isInline)) return indent + line;
  return [
    indent + open(n),
    ...n.kids.map((k) => pretty(k, `${indent}    `, width)),
    `${indent}</${n.tag}>`,
  ].join('\n');
};
