import { el, raw, flat, pretty, escAttr } from './html';
import { BLOCKS } from './blocks';
import { svgOf } from './icons';
import plainCss from '../../../plain/one-ui-plain.css?raw';
import plainJs from '../../../plain/one-ui-plain.js?raw';
import runtimeJs from './runtime.js?raw';

// A project made in the page builder, as markup: the canvas's (one line, with
// the attributes the canvas finds blocks by) and the file people download
// (indented, with nothing of the builder's left in it).
//
// A project is { name, subtitle, logo, accent, nav, api, pages: [{ id, title,
// icon, section, blocks }] }.

// The address of each page, #slug, from its title: unique, and stable while
// the title stays.
export const slugs = (project) => {
  const used = new Set();
  const out = {};
  for (const p of project.pages) {
    const base = String(p.title || 'page').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
    let s = base;
    for (let i = 2; used.has(s); i += 1) s = `${base}-${i}`;
    used.add(s);
    out[p.id] = s;
  }
  return out;
};

// Each credit on a line of its own, as <Credits compact /> draws them.
const CREDITS = () => [
  'One UI by ', el('a', { href: 'https://auxxxilium.tech' }, 'AuxXxilium'), el('br'),
  'Designed by ', el('a', { href: 'https://github.com/FulcrumCode' }, 'Fulcrum'),
];

// One block and everything in it. `edit` adds data-bid and data-type to the
// block's element and data-slot to each slot's element, for the canvas.
const renderBlock = (block, ctx) => {
  const def = BLOCKS[block.type];
  if (!def) return null;
  const slotOf = (name) => (block.slots && block.slots[name]) || [];
  const slotAttrs = (name) => (ctx.edit ? {
    'data-slot': `${block.id}:${name}`,
    'data-empty': def.slots[name].empty,
    class: def.slots[name].optional ? 'oui-optional' : null,
  } : {});
  const join = (a, b) => [a, b].filter(Boolean).join(' ') || null;
  const c = {
    attrs: (a) => (ctx.edit ? { ...a, 'data-bid': block.id, 'data-type': block.type } : a),
    slot: (name, tag, a) => {
      const kids = slotOf(name);
      if (!kids.length && def.slots[name].optional && !ctx.edit) return null;
      const s = slotAttrs(name);
      return el(tag, { ...a, ...s, class: join(a && a.class, s.class) }, kids.map((k) => renderBlock(k, ctx)));
    },
    container: (name, tag, a) => {
      const s = slotAttrs(name);
      return el(tag, c.attrs({ ...a, ...s, class: join(a && a.class, s.class) }), slotOf(name).map((k) => renderBlock(k, ctx)));
    },
    icon: (name) => (name ? raw(svgOf(name)) : null),
    fieldId: (name) => {
      const base = `f-${String(name || 'field').replace(/[^\w-]+/g, '-')}`;
      let id = base;
      for (let i = 2; ctx.ids.has(id); i += 1) id = `${base}-${i}`;
      ctx.ids.add(id);
      return id;
    },
    pageSlug: (id) => ctx.slugs[id] || null,
  };
  return def.render(block.props, c);
};

const renderPage = (page, ctx, hidden) => el('section', {
  'data-page': ctx.slugs[page.id],
  class: 'oui-stack',
  hidden,
  'data-slot': ctx.edit ? '@root' : null,
  'data-empty': ctx.edit ? 'Drag elements here from the left' : null,
}, page.blocks.map((b) => renderBlock(b, ctx)));

// The page list: pages without a section first, then each section under its
// heading, as the Sidebar groups them.
const renderNav = (project, ctx, activeId) => {
  const link = (p) => el('a', {
    href: `#${ctx.slugs[p.id]}`,
    'aria-current': p.id === activeId ? 'page' : null,
    'data-page-id': ctx.edit ? p.id : null,
  }, p.icon && raw(svgOf(p.icon)), el('span', null, p.title));
  const loose = project.pages.filter((p) => !p.section);
  const sections = [...new Set(project.pages.filter((p) => p.section).map((p) => p.section))];
  return el('nav', { class: 'oui-nav', 'aria-label': 'Pages' },
    loose.map(link),
    sections.map((s) => [el('div', { class: 'oui-nav-section' }, s), project.pages.filter((p) => p.section === s).map(link)]));
};

