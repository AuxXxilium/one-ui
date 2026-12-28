import { BLOCKS, make, uid } from './blocks';
import { menuEntry } from './templates';
import { migrate } from './migrate';
import { ICON_NAMES, svgOf } from './icons';

// What Import takes in, from a file or pasted as text:
//
//   - a file the builder wrote (Download, or Code's whole app), from any
//     version: its project is in <script id="one-ui-builder">
//   - the builder's project itself, as JSON (Code ▸ The project)
//   - One UI markup without a project in it (one page's markup from Code, a
//     file whose project was taken out, a plain One UI page written by
//     hand): rebuilt from its oui- classes as far as they go, the rest kept
//     as HTML of its own
//
// readImport(text) answers { project, notes, kind, frame }: kind says which
// of the three it was, frame whether it brought an app (title bar, page
// list) or only pages, notes what could not be taken over as it was. It
// throws an Error whose message says what is wrong with the input.
//
// Markup is parsed with DOMParser: nothing in it runs or loads.

const LIMIT = 20 * 1024 * 1024;

export class ImportError extends Error {}

// ---------------------------------------------------------------- helpers

const txt = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');
const kidsOf = (n) => (n ? Array.from(n.children) : []);
const has = (n, cls) => n && n.classList && n.classList.contains(cls);
const attr = (n, a) => (n && n.getAttribute(a)) || '';

// An icon's name from its drawing: the builder writes One UI's glyphs as
// they are, so the inside of the <svg> names it.
let glyphs = null;
const iconOf = (svg) => {
  if (!svg) return '';
  if (!glyphs) {
    glyphs = new Map();
    const box = document.createElement('div');
    for (const name of ICON_NAMES) {
      box.innerHTML = svgOf(name);
      if (box.firstChild) glyphs.set(box.firstChild.innerHTML.replace(/\s+/g, ' ').trim(), name);
    }
  }
  return glyphs.get(svg.innerHTML.replace(/\s+/g, ' ').trim()) || '';
};
const ownSvg = (n) => (n ? Array.from(n.children).find((k) => k.tagName.toLowerCase() === 'svg') : null);

const TONE_OF = (n, prefix) => ['success', 'warning', 'error', 'info'].find((t) => has(n, `${prefix}-${t}`)) || '';

const readOf = (n) => ({
  source: attr(n, 'data-source'), field: attr(n, 'data-field'), refresh: attr(n, 'data-refresh'),
});
const stateOf = (n) => {
  if (!n.hasAttribute('data-oui-state')) return {};
  if (n.hasAttribute('data-state-source')) {
    return {
      state: 'server', stateSource: attr(n, 'data-state-source'), stateField: attr(n, 'data-state-field'), stateRefresh: attr(n, 'data-state-refresh'),
    };
  }
  const s = attr(n, 'data-oui-state');
  return { state: { run: 'ok', pause: 'warn', start: 'busy' }[s] || s };
};

// What a button, link button or menu entry does, from its data- attributes.
const actionOf = (n, slugToId) => {
  if (n.tagName.toLowerCase() === 'a') return { action: 'link', href: attr(n, 'href'), newTab: attr(n, 'target') === '_blank' };
  if (n.hasAttribute('data-goto')) return { action: 'page', page: slugToId(attr(n, 'data-goto')) };
  if (n.hasAttribute('data-open-dialog')) return { action: 'dialog', dialog: attr(n, 'data-open-dialog') };
  if (n.hasAttribute('data-reload')) return { action: 'reload' };
  if (n.hasAttribute('data-action')) {
    return {
      action: 'api', url: attr(n, 'data-action'), method: attr(n, 'data-method') || 'POST', message: attr(n, 'data-success'), then: attr(n, 'data-then'),
    };
  }
  if (n.hasAttribute('data-toast')) return { action: 'toast', message: attr(n, 'data-toast') };
  return { action: 'none' };
};

// "value | Label" lines from <option>s or buttons, the value left out where
// it is the label.
const optionLines = (list) => list.map(([value, label]) => (value && value !== label ? `${value} | ${label}` : label)).join('\n');

// ---------------------------------------------------------------- blocks

