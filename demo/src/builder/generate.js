import { el, raw, flat, pretty, escAttr } from './html';
import { BLOCKS, safeHref } from './blocks';
import { withDefaults } from './templates';
import { svgOf } from './icons';
import plainCss from '../../../plain/one-ui-plain.css?raw';
import plainJs from '../../../plain/one-ui-plain.js?raw';
import runtimeJs from './runtime.js?raw';
import columnsCss from '../../../src/columns.css?raw';
import columnsMadeCss from './columns-made.css?raw';
import partsCss from './parts-made.css?raw';
import partsJs from './parts-runtime.js?raw';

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
  'One UI by ', el('a', { href: 'https://github.com/AuxXxilium' }, 'AuxXxilium'), el('br'),
  'Designed by ', el('a', { href: 'https://github.com/FulcrumCode' }, 'Fulcrum'),
];

// One block and everything in it. `edit` adds data-bid and data-type to the
// block's element and data-slot to each slot's element, for the canvas.
const renderBlock = (block, ctx, index = 0, parent = null) => {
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
      return el(tag, { ...a, ...s, class: join(a && a.class, s.class) }, kids.map((k, i) => renderBlock(k, ctx, i, block.type)));
    },
    container: (name, tag, a) => {
      const s = slotAttrs(name);
      return el(tag, c.attrs({ ...a, ...s, class: join(a && a.class, s.class) }), slotOf(name).map((k, i) => renderBlock(k, ctx, i, block.type)));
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
    pageNamed: (title) => (title && ctx.titles[title.toLowerCase()]) || undefined,
    t: ctx.t,
    parent,
    id: block.id,
    index,
    blocks: slotOf,
    edit: !!ctx.edit,
  };
  // What a type starts as under what the block says: a block from an older
  // file has no value yet for a setting added since.
  return def.render({ ...def.props, ...block.props }, c);
};

const renderPage = (page, ctx, hidden) => el('section', {
  'data-page': ctx.slugs[page.id],
  class: 'oui-stack',
  hidden,
  'data-slot': ctx.edit ? '@root' : null,
  'data-empty': ctx.edit ? 'Drag elements here from the left' : null,
}, page.blocks.map((b, i) => renderBlock(b, ctx, i)));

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
  const mark = NAV_MARK[markOf(project)];
  return el('nav', { class: `oui-nav${mark}`, 'aria-label': ctx.t('Pages') },
    loose.map(link),
    sections.map((s) => [el('div', { class: 'oui-nav-section' }, s), project.pages.filter((p) => p.section === s).map(link)]));
};

