import { render } from 'preact';
import { el, raw } from './html';

// One UI's own components as the builder's plain markup: a part (parts.jsx)
// is drawn once with Preact, away from the page, and what it drew is read
// back as a tree of html.js. So a part in the builder is the library's part,
// not a copy of it, and follows it.
//
// In what a part draws, <oui-slot name="body" class="…" /> stands where its
// blocks go. What a part needs at run time is in parts-runtime.js.

// What Tailwind's reset does for the library's components, on their own
// elements only: a block of the plain stylesheet inside a part keeps its look.
const RESET = 'h1, h2, h3, h4, p, ul, ol, li, dl, dt, dd, button, a, label, input, svg, summary, code, small, figure';

const attrsOf = (n) => Object.fromEntries(Array.from(n.attributes).map((a) => [a.name, a.value]));

const treeOf = (n, c) => {
  if (n.nodeType === 3) return n.data;
  if (n.nodeType !== 1) return null;
  const tag = n.tagName.toLowerCase();
  if (tag === 'oui-slot') {
    const { name, tag: as = 'div', ...rest } = attrsOf(n);
    return c.slot(name, as, { ...rest, 'data-oui-slot': name });
  }
  const kids = Array.from(n.childNodes);
  // Words, and what stands in a line with them, are written as they are: a
  // line break between them would show as a space.
  const line = kids.some((k) => k.nodeType === 3 && k.data.trim()) || kids.every((k) => k.nodeType === 1 && /^(span|b|i|svg|img|small)$/i.test(k.tagName));
  if (!n.querySelector('oui-slot') && (tag === 'svg' || line)) return raw(n.outerHTML);
  return el(tag, attrsOf(n), kids.map((k) => treeOf(k, c)));
};

// What a view draws, as elements of its own that nothing changes any more.
export const copyOf = (view) => {
  const box = document.createElement('div');
  render(view, box);
  const copy = box.cloneNode(true);
  render(null, box);
  return copy.firstElementChild || document.createElement('div');
};

// `view` drawn, with `extra` attributes on its root element. `after` may
// change what was drawn before it is read.
export const drawn = (view, c, extra = {}, after = null) => {
  const root = copyOf(view);
  if (after) after(root);
  // StateCard's tint is the plain stylesheet's, and so is the dot after a
  // section's title.
  const edge = /\boui-state-edge oui-state-(\w+)\b/.exec(root.className);
  if (edge) {
    root.className = root.className.replace(edge[0], '').trim();
    root.setAttribute('data-oui-state', edge[1]);
  }
  for (const dot of root.querySelectorAll(':scope > div:first-child > h3 > [data-dot]')) dot.remove();
  for (const n of [...(root.matches(RESET) ? [root] : []), ...root.querySelectorAll(RESET)]) n.classList.add('oui-r');
  const { class: cls, ...own } = attrsOf(root);
  const attrs = c.attrs({ class: `oui-part ${cls || ''}`.trim(), ...own, ...extra });
  const kids = Array.from(root.childNodes);
  return el(root.tagName.toLowerCase(), attrs, kids.map((k) => treeOf(k, c)));
};