// One element as a block, or null where it is no element of the builder's.
// `ctx` gathers what was kept as HTML and resolves page addresses.
const blockOf = (n, ctx) => {
  const tag = n.tagName.toLowerCase();
  const kids = (list) => list.flatMap((k) => blocksOf(k, ctx));
  const fill = (b, slot, list) => { b.slots[slot] = list; return b; };

  // The newer elements carry their name and their settings, and mark where
  // their blocks are: nothing to work out.
  const part = BLOCKS[attr(n, 'data-oui-part')];
  if (part) {
    let props = {};
    try { props = JSON.parse(attr(n, 'data-oui-props')) || {}; } catch (e) { /* its defaults */ }
    const b = make(attr(n, 'data-oui-part'), props);
    for (const slot of Object.keys(part.slots || {})) {
      const at = b.type === 'tab' ? n : Array.from(n.querySelectorAll('[data-oui-slot]')).find((s) => attr(s, 'data-oui-slot') === slot && s.parentElement.closest('[data-oui-part]') === n);
      b.slots[slot] = kids(kidsOf(at));
    }
    return b;
  }

  if (tag === 'header' && has(n, 'oui-header')) {
    const title = n.querySelector('.oui-header-title');
    return fill(make('header', {
      title: txt(title && title.querySelector('h1')),
      subtitle: txt(title && title.querySelector('p')),
      icon: iconOf(ownSvg(n.querySelector('.oui-icon-tile'))),
    }), 'actions', kids(kidsOf(n.querySelector('.oui-header-actions'))));
  }
  if (has(n, 'oui-card')) {
    const head = n.querySelector(':scope > .oui-card-header');
    const body = n.querySelector(':scope > .oui-card-body');
    const b = make('card', {
      title: txt(head && head.querySelector('h3')),
      subtitle: txt(head && head.querySelector(':scope > div > p')),
      glass: has(n, 'oui-glass'),
      ...stateOf(n),
    });
    b.slots.actions = kids(kidsOf(head && head.querySelector(':scope > .oui-row')));
    b.slots.body = kids(body ? kidsOf(body) : kidsOf(n).filter((k) => k !== head));
    return b;
  }
  if (has(n, 'oui-tabs-box')) {
    const buttons = kidsOf(n.querySelector(':scope > .oui-tabs'));
    const tabs = buttons.map((btn) => {
      const panel = n.ownerDocument.getElementById(attr(btn, 'aria-controls'));
      return fill(make('tab', {
        label: txt(btn.querySelector('span:not(.oui-tab-count)')) || txt(btn),
        icon: iconOf(ownSvg(btn)),
        count: txt(btn.querySelector('.oui-tab-count')),
      }), 'body', kids(kidsOf(panel)));
    });
    return fill(make('tabs'), 'body', tabs);
  }
  if (has(n, 'oui-grid')) {
    const style = attr(n, 'style');
    return fill(make('columns', { min: /10rem/.test(style) ? 'sm' : /20rem/.test(style) ? 'lg' : 'md' }), 'body', kids(kidsOf(n)));
  }
  if (has(n, 'oui-chips')) {
    return make('chips', { joined: true, items: kidsOf(n).map((k) => `${txt(k)} | ${TONE_OF(k, 'oui-badge') || 'none'}`).join('\n') });
  }
  if (has(n, 'oui-row')) {
    const style = attr(n, 'style');
    return fill(make('row', { justify: /space-between/.test(style) ? 'between' : /flex-end/.test(style) ? 'end' : 'start' }), 'body', kids(kidsOf(n)));
  }
  if (tag === 'hr') return make('divider');
  if (/^h[1-6]$/.test(tag)) return make('heading', { level: tag > 'h3' ? 'h3' : tag, text: txt(n), ...readOf(n) });
  if (tag === 'p' && !has(n, 'oui-hint')) {
    const lines = [];
    let line = '';
    n.childNodes.forEach((c) => {
      if (c.nodeName === 'BR') { lines.push(line); line = ''; } else line += c.textContent;
    });
    lines.push(line);
    return make('text', {
      text: lines.map((l) => l.replace(/\s+/g, ' ').trim()).join('\n'),
      tone: has(n, 'oui-muted') ? 'muted' : '',
      size: has(n, 'oui-small') ? 'small' : '',
      ...readOf(n),
    });
  }
  if (has(n, 'oui-notice')) return make('notice', { text: txt(n), tone: TONE_OF(n, 'oui-notice') || 'info' });
  if (has(n, 'oui-badge')) {
    return make('badge', { text: txt(n), tone: TONE_OF(n, 'oui-badge') || 'none', dot: !!n.querySelector('.oui-dot') });
  }
  if (tag === 'img') {
    const src = attr(n, 'src');
    const h = /height:\s*(\d+)px/.exec(attr(n, 'style'));
    return make('image', { src: src.startsWith('data:image/svg+xml') ? '' : src, alt: attr(n, 'alt'), height: h ? h[1] : '' });
  }
  if (tag === 'pre') return make('code', { text: n.textContent });
  if (has(n, 'oui-stat')) {
    return make('stat', {
      label: txt(n.querySelector('.oui-stat-label')), value: txt(n.querySelector('.oui-stat-value')), ...readOf(n), ...stateOf(n),
    });
  }
  if (has(n, 'oui-tile')) {
    return make('tile', {
      label: txt(n.querySelector('.oui-tile-label')), value: txt(n.querySelector('.oui-tile-value')), ...readOf(n), ...stateOf(n),
    });
  }
  if (has(n, 'oui-ring')) {
    const dial = txt(n.querySelector('.oui-ring-dial'));
    return make('ring', {
      label: txt(n.querySelector('.oui-ring-label')),
      sub: txt(n.querySelector('.oui-ring-sub')),
      value: /^-?\d/.test(dial) ? String(parseFloat(dial)) : '',
      tone: has(n, 'oui-ring-accent') ? 'accent' : '',
      ...readOf(n),
    });
  }
  if (n.hasAttribute('data-progress') || (n.querySelector(':scope > .oui-progress') && tag === 'div')) {
    const bar = n.querySelector('.oui-progress > span');
    const w = /width:\s*([\d.]+)%/.exec(attr(bar, 'style'));
    const label = n.querySelector('.oui-small:not([data-percent])');
    return make('progress', { label: txt(label), value: w ? w[1] : '0', ...readOf(n) });
  }
  if (has(n, 'oui-progress')) {
    const w = /width:\s*([\d.]+)%/.exec(attr(n.querySelector('span'), 'style'));
    return make('progress', { label: '', value: w ? w[1] : '0' });
  }
  const table = tag === 'table' ? n : (has(n, 'oui-table-wrap') && n.querySelector('table'));
  if (table) {
    const heads = Array.from(table.querySelectorAll('thead th'));
    const cols = heads.map((th) => {
      const kind = attr(th, 'data-kind');
      const key = attr(th, 'data-key');
      return [txt(th), key, kind].filter((x, i) => i === 0 || x).join(' | ');
    });
    const rows = Array.from(table.querySelectorAll('tbody tr')).map((tr) => Array.from(tr.cells).map(txt).join(' | '));
    return make('table', {
      columns: cols.join('\n'), rows: rows.join('\n'), empty: attr(table, 'data-empty') || 'Nothing here yet.', ...readOf(table),
    });
  }
  if (tag === 'form') {
    const submit = n.querySelector('button[type="submit"]');
    const stack = n.querySelector(':scope > .oui-stack');
    const fieldsFrom = stack ? kidsOf(stack) : kidsOf(n).filter((k) => !(submit && k.contains(submit)));
    return fill(make('form', {
      submit: txt(submit) || 'Save',
      icon: iconOf(ownSvg(submit)),
      message: attr(n, 'data-success'),
      url: attr(n, 'data-action'),
      method: attr(n, 'data-method') || 'POST',
      source: attr(n, 'data-source'),
    }), 'body', kids(fieldsFrom));
  }
  if (tag === 'label' && has(n, 'oui-setting')) {
    const box = n.querySelector('input');
    const words = n.querySelector(':scope > span');
    const hint = words && words.querySelector('.oui-hint');
    const label = words ? Array.from(words.childNodes).filter((c) => c !== hint).map((c) => c.textContent).join('').trim() : txt(n);
    return make('switch', { label, hint: txt(hint), name: attr(box, 'name'), checked: !!(box && box.hasAttribute('checked')) });
  }
  if (tag === 'label' && has(n, 'oui-check')) {
    const box = n.querySelector('input');
    return make('checkbox', { label: txt(n), name: attr(box, 'name'), checked: !!(box && box.hasAttribute('checked')) });
  }
  if (attr(n, 'role') === 'radiogroup') {
    const radios = Array.from(n.querySelectorAll('input[type="radio"]'));
    const picked = radios.find((r) => r.hasAttribute('checked'));
    return make('radios', {
      label: txt(n.querySelector('.oui-label')) || attr(n, 'aria-label'),
      name: attr(radios[0], 'name'),
      options: optionLines(radios.map((r) => [attr(r, 'value'), txt(r.closest('label'))])),
      value: picked ? attr(picked, 'value') : '',
    });
  }
  if (has(n, 'oui-segmented')) {
    const buttons = Array.from(n.querySelectorAll(':scope > button'));
    const picked = buttons.find((b) => attr(b, 'aria-selected') === 'true');
    return make('segmented', {
      options: optionLines(buttons.map((b) => [attr(b, 'value'), txt(b)])),
      value: picked ? attr(picked, 'value') || txt(picked) : '',
      name: attr(n, 'data-name'),
    });
  }
  if ((tag === 'button' || tag === 'a') && has(n, 'oui-btn')) {
    const variant = ['primary', 'outline', 'ghost', 'success', 'warning', 'danger'].find((v) => has(n, `oui-btn-${v}`)) || '';
    const icon = iconOf(ownSvg(n));
    const only = has(n, 'oui-btn-icon');
    return make('button', {
      label: (only ? attr(n, 'aria-label') || attr(n, 'title') : txt(n)) || 'Button',
      icon,
      variant,
      iconOnly: only && !!icon,
      confirm: attr(n, 'data-confirm'),
      ...actionOf(n, ctx.slugToId),
    });
  }
  // A field: its label and the input, select or text box after it.
  if (tag === 'div' && !n.className) {
    const label = n.querySelector(':scope > label');
    const hint = txt(n.querySelector(':scope > .oui-hint'));
    const base = { label: txt(label), hint };
    const slider = n.querySelector('input.oui-slider');
    if (slider) {
      return make('slider', {
        ...base, name: attr(slider, 'name'), min: attr(slider, 'min') || '0', max: attr(slider, 'max') || '100', step: attr(slider, 'step'), value: attr(slider, 'value'), unit: attr(slider, 'data-unit').trim(),
      });
    }
    const steps = n.querySelector(':scope > select.oui-steps');
    if (steps) {
      const opts = Array.from(steps.options);
      const picked = opts.find((o) => o.hasAttribute('selected')) || opts[0];
      return make('steps', {
        ...base,
        name: attr(steps, 'name'),
        options: optionLines(opts.map((o) => [attr(o, 'value'), txt(o)])),
        value: picked ? attr(picked, 'value') || txt(picked) : '',
        names: attr(steps, 'data-names'),
      });
    }
    const select = n.querySelector(':scope > select');
    if (select) {
      const opts = Array.from(select.options);
      const picked = opts.find((o) => o.hasAttribute('selected')) || opts[0];
      return make('select', {
        ...base, name: attr(select, 'name'), options: optionLines(opts.map((o) => [attr(o, 'value'), txt(o)])), value: picked ? attr(picked, 'value') || txt(picked) : '',
      });
    }
    const area = n.querySelector(':scope > textarea');
    if (area) {
      return make('textarea', {
        ...base, name: attr(area, 'name'), placeholder: attr(area, 'placeholder'), value: area.textContent, rows: ['2', '3', '5', '8'].includes(attr(area, 'rows')) ? attr(area, 'rows') : '3',
      });
    }
    const input = n.querySelector(':scope > input');
    if (input && label) {
      return make('input', {
        ...base, name: attr(input, 'name'), type: attr(input, 'type') || 'text', placeholder: attr(input, 'placeholder'), value: attr(input, 'value'), required: input.hasAttribute('required'),
      });
    }
  }
  return null;
};