// The words the app's frame says itself (the appearance choices, the user
// menu's button, a question's buttons), in the app's language, as
// AccountMenu and AppearancePanel take them from an app's translator.
// Everything else on the pages is in the words written there.
export const LANGS = [['en', 'English'], ['de', 'Deutsch'], ['fr', 'Français'], ['es', 'Español'], ['ru', 'Русский']];
const WORDS = {
  de: { Appearance: 'Darstellung', Mode: 'Modus', Light: 'Hell', Dark: 'Dunkel', Surface: 'Oberfläche', Solid: 'Deckend', Glass: 'Glas', Colour: 'Farbe', Account: 'Konto', Pages: 'Seiten', OK: 'OK', Cancel: 'Abbrechen',
    Close: 'Schließen', Back: 'Zurück', Next: 'Weiter', Steps: 'Schritte', Change: 'Ändern', Copy: 'Kopieren', Copied: 'Kopiert', 'Press Ctrl+C': 'Drück Strg+C', Show: 'Anzeigen', Hide: 'Verbergen', Name: 'Name', Size: 'Größe', Changed: 'Geändert', 'Your data': 'Deine Daten', Protection: 'Schutz', 'very fast': 'sehr schnell', fast: 'schnell', normal: 'normal', slower: 'langsamer', slow: 'langsam' },
  fr: { Appearance: 'Apparence', Mode: 'Mode', Light: 'Clair', Dark: 'Sombre', Surface: 'Surface', Solid: 'Opaque', Glass: 'Verre', Colour: 'Couleur', Account: 'Compte', Pages: 'Pages', OK: 'OK', Cancel: 'Annuler',
    Close: 'Fermer', Back: 'Retour', Next: 'Suivant', Steps: 'Étapes', Change: 'Modifier', Copy: 'Copier', Copied: 'Copié', 'Press Ctrl+C': 'Appuie sur Ctrl+C', Show: 'Afficher', Hide: 'Masquer', Name: 'Nom', Size: 'Taille', Changed: 'Modifié', 'Your data': 'Tes données', Protection: 'Protection', 'very fast': 'très rapide', fast: 'rapide', normal: 'normal', slower: 'plus lent', slow: 'lent' },
  es: { Appearance: 'Apariencia', Mode: 'Modo', Light: 'Claro', Dark: 'Oscuro', Surface: 'Superficie', Solid: 'Sólido', Glass: 'Cristal', Colour: 'Color', Account: 'Cuenta', Pages: 'Páginas', OK: 'Aceptar', Cancel: 'Cancelar',
    Close: 'Cerrar', Back: 'Atrás', Next: 'Siguiente', Steps: 'Pasos', Change: 'Cambiar', Copy: 'Copiar', Copied: 'Copiado', 'Press Ctrl+C': 'Pulsa Ctrl+C', Show: 'Mostrar', Hide: 'Ocultar', Name: 'Nombre', Size: 'Tamaño', Changed: 'Modificado', 'Your data': 'Tus datos', Protection: 'Protección', 'very fast': 'muy rápido', fast: 'rápido', normal: 'normal', slower: 'más lento', slow: 'lento' },
  ru: { Appearance: 'Оформление', Mode: 'Режим', Light: 'Светлая', Dark: 'Тёмная', Surface: 'Поверхность', Solid: 'Сплошная', Glass: 'Стекло', Colour: 'Цвет', Account: 'Учётная запись', Pages: 'Страницы', OK: 'ОК', Cancel: 'Отмена',
    Close: 'Закрыть', Back: 'Назад', Next: 'Далее', Steps: 'Шаги', Change: 'Изменить', Copy: 'Копировать', Copied: 'Скопировано', 'Press Ctrl+C': 'Нажми Ctrl+C', Show: 'Показать', Hide: 'Скрыть', Name: 'Имя', Size: 'Размер', Changed: 'Изменён', 'Your data': 'Твои данные', Protection: 'Защита', 'very fast': 'очень быстро', fast: 'быстро', normal: 'обычно', slower: 'медленнее', slow: 'медленно' },
};
const sayer = (lang) => (w) => (WORDS[lang] && WORDS[lang][w]) || w;

// Light or dark, solid or glass, and the colour when visitors may pick one:
// as two-button rows, as One UI's AppearancePanel draws them.
const mode = (attr, value, icon, label) => el('button', { type: 'button', class: 'oui-mode', [attr]: value, 'aria-pressed': 'false' }, raw(svgOf(icon)), label);
const lookChoices = (project, t) => el('div', { class: 'oui-look' },
  el('span', { class: 'oui-label' }, t('Mode')),
  el('div', { class: 'oui-modes' }, mode('data-set-dark', 'false', 'sun', t('Light')), mode('data-set-dark', 'true', 'moon', t('Dark'))),
  el('span', { class: 'oui-label' }, t('Surface')),
  el('div', { class: 'oui-modes' }, mode('data-set-glass', 'false', 'stop', t('Solid')), mode('data-set-glass', 'true', 'layers', t('Glass'))),
  project.colours ? [el('span', { class: 'oui-label' }, t('Colour')), el('div', { class: 'oui-row', 'data-look-colours': true })] : null);