const renderTitlebar = (project, ctx) => el('header', { class: 'oui-titlebar', 'data-bid': ctx.edit ? '@app' : null },
  el('div', { class: 'oui-brand' },
    el('span', { class: 'oui-logo' }, (project.logo || project.name || 'A').slice(0, 2)),
    el('div', null, el('h2', null, project.name || 'My app'), project.subtitle && el('p', null, project.subtitle))),
  el('details', { class: 'oui-menu', 'data-look': true },
    el('summary', { class: 'oui-btn oui-btn-ghost oui-btn-icon', title: 'Appearance', 'aria-label': 'Appearance' }, raw(svgOf('sun'))),
    el('div', { class: 'oui-menu-panel' },
      el('label', { class: 'oui-setting' }, 'Dark', el('input', { type: 'checkbox', class: 'oui-switch', 'data-look-dark': true })),
      el('label', { class: 'oui-setting' }, 'Glass', el('input', { type: 'checkbox', class: 'oui-switch', 'data-look-glass': true })),
      el('div', null, el('span', { class: 'oui-label' }, 'Colour'), el('div', { class: 'oui-row', 'data-look-colours': true })))));

const showNav = (project) => (project.nav === 'never' ? false : project.nav === 'always' || project.pages.length > 1);

// The parts of <body>: the title bar, the page list and the pages. In the
// canvas only the page being edited is drawn.
const renderBody = (project, ctx, pageId) => {
  const nav = showNav(project);
  const pages = ctx.edit ? project.pages.filter((p) => p.id === pageId) : project.pages;
  const active = pageId || (project.pages[0] && project.pages[0].id);
  return [
    renderTitlebar(project, ctx),
    nav && el('aside', { class: 'oui-sidebar', 'data-bid': ctx.edit ? '@app' : null },
      renderNav(project, ctx, active),
      el('p', { class: 'oui-credits' }, CREDITS())),
    el('main', { class: 'oui-main' },
      pages.map((p, i) => renderPage(p, ctx, !ctx.edit && i > 0)),
      el('p', { class: 'oui-credits oui-main-credits' }, CREDITS())),
  ];
};

export const bodyClass = (project) => (showNav(project) ? 'oui-app' : 'oui-app oui-app-single');

const context = (project, edit) => ({ edit, slugs: slugs(project), ids: new Set() });

// The canvas: the body's markup for one page, on one line.
export const canvasMarkup = (project, pageId) => renderBody(project, context(project, true), pageId).filter(Boolean).map(flat).join('');

// One page's <section>, to paste into a page that already has One UI.
export const pageMarkup = (project, pageId) => {
  const ctx = context(project, false);
  const page = project.pages.find((p) => p.id === pageId) || project.pages[0];
  return `${pretty(renderPage(page, ctx, false))}\n`;
};

// A script inside the file must not end its own <script> early.
const inScript = (s) => s.replace(/<\/(script)/gi, '<\\/$1');

const favicon = (letter) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${letter}</text></svg>`,
)}`;

// The whole app as one file. inline: One UI's stylesheet and theme script
// written into it, so the file works on its own wherever it is opened;
// otherwise they are linked, to sit beside it as one-ui-plain.css and .js.
export const documentOf = (project, { inline = true } = {}) => {
  const ctx = context(project, false);
  const body = renderBody(project, ctx, null).filter(Boolean).map((n) => pretty(n, '')).join('\n\n');
  const accent = project.accent || 'blue';
  const runtime = runtimeJs.replace("const API_BASE = '';", `const API_BASE = ${JSON.stringify(project.api || '')};`);
  // The project itself, so the builder can open the file again.
  const saved = JSON.stringify(project).replace(/</g, '\\u003c');
  const letter = escAttr((project.logo || project.name || 'A').slice(0, 1));
  return [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '    <meta charset="UTF-8">',
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',
    `    <title>${escAttr(project.name || 'My app')}</title>`,
    `    <link rel="icon" href="${escAttr(favicon(letter))}">`,
    '    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, theme and design by Fulcrum.',
    '         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->',
    inline ? `    <style>\n${plainCss}\n    </style>` : '    <link rel="stylesheet" href="one-ui-plain.css">',
    inline
      ? `    <script data-default-accent="${escAttr(accent)}">\n${inScript(plainJs)}\n    </script>`
      : `    <script src="one-ui-plain.js" data-default-accent="${escAttr(accent)}"></script>`,
    '</head>',
    `<body class="${bodyClass(project)}">`,
    '',
    body,
    '',
    `<script>\n${inScript(runtime)}</script>`,
    '',
    '<!-- The page builder\'s own copy of this app: open the file in the builder to change it there. -->',
    `<script type="application/json" id="one-ui-builder">${saved}</script>`,
    '</body>',
    '</html>',
    '',
  ].join('\n');
};

// The project saved in a file documentOf wrote, or null.
export const projectIn = (html) => {
  const m = /<script type="application\/json" id="one-ui-builder">([\s\S]*?)<\/script>/.exec(html);
  if (!m) return null;
  try {
    const p = JSON.parse(m[1]);
    return p && Array.isArray(p.pages) && p.pages.length ? p : null;
  } catch (e) {
    return null;
  }
};

// For the canvas's frame: One UI's stylesheet, as in the file.
export const PLAIN_CSS = plainCss;