// Elements that are the app's own, not a part of a page.
const SKIP = (n) => {
  const tag = n.tagName.toLowerCase();
  return ['script', 'style', 'link', 'meta', 'template', 'noscript', 'title', 'base'].includes(tag)
    || has(n, 'oui-credits') || has(n, 'oui-toasts') || n.hasAttribute('data-page-error') || n.hasAttribute('data-form-error');
};

// An element and what is in it as blocks: itself when it maps to one; a
// plain box without a meaning of its own, its children; anything else kept
// as HTML of its own.
function blocksOf(n, ctx) {
  if (SKIP(n)) return [];
  const b = blockOf(n, ctx);
  if (b) return [b];
  const tag = n.tagName.toLowerCase();
  if (['div', 'section', 'main', 'article'].includes(tag) && !n.id && kidsOf(n).length
    && Array.from(n.attributes).every((a) => a.name === 'class' && /^(oui-stack|oui-page)?$/.test(a.value.trim()))) {
    return kidsOf(n).flatMap((k) => blocksOf(k, ctx));
  }
  const name = `${tag}${n.classList.length ? `.${Array.from(n.classList).join('.')}` : ''}`;
  ctx.kept.set(name, (ctx.kept.get(name) || 0) + 1);
  return [make('html', { html: n.outerHTML })];
}