// The appearance button: a sun that opens the choices.
const renderLook = (project, ctx) => el('details', { class: 'oui-menu', 'data-look': true },
  el('summary', { class: 'oui-btn oui-btn-ghost oui-btn-icon', title: ctx.t('Appearance'), 'aria-label': ctx.t('Appearance') }, raw(svgOf('sun'))),
  el('div', { class: 'oui-menu-panel' }, lookChoices(project, ctx.t)));

// A number waiting for someone, as a red pill; 0 or none is hidden, so the
// server can fill it in later. More than 99 is 99+.
const countText = (n) => (Number(n) > 99 ? '99+' : String(Number(n) || ''));
const renderCount = (n, attrs) => el('span', { class: 'oui-count', ...attrs, hidden: !(Number(n) > 0) }, countText(n));

const initialsOf = (name) => {
  const p = String(name || '?').trim().split(/\s+/);
  return ((p.length > 1 ? p[0][0] + p[p.length - 1][0] : p[0].slice(0, 2)) || '?').toUpperCase();
};

// One entry of the user menu: what it does is written on it as on a button.
const renderEntry = (it, ctx, fromServer) => {
  const cls = it.danger ? 'oui-menu-item oui-menu-item-danger' : 'oui-menu-item';
  const counted = it.count || (fromServer && it.countField);
  const kids = [
    it.icon && raw(svgOf(it.icon)), el('span', null, it.label || 'Entry'),
    counted && renderCount(it.count, { 'data-count-field': (fromServer && it.countField) || null }),
  ];
  if (it.action === 'link') return el('a', { class: cls, role: 'menuitem', href: safeHref(it.href) }, kids);
  const does = {
    page: { 'data-goto': ctx.slugs[it.page] || null },
    toast: { 'data-toast': it.message || 'Done.' },
    api: it.url ? {
      'data-action': it.url, 'data-method': it.method || 'POST', 'data-success': it.message || null, 'data-then': it.then ? safeHref(it.then) : null,
    } : {},
  }[it.action] || {};
  return el('button', { type: 'button', class: cls, role: 'menuitem', ...does, 'data-confirm': it.confirm || null }, kids);
};

// The user menu, as Firevisor and Space Nova have it: the initials and the
// name; opened, who is signed in, Appearance (one step in), the app's
// entries and, in red at the foot, Sign out. data-source names the address
// that says who is signed in ({ name, tag, subtitle }).
const renderUser = (project, ctx) => {
  const u = project.user;
  const items = u.items || [];
  const plain = items.filter((it) => !it.danger);
  const danger = items.filter((it) => it.danger);
  const letters = initialsOf(u.name);
  const rule = () => el('hr', { class: 'oui-menu-rule' });
  const t = ctx.t;
  // The badge on the disc: a number, or from the server's "badge".
  const badge = u.badge || u.source ? renderCount(u.badge, { 'data-badge': true }) : null;
  return el('details', { class: 'oui-menu oui-user', 'data-user': true, 'data-source': u.source || null, 'data-bid': ctx.edit ? '@user' : null },
    el('summary', { 'aria-label': t('Account'), title: t('Account') },
      el('span', { class: 'oui-avatar' }, el('span', { 'data-initials': true }, letters), badge),
      el('span', { class: 'oui-user-name', 'data-field': 'name' }, u.name || 'Account'),
      raw(svgOf('chevronDown'))),
    el('div', { class: 'oui-menu-panel', role: 'menu' },
      el('div', { class: 'oui-user-card' },
        el('span', { class: 'oui-avatar oui-avatar-lg', 'data-initials': true }, letters),
        el('div', null,
          el('b', { 'data-field': 'name' }, u.name || 'Account'),
          el('small', null,
            el('span', { class: 'oui-tag', 'data-field': 'tag', hidden: !u.tag }, u.tag || ''),
            el('span', { 'data-field': 'subtitle', hidden: !u.subtitle }, u.subtitle || '')))),
      el('div', { 'data-user-main': true },
        u.look ? el('button', { type: 'button', class: 'oui-menu-item', 'data-user-look': true }, raw(svgOf('sun')), el('span', null, t('Appearance')), raw(svgOf('chevronRight'))) : null,
        u.look && plain.length ? rule() : null,
        plain.map((it) => renderEntry(it, ctx, !!u.source)),
        danger.length && (u.look || plain.length) ? rule() : null,
        danger.map((it) => renderEntry(it, ctx, !!u.source))),
      u.look ? el('div', { 'data-user-lookview': true, hidden: true },
        el('button', { type: 'button', class: 'oui-menu-item oui-menu-back', 'data-user-back': true }, raw(svgOf('chevronLeft')), el('span', null, t('Appearance'))),
        lookChoices(project, t)) : null));
};