// ---------------------------------------------------------------- markup

const fromMarkup = (doc) => {
  const body = doc.body;
  const pageEls = Array.from(doc.querySelectorAll('[data-page]'));
  const titlebar = doc.querySelector('.oui-titlebar');
  const navLinks = Array.from(doc.querySelectorAll('.oui-nav a[href^="#"]'));
  const known = doc.querySelector('[class*="oui-"], [data-page], [data-oui-state]');
  if (!known) return null;

  // Each page's id first, so buttons that open a page can name it.
  const pages = (pageEls.length ? pageEls : [doc.querySelector('.oui-main') || body]).map((el, i) => {
    const slug = attr(el, 'data-page');
    const link = slug && navLinks.find((a) => attr(a, 'href') === `#${slug}`);
    let section = '';
    if (link) {
      for (let k = link.previousElementSibling; k; k = k.previousElementSibling) {
        if (has(k, 'oui-nav-section')) { section = txt(k); break; }
      }
    }
    return {
      el,
      slug,
      page: {
        id: `p${uid().slice(1)}`,
        title: txt(link && link.querySelector('span')) || txt(el.querySelector('h1')) || (slug ? slug.replace(/-/g, ' ') : `Page ${i + 1}`),
        icon: iconOf(ownSvg(link)) || 'file',
        section,
        blocks: [],
      },
    };
  });
  const ctx = {
    kept: new Map(),
    slugToId: (slug) => (pages.find((p) => p.slug === slug) || { page: {} }).page.id || '',
  };
  for (const p of pages) {
    const from = p.el === body ? kidsOf(body).filter((k) => !has(k, 'oui-titlebar') && !has(k, 'oui-sidebar')) : kidsOf(p.el);
    p.page.blocks = from.flatMap((k) => blocksOf(k, ctx));
  }

  const project = { v: 2, pages: pages.map((p) => p.page) };
  const notes = [];
  if (titlebar) {
    project.name = txt(titlebar.querySelector('.oui-brand h2')) || 'My app';
    project.subtitle = txt(titlebar.querySelector('.oui-brand p'));
    project.logo = txt(titlebar.querySelector('.oui-logo')).slice(0, 2);
    const user = titlebar.querySelector('.oui-user');
    project.top = user ? 'user' : titlebar.querySelector('[data-look]') ? 'look' : 'none';
    if (user) {
      const items = Array.from(user.querySelectorAll('[data-user-main] .oui-menu-item, .oui-menu-panel > .oui-menu-item')).filter((m) => !m.hasAttribute('data-user-look'));
      project.user = {
        name: txt(user.querySelector('.oui-user-name')) || 'Account',
        tag: txt(user.querySelector('.oui-tag')),
        subtitle: txt(user.querySelector('[data-field="subtitle"]')),
        source: attr(user, 'data-source'),
        badge: txt(user.querySelector('[data-badge]')),
        look: !!user.querySelector('[data-user-look]'),
        items: items.map((m) => menuEntry({
          label: txt(m.querySelector('span')) || txt(m),
          icon: iconOf(ownSvg(m)),
          danger: has(m, 'oui-menu-item-danger'),
          confirm: attr(m, 'data-confirm'),
          count: txt(m.querySelector('.oui-count')).replace('+', ''),
          countField: attr(m.querySelector('.oui-count'), 'data-count-field'),
          ...actionOf(m, ctx.slugToId),
        })),
      };
    }
  }
  const nav = doc.querySelector('.oui-nav');
  const bodyMark = (String(body.getAttribute('class') || '').match(/\boui-mark-(tile|raised|bar|corner)\b/) || [])[1];
  project.mark = bodyMark || (nav && has(nav, 'oui-nav-corner') ? 'corner' : nav && has(nav, 'oui-nav-raised') ? 'raised' : nav && has(nav, 'oui-nav-tile') ? 'tile' : 'bar');
  project.nav = has(body, 'oui-app-single') && pages.length > 1 ? 'never' : 'auto';
  const theme = doc.querySelector('script[data-accent], script[data-default-accent]');
  if (theme) {
    project.accent = attr(theme, 'data-accent') || attr(theme, 'data-default-accent');
    project.colours = theme.hasAttribute('data-default-accent');
  }
  const lang = attr(doc.documentElement, 'lang');
  if (['en', 'de', 'fr', 'es', 'ru'].includes(lang)) project.lang = lang;
  const runtime = Array.from(doc.querySelectorAll('script:not([src])')).map((s) => /const API_BASE = ("(?:[^"\\]|\\.)*"|'[^']*');/.exec(s.textContent)).find(Boolean);
  if (runtime) {
    try { project.api = runtime[1].startsWith('"') ? JSON.parse(runtime[1]) : runtime[1].slice(1, -1); } catch (e) { /* left empty */ }
  }

  const total = project.pages.reduce((n, pg) => n + pg.blocks.length, 0);
  if (!total && !titlebar) return null;
  if (ctx.kept.size) {
    const list = Array.from(ctx.kept).map(([name, n]) => (n > 1 ? `${name} (${n}×)` : name)).join(', ');
    notes.push(`Not every part is a One UI element the builder knows, so these are kept as boxes of your own HTML, to change as code: ${list}.`);
  }
  return { project, notes, frame: !!titlebar };
};

// ---------------------------------------------------------------- input

const fromJson = (text) => {
  let j;
  try {
    j = JSON.parse(text);
  } catch (e) {
    throw new ImportError(`This looks like JSON, but it can’t be read: ${e.message}.`);
  }
  // The project itself, or something that holds it.
  const p = j && (Array.isArray(j.pages) ? j : (j.project || j['one-ui-builder']));
  if (!p || !Array.isArray(p.pages)) {
    throw new ImportError('This JSON is not a page builder project: a project has its pages in a list called "pages". Use Code ▸ The project (JSON), or the whole file from Download.');
  }
  return p;
};

export const readImport = (input) => {
  const text = String(input || '').replace(/^﻿/, '');
  if (!text.trim()) throw new ImportError('There is nothing to import: pick a file, or paste its text into the box.');
  if (text.length > LIMIT) throw new ImportError('This is too large to be a page (more than 20 MB).');
  if (/\u0000/.test(text)) throw new ImportError('This is not a text file: the page builder imports HTML files and JSON.');
  const t = text.trim();

  if (t[0] === '{' || t[0] === '[') {
    const m = migrate2(fromJson(t));
    return { ...m, kind: 'json', frame: true };
  }
  if (!t.includes('<')) {
    throw new ImportError('This is neither a file from the page builder, nor its project (JSON), nor One UI markup: nothing in it could be read.');
  }

  const doc = new DOMParser().parseFromString(text, 'text/html');
  const saved = doc.querySelector('script#one-ui-builder');
  const notes = [];
  if (saved) {
    try {
      const m = migrate2(JSON.parse(saved.textContent));
      return { ...m, kind: 'file', frame: true };
    } catch (e) {
      notes.push(`The project saved in the file could not be read (${e.message}), so the pages were rebuilt from the markup.`);
    }
  }
  const made = fromMarkup(doc);
  if (!made) {
    throw new ImportError('There is no One UI in this HTML: the builder rebuilds pages from One UI’s elements (classes that start with oui-). A file from Download, or its project (JSON), always works.');
  }
  const m = migrate2(made.project);
  return {
    project: m.project, notes: [...notes, ...made.notes, ...m.notes.filter((n) => !/^Brought up to date/.test(n))], from: m.from, kind: 'markup', frame: made.frame,
  };
};

// migrate() with its complaint as an ImportError.
function migrate2(p) {
  try {
    return migrate(p);
  } catch (e) {
    throw new ImportError(`This is not a page builder project. ${e.message}`);
  }
}

// How many elements of the HTML kind a project has: they go into the file
// as written, so an import that brings some says so.
export const ownHtml = (project) => {
  const count = (blocks) => (blocks || []).reduce((n, b) => n + (b.type === 'html' ? 1 : 0)
    + Object.values(b.slots || {}).reduce((m, s) => m + count(s), 0), 0);
  return project.pages.reduce((n, pg) => n + count(pg.blocks), 0);
};