const renderTitlebar = (project, ctx) => el('header', { class: 'oui-titlebar', 'data-bid': ctx.edit ? '@app' : null },
  el('div', { class: 'oui-brand' },
    el('span', { class: 'oui-logo' }, (project.logo || project.name || 'A').slice(0, 2)),
    el('div', null, el('h2', null, project.name || 'My app'), project.subtitle && el('p', null, project.subtitle))),
  project.top === 'user' ? renderUser(project, ctx) : project.top === 'look' ? renderLook(project, ctx) : null);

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

// The selection mark, for the page list and the columns' rows alike: the
// filled tile (default), raised with a bar, a card-coloured row with a bar,
// or a corner. Projects from before the choice keep the value they saved.
export const MARKS = ['tile', 'raised', 'bar', 'corner'];
const markOf = (project) => (MARKS.includes(project.mark) ? project.mark : 'bar');
const NAV_MARK = { tile: ' oui-nav-tile', raised: ' oui-nav-raised', bar: '', corner: ' oui-nav-corner' };
export const bodyClass = (project) => `${showNav(project) ? 'oui-app' : 'oui-app oui-app-single'} oui-mark-${markOf(project)}`;

const context = (project, edit) => ({
  edit,
  slugs: slugs(project),
  titles: Object.fromEntries(Object.entries(slugs(project)).map(([id, slug]) => [String(project.pages.find((p) => p.id === id).title || '').toLowerCase(), slug])),
  ids: new Set(),
  t: sayer(project.lang),
});

// The canvas: the body's markup for one page, on one line.
export const canvasMarkup = (project, pageId) => renderBody(withDefaults(project), context(project, true), pageId).filter(Boolean).map(flat).join('');

// One page's <section>, to paste into a page that already has One UI.
export const pageMarkup = (project, pageId) => {
  const ctx = context(project, false);
  const page = project.pages.find((p) => p.id === pageId) || project.pages[0];
  return `${pretty(renderPage(page, ctx, false))}\n`;
};

// The columns layout's stylesheet (one-ui/columns.css) with the builder's own
// additions, for a file that has a column block in it. Without the rules the
// plain stylesheet has of its own: its dots and its rings (the dial), which
// columns.css draws differently.
export const COLUMNS_CSS = `${columnsCss
  .replace(/^@import [^\n]*\n/m, '') // the menu's looks: a page of the builder has its own marks
  .replace(/^\.oui-dot \{[^\n]*\n/m, '')
  .replace(/^\.dark \.oui-dot \{[^\n]*\n/m, '')
  .replace(/^\.oui-ring \{[^\n]*\n/m, '')
  .trim()}\n\n${columnsMadeCss.trim()}`;
const COLUMN_TYPES = new Set(['colshell', 'colpane', 'colgroup', 'machines', 'icontile', 'detail', 'statuscard']);
const hasColumns = (blocks) => blocks.some((b) => COLUMN_TYPES.has(b.type) || Object.values(b.slots || {}).some(hasColumns));
export const usesColumns = (project) => project.pages.some((p) => hasColumns(p.blocks || []));

// The newer elements (parts.jsx): their stylesheet, made from the library's
// own components (demo/build.mjs), and their script, for a file that has one.
const PARTS_CSS = partsCss.trim();
const hasPart = (blocks) => blocks.some((b) => (BLOCKS[b.type] || {}).part || Object.values(b.slots || {}).some(hasPart));
export const usesParts = (project) => project.pages.some((p) => hasPart(p.blocks || []));
// A module here, part of the page's own script there.
const PARTS_JS = `(() => {\n${partsJs.replace(/^export /gm, '').trim()}\n\nwatchParts(document);\n})();\n`;

// A script inside the file must not end its own <script> early.
const inScript = (s) => s.replace(/<\/(script)/gi, '<\\/$1');

const favicon = (letter) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='#2563eb'/><text x='16' y='23' font-family='sans-serif' font-size='20' font-weight='700' fill='white' text-anchor='middle'>${letter}</text></svg>`,
)}`;

// The whole app as one file. inline: One UI's stylesheet and theme script
// written into it, so the file works on its own wherever it is opened;
// otherwise they are linked, to sit beside it as one-ui-plain.css and .js.
export const documentOf = (made, { inline = true } = {}) => {
  const project = withDefaults(made);
  const ctx = context(project, false);
  const body = renderBody(project, ctx, null).filter(Boolean).map((n) => pretty(n, '')).join('\n\n');
  const accent = project.accent || 'blue';
  // The app's colour; only for a first visit when visitors may pick another.
  const colourAttr = project.colours ? 'data-default-accent' : 'data-accent';
  const t = sayer(project.lang);
  const runtime = runtimeJs
    .replace("const API_BASE = '';", `const API_BASE = ${JSON.stringify(project.api || '')};`)
    .replace("const WORDS = { ok: 'OK', cancel: 'Cancel' };", `const WORDS = ${JSON.stringify({ ok: t('OK'), cancel: t('Cancel') })};`);
  // The project itself, so the builder can open the file again.
  const saved = JSON.stringify(project).replace(/</g, '\\u003c');
  const letter = escAttr((project.logo || project.name || 'A').slice(0, 1));
  return [
    '<!DOCTYPE html>',
    `<html lang="${escAttr(project.lang || 'en')}">`,
    '<head>',
    '    <meta charset="UTF-8">',
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',
    `    <title>${escAttr(project.name || 'My app')}</title>`,
    `    <link rel="icon" href="${escAttr(favicon(letter))}">`,
    '    <!-- One UI, plain: https://github.com/AuxXxilium/one-ui - by AuxXxilium, designed by Fulcrum.',
    '         Both are credited at the foot of the page list, as One UI asks wherever it is used. -->',
    inline ? `    <style>\n${plainCss}\n    </style>` : '    <link rel="stylesheet" href="one-ui-plain.css">',
    inline
      ? `    <script ${colourAttr}="${escAttr(accent)}">\n${inScript(plainJs)}\n    </script>`
      : `    <script src="one-ui-plain.js" ${colourAttr}="${escAttr(accent)}"></script>`,
    usesColumns(project) ? `    <style>\n/* One UI columns: one-ui/columns.css with the page builder's additions. */\n${COLUMNS_CSS}\n    </style>` : null,
    usesParts(project) ? `    <style>\n/* One UI's cards, pictures and figures: made from its own components. */\n${PARTS_CSS}\n    </style>` : null,
    '</head>',
    `<body class="${bodyClass(project)}">`,
    '',
    body,
    '',
    `<script>\n${inScript(runtime)}</script>`,
    usesParts(project) ? `<script>\n${inScript(PARTS_JS)}</script>` : null,
    '',
    '<!-- The page builder\'s own copy of this app: open the file in the builder to change it there. -->',
    `<script type="application/json" id="one-ui-builder">${saved}</script>`,
    '</body>',
    '</html>',
    '',
  ].filter((l) => l != null).join('\n');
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
export const PLAIN_CSS = `${plainCss}\n${COLUMNS_CSS}\n${PARTS_CSS}`;
