import { el, raw } from './html';

// The elements the page builder offers, each with what it starts as, the
// fields the inspector shows for it and the plain One UI markup it is drawn
// as. The canvas and the file people download draw from the same render(),
// so what is on the canvas is what is in the file.
//
// A block is { id, type, props, slots? }. A container has named slots, each a
// list of blocks: a card's body, a header's buttons. render(props, c) gets:
//
//   c.attrs(attrs)            the block's own element's attributes (the
//                             canvas adds what it needs to find the block)
//   c.slot(name, tag, attrs)  a slot's element with its blocks inside; null
//                             for an optional slot with nothing in it
//   c.container(name, tag, attrs)  the block's element is the slot itself
//   c.icon(name)              an icon's SVG
//   c.fieldId(name)           an id for a field, unique in the file
//   c.pageSlug(id)            the address of another page: #slug
//   c.id, c.index             the block's id; its place in its slot
//   c.blocks(name)            the blocks in a slot, for a container that
//                             draws something of each (the tabs' row)
//   c.edit                    drawn for the canvas, not the file
//
// Fields: { key, label, type, options?, hint?, placeholder?, show?(props),
// group? }. group 'backend' gathers a field under "Backend".
//
// A block with onlyIn goes only in a slot of that type (a tab in page tabs);
// pageOnly, only on the page itself (a page header).

const text = (key, label, extra) => ({ key, label, type: 'text', ...extra });
const area = (key, label, extra) => ({ key, label, type: 'textarea', ...extra });
const choose = (key, label, options, extra) => ({ key, label, type: 'select', options, ...extra });
const toggle = (key, label, extra) => ({ key, label, type: 'toggle', ...extra });
const icon = (key = 'icon', label = 'Icon', extra) => ({ key, label, type: 'icon', ...extra });

export const lines = (s) => String(s || '').split('\n').map((l) => l.trim()).filter(Boolean);

// "value | Label" or just "Label" (the value is the label then).
export const options = (s) => lines(s).map((l) => {
  const [value, label] = l.split('|').map((x) => x.trim());
  return { value, label: label || value };
});

// A table's columns: "Header | key | kind", key and kind optional.
export const KINDS = ['text', 'bold', 'mono', 'number', 'badge'];
export const columns = (s) => lines(s).map((l) => {
  const [header, key, kind] = l.split('|').map((x) => x.trim());
  return {
    header,
    key: key || header.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
    kind: KINDS.includes(kind) ? kind : 'text',
  };
});

// The colour of a status word in a table's badge column. The same list is in
// the script of the file (runtime.js), which colours what the server sends.
const TONE_WORDS = {
  success: ['active', 'approved', 'complete', 'completed', 'delivered', 'done', 'enabled', 'ok', 'online', 'paid', 'ready', 'running', 'success', 'yes'],
  warning: ['away', 'busy', 'draft', 'due', 'open', 'pending', 'processing', 'waiting', 'warning'],
  error: ['blocked', 'cancelled', 'canceled', 'declined', 'disabled', 'error', 'failed', 'no', 'offline', 'overdue', 'refunded', 'stopped'],
  info: ['info', 'new', 'shipped', 'updated'],
};
export const toneOf = (word) => {
  const w = String(word).trim().toLowerCase();
  return Object.keys(TONE_WORDS).find((t) => TONE_WORDS[t].includes(w)) || '';
};
const badgeClass = (tone) => (tone && tone !== 'none' ? `oui-badge oui-badge-${tone}` : 'oui-badge');

// What a block reads from the server, for figures, text and tables.
const readFields = (fieldHint, fieldPlaceholder, sourcePlaceholder = '/api/stats') => [
  text('source', 'Read from', {
    group: 'backend',
    placeholder: sourcePlaceholder,
    hint: 'An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above.',
  }),
  text('field', 'Field of the answer', { group: 'backend', placeholder: fieldPlaceholder, hint: fieldHint, show: (p) => p.source }),
  choose('refresh', 'Read it again', [
    ['', 'No, once per visit'], ['5', 'Every 5 seconds'], ['30', 'Every 30 seconds'], ['60', 'Every minute'], ['300', 'Every 5 minutes'],
  ], { group: 'backend', show: (p) => p.source }),
];
const readAttrs = (p) => ({
  'data-source': p.source || null,
  'data-field': (p.source && p.field) || null,
  'data-refresh': (p.source && p.refresh) || null,
});

// The status corner on a card, a figure or a fact (data-oui-state): fixed, or
// a word the server answers with, which the file's script turns into a
// colour (STATES in runtime.js).
const STATE_CHOICES = [
  ['', 'None'], ['ok', 'Green (runs, protects)'], ['warn', 'Amber (needs a look)'], ['error', 'Red (failed)'],
  ['busy', 'Blue, breathing (busy)'], ['stop', 'Grey (stopped)'], ['server', 'From the server'],
];
const stateFields = (sourcePlaceholder = '/api/status') => [
  choose('state', 'Status corner', STATE_CHOICES, {
    hint: 'A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red.',
  }),
  text('stateSource', 'Status from', {
    group: 'backend',
    placeholder: sourcePlaceholder,
    show: (p) => p.state === 'server',
    hint: 'An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none.',
  }),
  text('stateField', 'Field of the status', { group: 'backend', placeholder: 'state', show: (p) => p.state === 'server' && p.stateSource }),
  choose('stateRefresh', 'Read the status again', [
    ['', 'No, once per visit'], ['5', 'Every 5 seconds'], ['30', 'Every 30 seconds'], ['60', 'Every minute'], ['300', 'Every 5 minutes'],
  ], { group: 'backend', show: (p) => p.state === 'server' && p.stateSource }),
];
const stateAttrs = (p) => (p.state === 'server'
  ? {
    'data-oui-state': '',
    'data-state-source': p.stateSource || null,
    'data-state-field': (p.stateSource && p.stateField) || null,
    'data-state-refresh': (p.stateSource && p.stateRefresh) || null,
  }
  : { 'data-oui-state': p.state || null });

// The columns layout's parts (one-ui/columns): rows with a glyph tile in one
// of six muted hues or a state dot, a short status on the right and a
// chevron on a phone; the selected row raised with its glyph tile filled in
// its hue, no bar or edge (the owner's navigation mark, 2026-12-22), or as
// the app's mark says (generate.js MARKS, a class on <body>).
export const HUE_NAMES = ['gray', 'blue', 'green', 'red', 'amber', 'violet'];
const HUES = [['gray', 'Grey'], ['blue', 'Blue'], ['green', 'Green'], ['red', 'Red'], ['amber', 'Amber'], ['violet', 'Violet']];
const hueOf = (hue) => (HUE_NAMES.includes(hue) ? hue : 'gray');
const DOT_STATES = { run: 'Running', pause: 'Paused', error: 'Failed', busy: 'Starting', stop: 'Stopped' };

const glyphTile = (c, ic, hue, lg) => el('span', { class: `oui-glyph-tile oui-glyph-${lg ? 'lg' : 'md'} oui-hue-${hueOf(hue)}`, 'aria-hidden': 'true' }, c.icon(ic));

const colRow = (c, { label, sub, status, icon: ic, hue, dot, dotTitle, end, opens, selected }) => el('button', {
  type: 'button',
  class: ['oui-col-row', selected && 'is-selected', hue && HUE_NAMES.includes(hue) && `oui-hue-${hue}`].filter(Boolean).join(' '),
  'data-oui-row': true,
  'data-opens': opens || null,
  'aria-current': selected ? 'page' : null,
},
dot && el('span', { class: `oui-dot oui-dot-${dot}`, title: dotTitle || null }),
ic && glyphTile(c, ic, hue),
el('span', { class: 'oui-col-text' }, el('span', { class: 'oui-col-label' }, label || 'Row'), sub && el('span', { class: 'oui-col-sub' }, sub)),
status && el('span', { class: 'oui-col-status' }, status),
end,
el('span', { class: 'oui-col-chev' }, c.icon('chevronRight')));

const colHead = (title) => title && el('div', { class: 'oui-col-head' }, el('h2', { class: 'oui-col-title' }, title));

const colFilter = (c) => el('label', { class: 'oui-col-search' }, c.icon('search'),
  el('input', { type: 'search', placeholder: 'Filter', 'aria-label': 'Filter', 'data-col-filter': true }));

// CPU or memory as a small ring, its name and figure in the tooltip, as
// MiniRing draws it; red when high. Only a figure that is known.
const miniRing = (pct, color, label) => {
  const r = 11;
  const len = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(100, Number(pct) || 0));
  const text = `${label} ${Math.round(p)}%`;
  return el('span', { class: 'oui-mini-ring', title: text, 'aria-label': text, role: 'img' }, raw(
    `<svg width="20" height="20" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="${r}" fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width="4"/>`
    + `<circle cx="14" cy="14" r="${r}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${len.toFixed(2)}" stroke-dashoffset="${(len * (1 - p / 100)).toFixed(2)}" transform="rotate(-90 14 14)"/></svg>`,
  ));
};
const known = (v) => v !== '' && v != null && Number.isFinite(Number(v));
const usageRings = (cpu, ram) => (known(cpu) || known(ram)) && el('span', { class: 'oui-rings' },
  known(cpu) && miniRing(cpu, Number(cpu) > 85 ? '#ef4444' : '#3b82f6', 'CPU'),
  known(ram) && miniRing(ram, Number(ram) > 90 ? '#ef4444' : '#a855f7', 'RAM'));

// The status corner of a thing that runs: only running and attention, never
// green or grey on a plain setting (its switch says it).
const runStateFields = () => {
  const [, ...rest] = stateFields();
  return [choose('state', 'Status corner', [
    ['', 'None'], ['run', 'Green: running'], ['pause', 'Amber: paused, needs a look'], ['error', 'Red: failed'],
    ['busy', 'Blue, breathing: starting, working'], ['server', 'From the server'],
  ], { hint: 'Only for the state of something that runs, and for attention. A plain setting gets none: its switch says it.' }), ...rest];
};

const TONES = [['info', 'Accent (information)'], ['success', 'Green (done, fine)'], ['warning', 'Amber (needs a look)'], ['error', 'Red (failed)']];

const ROW_SLOTS = ['button', 'badge', 'segmented'];

// A link button's address: web, mail, phone or one on the same site. Anything
// else (javascript:, data:, …) becomes # so a file can't hide a script in it.
export const safeHref = (href) => {
  const s = String(href || '').trim();
  return s && /^(https?:|mailto:|tel:|[#/?.]|[^:]*$)/i.test(s) ? s : '#';
};

// A grey picture with a mountain, for an image block with no address yet.
const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 360'><rect width='640' height='360' fill='#d4d4d8'/><path d='M0 300l170-150 120 100 90-70 260 120v60H0z' fill='#a1a1aa'/><circle cx='470' cy='110' r='40' fill='#e4e4e7'/></svg>",
)}`;

export const BLOCKS = {
  // ------------------------------------------------------------ layout
  header: {
    label: 'Page header', icon: 'main', group: 'Layout',
    hint: 'The page’s icon, title and its buttons',
    // The page's own: on the page itself, never in a card or columns.
    pageOnly: true,
    props: { icon: 'main', title: 'Page title', subtitle: 'What this page is for' },
    slots: { actions: { optional: true, accepts: ROW_SLOTS, empty: 'Buttons' } },
    fields: [text('title', 'Title'), text('subtitle', 'Line under it'), icon()],
    render: (p, c) => el('header', c.attrs({ class: 'oui-header' }),
      el('div', { class: 'oui-header-title' },
        p.icon && el('span', { class: 'oui-icon-tile' }, c.icon(p.icon)),
        el('div', null, el('h1', null, p.title), p.subtitle && el('p', null, p.subtitle))),
      c.slot('actions', 'div', { class: 'oui-header-actions' })),
  },
  card: {
    label: 'Card', icon: 'maximize', group: 'Layout',
    hint: 'A box with a title band, for anything',
    props: { title: 'Card title', subtitle: '', glass: false },
    slots: { body: { empty: 'Drop elements in the card' }, actions: { optional: true, accepts: ROW_SLOTS, empty: 'Buttons' } },
    fields: [text('title', 'Title'), text('subtitle', 'Line under it'), toggle('glass', 'Always glass', { hint: 'See-through even when the app is solid.' }), ...stateFields()],
    render: (p, c) => {
      const actions = c.slot('actions', 'div', { class: 'oui-row' });
      const head = (p.title || p.subtitle || actions) && el('div', { class: 'oui-card-header' },
        el('div', null, p.title && el('h3', null, p.title), p.subtitle && el('p', null, p.subtitle)),
        actions);
      return el('section', c.attrs({ class: p.glass ? 'oui-card oui-glass' : 'oui-card', ...stateAttrs(p) }),
        head,
        c.slot('body', 'div', { class: 'oui-card-body oui-stack' }));
    },
  },
  columns: {
    label: 'Columns', icon: 'addons', group: 'Layout',
    hint: 'Side by side, one under another on a phone',
    props: { min: 'md' },
    slots: { body: { empty: 'Drop elements side by side' } },
    fields: [choose('min', 'Narrowest column', [['sm', 'Small (10rem): many columns'], ['md', 'Medium (14rem)'], ['lg', 'Large (20rem): few columns']])],
    render: (p, c) => c.container('body', 'div', {
      class: 'oui-grid',
      style: p.min === 'sm' ? 'grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))'
        : p.min === 'lg' ? 'grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))' : null,
    }),
  },
  row: {
    label: 'Row', icon: 'more', group: 'Layout',
    hint: 'Buttons or badges in a line',
    props: { justify: 'start' },
    slots: { body: { empty: 'Drop buttons or badges' } },
    fields: [choose('justify', 'Line up', [['start', 'On the left'], ['between', 'Spread across'], ['end', 'On the right']])],
    render: (p, c) => c.container('body', 'div', {
      class: 'oui-row',
      style: p.justify === 'between' ? 'justify-content: space-between' : p.justify === 'end' ? 'justify-content: flex-end' : null,
    }),
  },
  divider: {
    label: 'Divider', icon: 'minus', group: 'Layout',
    hint: 'A thin line between parts',
    props: {},
    fields: [],
    render: (p, c) => el('hr', c.attrs({})),
  },
  tabs: {
    label: 'Page tabs', icon: 'layers', group: 'Layout',
    hint: 'Views of one page across the top, each with its own elements',
    props: {},
    slots: { body: { accepts: ['tab'], empty: 'Drop tabs here' } },
    fields: [],
    // The row of tabs from the tabs in it; each tab draws its own panel. The
    // first is open; one-ui-plain.js switches them in the file. Tabs that do
    // not fit in one row go on in a second, as PageTabs does.
    render: (p, c) => el('div', c.attrs({ class: 'oui-tabs-box' }),
      el('div', { class: 'oui-tabs', role: 'tablist' }, c.blocks('body').map((t, i) => el('button', {
        type: 'button',
        role: 'tab',
        'aria-selected': String(i === 0),
        'aria-controls': `tab-${t.id}`,
        tabindex: i ? '-1' : null,
        'data-tab-for': c.edit ? t.id : null,
      }, t.props.icon && c.icon(t.props.icon), el('span', null, t.props.label || 'Tab'),
      t.props.count !== '' && t.props.count != null && el('span', { class: 'oui-tab-count' }, t.props.count)))),
      c.slot('body', 'div', { class: 'oui-tabs-panels' })),
  },
  tab: {
    label: 'Tab', icon: 'file', group: 'Layout',
    hint: 'One view of page tabs: drop it on them',
    onlyIn: 'tabs',
    props: { label: 'Tab', icon: '', count: '' },
    slots: { body: { empty: 'Drop elements in this tab' } },
    fields: [
      text('label', 'Name'),
      icon(),
      text('count', 'Number beside it', { placeholder: 'None', hint: 'Such as how many files are in it.' }),
    ],
    render: (p, c) => c.container('body', 'div', {
      class: 'oui-tab-panel oui-stack',
      role: 'tabpanel',
      id: `tab-${c.id}`,
      'aria-label': p.label || null,
      hidden: c.index > 0,
    }),
  },

  // ------------------------------------------------------------ columns
  // The columns layout (one-ui/columns, Ignis since 2026-12-20): sections |
  // list | content, the sections as glyphs alone on a tablet, one column at
  // a time on a phone with a back button and a swipe from the left edge. The
  // file's script (runtime.js) does the switching; the canvas lays it out
  // for the width it is seen at.
  colshell: {
    label: 'Column shell', icon: 'layoutSidebar', group: 'Columns',
    hint: 'Sections | list | content, like the settings of a phone',
    pageOnly: true,
    props: { side: true, sideTitle: 'Settings', listTitle: 'Back', height: 'fill', narrowBelow: '768', railBelow: '1100' },
    slots: {
      side: { accepts: ['colgroup'], empty: 'Drop a grouped list: the sections' },
      list: { empty: 'Drop a grouped list, a machine list or column views' },
      main: { empty: 'Drop what a row shows' },
    },
    fields: [
      toggle('side', 'Sections column', { hint: 'Off: two columns, the app itself being the section.' }),
      text('sideTitle', 'Name of the sections', { show: (p) => p.side, hint: 'On the back button of the list, on a phone.' }),
      text('listTitle', 'Back from the content says', { hint: 'On a phone; the script puts the picked section’s name there once one is picked.' }),
      choose('height', 'Height', [['fill', 'The window’s'], ['520', 'Low (520 px)'], ['720', 'Tall (720 px)']]),
      choose('narrowBelow', 'One column at a time below', [['640', '640 px'], ['768', '768 px (phones)'], ['1024', '1024 px']]),
      choose('railBelow', 'Sections as glyphs alone below', [['0', 'Never'], ['1100', '1100 px (tablets)'], ['1400', '1400 px']], { show: (p) => p.side }),
    ],
    render: (p, c) => {
      const back = (label, which) => el('div', { class: 'oui-cols-back' },
        el('button', { type: 'button', class: 'oui-back-btn', 'data-cols-back': which }, c.icon('chevronLeft'), el('span', null, label || 'Back')));
      return el('div', c.attrs({
        class: 'oui-cols oui-cols-made',
        'data-cols': true,
        'data-narrow': '0',
        'data-view': 'all',
        'data-list': '1',
        'data-narrow-below': p.narrowBelow || '768',
        'data-rail-below': p.side ? p.railBelow || '0' : null,
        style: p.height === 'fill' ? 'height: calc(100dvh - 7.5rem); min-height: 26rem' : `height: ${Number(p.height) || 520}px`,
      }),
      p.side && c.slot('side', 'aside', { class: 'oui-cols-side', 'aria-label': p.sideTitle || null }),
      el('div', { class: 'oui-cols-list' },
        p.side && back(p.sideTitle, 'side'),
        c.slot('list', 'div', { class: 'oui-cols-list-body oui-col-stack' })),
      el('div', { class: 'oui-cols-main' },
        back(p.listTitle, 'list'),
        c.slot('main', 'div', { class: 'oui-col-flow' })));
    },
  },
  colpane: {
    label: 'Column view', icon: 'layers', group: 'Columns',
    hint: 'What a row opens: put it in the list or the content of a column shell',
    onlyIn: 'colshell',
    props: { name: 'general' },
    slots: { body: { empty: 'Drop what this view shows' } },
    fields: [text('name', 'Name', { hint: 'A row whose “opens” is this name shows it, and hides the other views beside it. The first is shown at first.' })],
    render: (p, c) => c.container('body', 'div', {
      class: 'oui-col-pane',
      'data-pane': p.name || null,
      hidden: c.index > 0,
    }),
  },
  colgroup: {
    label: 'Grouped list', icon: 'list', group: 'Columns',
    hint: 'Rows on an inset ground, a short status on the right',
    props: {
      title: '', caption: '',
      items: 'General | settings | gray | | general\nNetwork | network | blue | 2 adapters | network\nStorage | storage | violet | 61% | storage',
      selected: '1', filter: false,
    },
    fields: [
      text('title', 'Title above', { placeholder: 'None', hint: 'The list’s name; large on a phone.' }),
      text('caption', 'Caption of the group', { placeholder: 'None', hint: 'Small capitals above the rows.' }),
      area('items', 'Rows', {
        rows: 6, mono: true,
        hint: `One a line: Name | icon | hue | status | opens. The hue is ${HUE_NAMES.join(', ')}; the status a few words on the right; opens the name of a column view.`,
      }),
      text('selected', 'Marked row', { placeholder: 'None', hint: 'Its number, 1 for the first. The script moves the mark to the row picked.' }),
      toggle('filter', 'A filter field above'),
    ],
    render: (p, c) => {
      const sel = Number(p.selected) || 0;
      return el('div', c.attrs({ class: 'oui-col-block' }),
        colHead(p.title),
        p.filter && colFilter(c),
        p.caption && el('div', { class: 'oui-col-caption' }, p.caption),
        el('div', { class: 'oui-col-group', role: 'navigation', 'aria-label': p.title || p.caption || null },
          lines(p.items).map((l, i) => {
            const [label, ic, hue, status, opens] = l.split('|').map((x) => x.trim());
            return colRow(c, { label, icon: ic, hue, status, opens, selected: i + 1 === sel });
          })),
        p.filter && el('div', { class: 'oui-col-none', hidden: true, 'data-col-none': true }, 'Nothing matches.'));
    },
  },
  machines: {
    label: 'Machine list', icon: 'server', group: 'Columns',
    hint: 'Things that run: a state dot, a line of what each has, CPU and RAM rings',
    props: {
      title: 'Machines', all: 'All machines', allIcon: 'resources', allOpens: 'overview',
      items: 'web-01 | run | 4 vCPU · 8 GB · Debian 13 | 23 | 41 | web-01\ndb-01 | run | 8 vCPU · 32 GB · Ubuntu 24.04 | 87 | 64 | db-01\nwin11 | pause | 4 vCPU · 16 GB · Windows 11 | | | win11\nbackup | stop | 2 vCPU · 4 GB · Debian 13 | | | backup',
      selected: '0', filter: 'auto',
    },
    fields: [
      text('title', 'Title above', { placeholder: 'None' }),
      text('all', 'The “All” row', { placeholder: 'None', hint: 'First, with how many there are: the overview.' }),
      icon('allIcon', 'Its icon', { show: (p) => p.all }),
      text('allOpens', 'It opens', { placeholder: 'overview', show: (p) => p.all, hint: 'The name of a column view.' }),
      area('items', 'Machines', {
        rows: 6, mono: true,
        hint: 'One a line: Name | state | what it has | CPU % | RAM % | opens. The state is run, pause, error, busy or stop; the rings show for a running one with figures.',
      }),
      text('selected', 'Marked row', { hint: '0 for the “All” row, 1 for the first machine; empty for none.' }),
      choose('filter', 'A filter field', [['auto', 'From 4 machines'], ['on', 'Always'], ['off', 'Never']]),
    ],
    render: (p, c) => {
      const rows = lines(p.items).map((l) => l.split('|').map((x) => x.trim()));
      const sel = p.selected === '' || p.selected == null ? -1 : Number(p.selected) || 0;
      const filter = p.filter === 'on' || (p.filter !== 'off' && rows.length >= 4);
      return el('div', c.attrs({ class: 'oui-col-block' }),
        colHead(p.title),
        filter && colFilter(c),
        el('div', { role: 'navigation', 'aria-label': p.title || null },
          p.all && el('div', { class: 'oui-col-group' }, colRow(c, {
            label: p.all, icon: p.allIcon, hue: 'blue', status: String(rows.length), opens: p.allOpens, selected: sel === 0,
          })),
          rows.length > 0 && el('div', { class: 'oui-col-group' }, rows.map(([name, state, sub, cpu, ram, opens], i) => {
            const st = DOT_STATES[state] ? state : 'stop';
            return colRow(c, {
              label: name, sub, dot: st, dotTitle: DOT_STATES[st], opens, selected: sel === i + 1,
              end: st === 'run' && usageRings(cpu, ram),
            });
          }))),
        filter && el('div', { class: 'oui-col-none', hidden: true, 'data-col-none': true }, 'Nothing matches.'));
    },
  },
  icontile: {
    label: 'Icon tile', icon: 'apps', group: 'Columns',
    hint: 'A glyph in one of six muted hues on a neutral tile',
    props: { icon: 'network', hue: 'blue', size: 'lg', label: '', sub: '' },
    fields: [
      icon(),
      choose('hue', 'Hue', HUES, { hint: 'Muted: the glyph alone is coloured. Related things share one.' }),
      choose('size', 'Size', [['md', 'As in a list'], ['lg', 'Large']]),
      text('label', 'Words beside it', { placeholder: 'None' }),
      text('sub', 'Line under them', { placeholder: 'None', show: (p) => p.label }),
    ],
    render: (p, c) => {
      const tile = glyphTile(c, p.icon, p.hue, p.size === 'lg');
      if (!p.label) return el('span', c.attrs({ class: 'oui-col-tile' }), tile);
      return el('div', c.attrs({ class: 'oui-col-tile' }), tile,
        el('span', { class: 'oui-col-text' }, el('span', { class: 'oui-col-label' }, p.label), p.sub && el('span', { class: 'oui-col-sub' }, p.sub)));
    },
  },
  detail: {
    label: 'Detail view', icon: 'monitor', group: 'Columns',
    hint: 'A thing’s views as tabs first, its card with the status corner, its actions in one row below',
    props: {
      tabs: 'Overview\nHardware\nSnapshots\nLogs', title: 'web-01', subtitle: 'Debian 13 · 4 vCPU · 8 GB', state: 'run',
      actions: 'Console | terminal | primary | The console opens.\nRestart | refresh | | Restarting.\nStop | stop | | Stopping.\nDelete | trash | danger | Deleted.',
      stateSource: '', stateField: '', stateRefresh: '',
    },
    slots: { body: { empty: 'Drop what the card shows' } },
    fields: [
      area('tabs', 'Views', { mono: true, hint: 'One a line, as tabs above the card; the first is picked. Empty for none.' }),
      text('title', 'Title'),
      text('subtitle', 'Line under it'),
      ...runStateFields(),
      area('actions', 'Actions', {
        rows: 5, mono: true,
        hint: 'One a line: Words | icon | look | says. The look is primary, danger or empty (grey); says is shown in a toast. One row under the card that never wraps.',
      }),
    ],
    render: (p, c) => {
      const tabs = lines(p.tabs);
      const acts = lines(p.actions).map((l) => l.split('|').map((x) => x.trim()));
      return el('div', c.attrs({ class: 'oui-col-flow' }),
        tabs.length > 0 && el('div', { class: 'oui-detail-top' }, el('div', { class: 'oui-detail-tabs' },
          el('div', { class: 'oui-segmented', role: 'tablist' }, tabs.map((t, i) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === 0) }, t))))),
        el('section', { class: 'oui-card', ...stateAttrs(p) },
          (p.title || p.subtitle) && el('div', { class: 'oui-card-header' },
            el('div', null, p.title && el('h3', null, p.title), p.subtitle && el('p', null, p.subtitle))),
          c.slot('body', 'div', { class: 'oui-card-body oui-stack' })),
        acts.length > 0 && el('div', { class: 'oui-action-row' }, acts.map(([label, ic, look, says]) => el('button', {
          type: 'button',
          class: ['oui-btn', ['primary', 'danger', 'success', 'warning', 'outline', 'ghost'].includes(look) && `oui-btn-${look}`].filter(Boolean).join(' '),
          'data-toast': says || null,
        }, ic && c.icon(ic), label))));
    },
  },
  statuscard: {
    label: 'Status card', icon: 'activity', group: 'Columns',
    hint: 'A card for something that runs: the status corner says running, paused, failed or starting',
    props: { title: 'Backup', subtitle: 'Every night at 2:00', state: 'busy', stateSource: '', stateField: '', stateRefresh: '' },
    slots: { body: { optional: true, empty: 'Drop what the card shows' } },
    fields: [text('title', 'Title'), text('subtitle', 'Line under it'), ...runStateFields()],
    render: (p, c) => el('section', c.attrs({ class: 'oui-card', ...stateAttrs(p) }),
      (p.title || p.subtitle) && el('div', { class: 'oui-card-header' },
        el('div', null, p.title && el('h3', null, p.title), p.subtitle && el('p', null, p.subtitle))),
      c.slot('body', 'div', { class: 'oui-card-body oui-stack' })),
  },

  // ------------------------------------------------------------ content
  heading: {
    label: 'Heading', icon: 'docs', group: 'Content',
    props: { level: 'h2', text: 'A heading' },
    fields: [text('text', 'Text'), choose('level', 'Size', [['h1', 'Large'], ['h2', 'Medium'], ['h3', 'Small']]), ...readFields('Which field to show, a.b for one inside another.', 'title')],
    render: (p, c) => el(p.level || 'h2', c.attrs(readAttrs(p)), p.text),
  },
  text: {
    label: 'Text', icon: 'file', group: 'Content',
    props: { text: 'Some text. Click it, then change what it says on the right.', tone: '', size: '' },
    fields: [
      area('text', 'Text', { hint: 'A new line starts a new line.' }),
      choose('tone', 'Colour', [['', 'Normal'], ['muted', 'Quiet grey']]),
      choose('size', 'Size', [['', 'Normal'], ['small', 'Small']]),
      ...readFields('Which field to show, a.b for one inside another.', 'message'),
    ],
    render: (p, c) => el('p', c.attrs({
      class: [p.tone === 'muted' && 'oui-muted', p.size === 'small' && 'oui-small'].filter(Boolean).join(' ') || null,
      ...readAttrs(p),
    }), String(p.text || '').split('\n').flatMap((l, i) => (i ? [el('br'), l] : [l]))),
  },
  notice: {
    label: 'Notice', icon: 'info', group: 'Content',
    hint: 'A message in a tinted box',
    props: { tone: 'info', text: 'Something worth knowing about this page.' },
    fields: [area('text', 'Text'), choose('tone', 'Colour', TONES)],
    render: (p, c) => el('div', c.attrs({
      class: p.tone && p.tone !== 'info' ? `oui-notice oui-notice-${p.tone}` : 'oui-notice',
      role: p.tone === 'error' ? 'alert' : null,
    }), p.text),
  },
  badge: {
    label: 'Badge', icon: 'tag', group: 'Content',
    hint: 'A word that says how something is',
    props: { tone: 'success', text: 'Active', dot: false },
    fields: [text('text', 'Text'), choose('tone', 'Colour', [['none', 'Grey'], ...TONES]), toggle('dot', 'A dot before the word')],
    render: (p, c) => el('span', c.attrs({ class: badgeClass(p.tone) }),
      p.dot && el('span', { class: ['success', 'warning', 'error'].includes(p.tone) ? `oui-dot oui-dot-${p.tone}` : 'oui-dot' }),
      p.text),
  },
  chips: {
    label: 'Chips', icon: 'tag', group: 'Content',
    hint: 'Figures of one thing as one pill, or a row of badges',
    props: { items: '13 GB free | success\n14 GB usable', joined: true },
    fields: [
      area('items', 'Chips', { mono: true, hint: 'One a line: words | colour. The colour is success, warning, error, info or none.' }),
      toggle('joined', 'Joined into one pill', { hint: 'For the figures of one thing. Off: separate badges, for separate things.' }),
    ],
    render: (p, c) => {
      const chips = lines(p.items).map((l) => {
        const [words, tone] = l.split('|').map((x) => x.trim());
        return el('span', { class: badgeClass(['success', 'warning', 'error', 'info'].includes(tone) ? tone : '') }, words);
      });
      return p.joined
        ? el('span', c.attrs({ class: 'oui-chips' }), chips)
        : el('div', c.attrs({ class: 'oui-row', style: 'gap: 0.25rem' }), chips);
    },
  },
  image: {
    label: 'Picture', icon: 'image', group: 'Content',
    props: { src: '', alt: '', height: '' },
    fields: [
      text('src', 'Address of the picture', { placeholder: 'https://… or images/photo.jpg' }),
      text('alt', 'What it shows', { hint: 'Read out to people who cannot see it.' }),
      choose('height', 'Height', [['', 'As the picture is'], ['120', 'Low (120 px)'], ['200', 'Medium (200 px)'], ['320', 'Tall (320 px)']]),
    ],
    render: (p, c) => el('img', c.attrs({
      src: p.src || PLACEHOLDER,
      alt: p.alt || '',
      style: `display: block; width: 100%; border-radius: 0.75rem${p.height ? `; height: ${p.height}px; object-fit: cover` : ''}`,
    })),
  },
  code: {
    label: 'Code', icon: 'terminal', group: 'Content',
    props: { text: 'npm install one-ui' },
    fields: [area('text', 'Code')],
    render: (p, c) => el('pre', c.attrs({}), el('code', null, p.text)),
  },
  html: {
    label: 'Your own HTML', icon: 'prompt', group: 'Content',
    hint: 'Markup of your own, as it is',
    props: { html: '<p>Your own <b>HTML</b>.</p>' },
    fields: [area('html', 'HTML', { rows: 8, mono: true, hint: 'Put in as it is. Scripts run in the file, not here.' })],
    render: (p, c) => el('div', c.attrs({}), raw(p.html || '')),
  },

  // ------------------------------------------------------------ data
  stat: {
    label: 'Figure', icon: 'trend', group: 'Data',
    hint: 'A headline number in a box',
    props: { label: 'Orders today', value: '128' },
    fields: [text('label', 'Label'), text('value', 'Value'), ...readFields('Which field holds the figure, a.b for one inside another.', 'orders.today'), ...stateFields()],
    render: (p, c) => el('div', c.attrs({ class: 'oui-stat', ...readAttrs(p), ...stateAttrs(p) }),
      el('div', { class: 'oui-stat-label' }, p.label),
      el('div', { class: 'oui-stat-value' }, p.value)),
  },
  tile: {
    label: 'Fact', icon: 'package', group: 'Data',
    hint: 'One value with a small label',
    props: { label: 'Order', value: 'ORD-10442' },
    fields: [text('label', 'Label'), text('value', 'Value'), ...readFields('Which field holds the value, a.b for one inside another.', 'id'), ...stateFields()],
    render: (p, c) => el('div', c.attrs({ class: 'oui-tile', ...readAttrs(p), ...stateAttrs(p) }),
      el('div', { class: 'oui-tile-label' }, p.label),
      el('div', { class: 'oui-tile-value' }, p.value)),
  },
  progress: {
    label: 'Progress bar', icon: 'gauge', group: 'Data',
    props: { label: 'Monthly goal', value: '64' },
    fields: [
      text('label', 'Label'),
      text('value', 'Percent', { placeholder: '0–100' }),
      ...readFields('Which field holds it: 0 to 1, or a percent from 0 to 100.', 'goal'),
    ],
    render: (p, c) => {
      const pct = Math.max(0, Math.min(100, Number(p.value) || 0));
      return el('div', c.attrs({ 'data-progress': true, ...readAttrs(p) }),
        el('div', { class: 'oui-row', style: 'justify-content: space-between' },
          el('span', { class: 'oui-small' }, p.label),
          el('span', { class: 'oui-small oui-muted', 'data-percent': true }, `${pct}%`)),
        el('div', { class: 'oui-progress' }, el('span', { style: `width: ${pct}%` })));
    },
  },
  ring: {
    label: 'Ring', icon: 'activity', group: 'Data',
    hint: 'A share of a whole as a dial: CPU, memory, a disk',
    props: { label: 'CPU', value: '42', sub: '', tone: '' },
    fields: [
      text('label', 'Label'),
      text('value', 'Percent', { placeholder: '0–100', hint: 'Empty: a dash, for a figure that is not measured.' }),
      text('sub', 'Second line', { placeholder: 'None', hint: 'Such as 3.1 of 8 GB.' }),
      choose('tone', 'Colour', [['', 'By the figure: green, amber from 70, red from 90'], ['accent', 'The app’s colour (a high figure is no warning)']]),
      ...readFields('Which field holds it: 0 to 1, or a percent from 0 to 100.', 'cpu'),
    ],
    render: (p, c) => {
      const known = p.value !== '' && p.value != null && Number.isFinite(Number(p.value));
      const pct = known ? Math.round(Number(p.value)) : null;
      const tone = p.tone === 'accent' ? 'oui-ring-accent' : pct >= 90 ? 'oui-ring-error' : pct >= 70 ? 'oui-ring-warn' : '';
      return el('div', c.attrs({
        class: ['oui-ring', tone].filter(Boolean).join(' '),
        style: known ? `--p: ${Math.max(0, pct)}` : null,
        'data-ring': p.tone === 'accent' ? 'accent' : 'auto',
        ...readAttrs(p),
      }),
      el('span', { class: 'oui-ring-dial' }, known ? `${pct}%` : '—'),
      p.label && el('span', { class: 'oui-ring-label' }, p.label),
      p.sub && el('span', { class: 'oui-ring-sub' }, p.sub));
    },
  },
  table: {
    label: 'Table', icon: 'list', group: 'Data',
    hint: 'Rows of things, filled from the server',
    props: {
      columns: 'Order | id | mono\nCustomer | customer | bold\nCity | city\nTotal | total | number\nStatus | status | badge',
      rows: 'ORD-10442 | Mira Holt | Lisbon | €120.50 | Paid\nORD-10443 | Jonas Weber | Oslo | €48.00 | Pending\nORD-10444 | Aiko Tanaka | Kyoto | €312.90 | Paid\nORD-10445 | Leo Duarte | Toronto | €19.99 | Refunded',
      empty: 'Nothing here yet.',
      source: '', field: '', refresh: '',
    },
    fields: [
      area('columns', 'Columns', { rows: 5, mono: true, hint: 'One a line: Header | field | kind. kind is text, bold, mono, number or badge; a badge is coloured by its word (Paid green, Pending amber, Failed red).' }),
      area('rows', 'Sample rows', { rows: 5, mono: true, hint: 'One a line, the cells split by |. Shown until the server answers.' }),
      text('empty', 'When the list is empty'),
      ...readFields('Where the list is in the answer, if the answer is not the list itself: items, data.rows.', 'items', '/api/orders'),
    ],
    render: (p, c) => {
      const cols = columns(p.columns);
      const cell = (col, v) => {
        if (col.kind === 'badge') return el('td', null, v && el('span', { class: badgeClass(toneOf(v)) }, v));
        if (col.kind === 'bold') return el('td', null, el('b', null, v));
        return el('td', { class: col.kind === 'mono' ? 'oui-mono' : col.kind === 'number' ? 'oui-num' : null }, v);
      };
      return el('div', c.attrs({ class: 'oui-table-wrap' }),
        el('table', { class: 'oui-table', ...readAttrs(p), 'data-empty': p.empty || null },
          el('thead', null, el('tr', null, cols.map((col) => el('th', {
            'data-key': col.key,
            'data-kind': col.kind !== 'text' ? col.kind : null,
            class: col.kind === 'number' ? 'oui-num' : null,
          }, col.header)))),
          el('tbody', null, lines(p.rows).map((r) => {
            const cells = r.split('|').map((x) => x.trim());
            return el('tr', null, cols.map((col, i) => cell(col, cells[i] || '')));
          }))));
    },
  },

  // ------------------------------------------------------------ forms
  form: {
    label: 'Form', icon: 'edit', group: 'Forms',
    hint: 'Fields with a button that sends them',
    props: { submit: 'Save', icon: 'check', message: 'Saved.', url: '', method: 'POST', source: '' },
    slots: { body: { empty: 'Drop fields in the form' } },
    fields: [
      text('submit', 'Button'),
      icon('icon', 'Button icon'),
      text('message', 'Says when sent', { hint: 'In a toast at the foot of the screen.' }),
      text('url', 'Send to', { group: 'backend', placeholder: '/api/settings', hint: 'The fields go there as JSON, by their names. Empty: nothing is sent, the form only says it was.' }),
      choose('method', 'As', [['POST', 'POST (new)'], ['PUT', 'PUT (replace)'], ['PATCH', 'PATCH (change)']], { group: 'backend', show: (p) => p.url }),
      text('source', 'Fill from', { group: 'backend', placeholder: '/api/settings', hint: 'Read when the page is shown; each field takes the value of the same name.' }),
    ],
    render: (p, c) => el('form', c.attrs({
      'data-action': p.url || null,
      'data-method': p.url ? p.method : null,
      'data-success': p.message || null,
      'data-source': p.source || null,
    }),
    c.slot('body', 'div', { class: 'oui-stack' }),
    el('div', { class: 'oui-row', style: 'justify-content: flex-end; margin-top: 1rem' },
      el('button', { type: 'submit', class: 'oui-btn oui-btn-primary' }, p.icon && c.icon(p.icon), p.submit || 'Send'))),
  },
  input: {
    label: 'Text field', icon: 'edit', group: 'Forms',
    props: { label: 'Name', name: 'name', type: 'text', placeholder: '', value: '', hint: '', required: false },
    fields: [
      text('label', 'Label'),
      text('name', 'Name', { hint: 'What the server gets it as.' }),
      choose('type', 'Kind', [['text', 'Text'], ['email', 'Email address'], ['password', 'Password'], ['number', 'Number'], ['tel', 'Phone number'], ['url', 'Web address'], ['date', 'Date'], ['time', 'Time'], ['search', 'Search']]),
      text('placeholder', 'Grey example inside'),
      text('value', 'Starts with'),
      text('hint', 'Hint under it'),
      toggle('required', 'Must be filled in'),
    ],
    render: (p, c) => {
      const id = c.fieldId(p.name);
      return el('div', c.attrs({}),
        el('label', { for: id }, p.label),
        el('input', {
          id, name: p.name || null, type: p.type && p.type !== 'text' ? p.type : null, placeholder: p.placeholder || null, value: p.value || null, required: !!p.required,
        }),
        p.hint && el('p', { class: 'oui-hint' }, p.hint));
    },
  },
  textarea: {
    label: 'Text box', icon: 'docs', group: 'Forms',
    hint: 'Several lines of text',
    props: { label: 'Notes', name: 'notes', placeholder: '', value: '', rows: '3', hint: '' },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'What the server gets it as.' }), text('placeholder', 'Grey example inside'),
      area('value', 'Starts with'), choose('rows', 'Height', [['2', '2 lines'], ['3', '3 lines'], ['5', '5 lines'], ['8', '8 lines']]), text('hint', 'Hint under it'),
    ],
    render: (p, c) => {
      const id = c.fieldId(p.name);
      return el('div', c.attrs({}),
        el('label', { for: id }, p.label),
        el('textarea', { id, name: p.name || null, rows: p.rows || '3', placeholder: p.placeholder || null }, p.value),
        p.hint && el('p', { class: 'oui-hint' }, p.hint));
    },
  },
  select: {
    label: 'Drop-down', icon: 'chevronDown', group: 'Forms',
    hint: 'One choice from a list',
    props: { label: 'Plan', name: 'plan', options: 'free | Free\npro | Pro\nteam | Team', value: 'free', hint: '' },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'What the server gets it as.' }),
      area('options', 'Choices', { mono: true, hint: 'One a line: value | What it says, or just the words.' }),
      text('value', 'Picked at first', { hint: 'The value of a choice.' }), text('hint', 'Hint under it'),
    ],
    render: (p, c) => {
      const id = c.fieldId(p.name);
      return el('div', c.attrs({}),
        el('label', { for: id }, p.label),
        el('select', { id, name: p.name || null },
          options(p.options).map((o) => el('option', { value: o.value !== o.label ? o.value : null, selected: o.value === p.value }, o.label))),
        p.hint && el('p', { class: 'oui-hint' }, p.hint));
    },
  },
  checkbox: {
    label: 'Checkbox', icon: 'check', group: 'Forms',
    props: { label: 'Send me a copy', name: 'copy', checked: false },
    fields: [text('label', 'Words beside it'), text('name', 'Name', { hint: 'The server gets true or false.' }), toggle('checked', 'Ticked at first')],
    render: (p, c) => el('label', c.attrs({ class: 'oui-check' }),
      el('input', { type: 'checkbox', name: p.name || null, checked: !!p.checked }), p.label),
  },
  switch: {
    label: 'Switch', icon: 'power', group: 'Forms',
    hint: 'A setting, on or off',
    props: { label: 'Email me about new orders', hint: '', name: 'email', checked: true },
    fields: [text('label', 'Setting'), text('hint', 'Hint under it'), text('name', 'Name', { hint: 'The server gets true or false.' }), toggle('checked', 'On at first')],
    render: (p, c) => el('label', c.attrs({ class: 'oui-setting' }),
      el('span', null, p.label, p.hint && el('span', { class: 'oui-hint' }, p.hint)),
      el('input', { type: 'checkbox', class: 'oui-switch', name: p.name || null, checked: !!p.checked })),
  },
  slider: {
    label: 'Slider', icon: 'fader', group: 'Forms',
    hint: 'A number anywhere in a range',
    props: { label: 'Volume', name: 'volume', min: '0', max: '100', step: '1', value: '40', unit: '%', hint: '' },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'The server gets the number.' }),
      text('min', 'Lowest'), text('max', 'Highest'), text('step', 'In steps of'), text('value', 'Starts at'),
      text('unit', 'Unit', { hint: 'Written after the number: %, GHz, °C. Empty for none.' }), text('hint', 'Hint under it'),
    ],
    render: (p, c) => {
      const id = c.fieldId(p.name);
      const num = (s, d) => (s !== '' && Number.isFinite(Number(s)) ? Number(s) : d);
      const min = num(p.min, 0);
      const max = num(p.max, 100);
      const v = Math.min(Math.max(num(p.value, min), Math.min(min, max)), Math.max(min, max));
      const share = max > min ? Math.round(((v - min) / (max - min)) * 1000) / 1000 : 0;
      const unit = p.unit ? ` ${p.unit}` : '';
      // --p and the value are written out, so the slider shows right without
      // a script; one-ui-plain.js keeps them in step as it moves.
      return el('div', c.attrs({}),
        el('label', { for: id }, p.label),
        el('div', { class: 'oui-slider-row' },
          el('input', {
            id, type: 'range', class: 'oui-slider', name: p.name || null, min: String(min), max: String(max),
            step: p.step || null, value: String(v), 'data-unit': unit || null, style: `--p: ${share}`,
          }),
          el('output', { class: 'oui-slider-value', for: id }, `${v}${unit}`)),
        p.hint && el('p', { class: 'oui-hint' }, p.hint));
    },
  },
  steps: {
    label: 'Step slider', icon: 'fader', group: 'Forms',
    hint: 'One of a few fixed points, in order',
    props: {
      label: 'Notify me from', name: 'level', options: 'info | Info\nnormal | Normal\nwarning | Warning\nerror | Error', value: 'normal', names: '', hint: '',
    },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'The server gets the picked point’s value.' }),
      area('options', 'Points', { mono: true, hint: 'In order, low to high. One a line: value | What it says, or just the words.' }),
      text('value', 'Picked at first', { hint: 'The value of a point.' }),
      choose('names', 'Names', [['', 'Under the points, up to five'], ['all', 'Always under the points'], ['value', 'Only the picked one, beside it']],
        { hint: 'Names that would run into each other show only the picked one.' }),
      text('hint', 'Hint under it'),
    ],
    render: (p, c) => {
      const id = c.fieldId(p.name);
      const opts = options(p.options);
      const n = opts.length;
      const idx = Math.max(0, opts.findIndex((o) => o.value === p.value));
      const all = (p.names || (n <= 5 ? 'all' : 'value')) === 'all';
      const at = (i) => (n > 1 ? `calc(12px + (100% - 24px) * ${Math.round((i / (n - 1)) * 10000) / 10000})` : '12px');
      const picked = opts[idx] ? opts[idx].label : '';
      // The select is the field (hidden); the drawing after it is what one-ui-
      // plain.js would draw, written out so the canvas and a page without the
      // script show it too. The script takes it over and keeps it in step.
      return el('div', c.attrs({}),
        el('label', { for: id }, p.label),
        el('select', { id, class: 'oui-steps', name: p.name || null, 'data-names': p.names || null },
          opts.map((o, i) => el('option', { value: o.value !== o.label ? o.value : null, selected: i === idx }, o.label))),
        el('div', { class: all ? 'oui-steps-ui oui-steps-all' : 'oui-steps-ui', style: `--p: ${n > 1 ? Math.round((idx / (n - 1)) * 10000) / 10000 : 0}` },
          el('div', { class: 'oui-steps-main' },
            el('div', { class: 'oui-steps-track' },
              el('span', { class: 'oui-steps-fill' }),
              opts.map((o, i) => el('span', { class: i <= idx ? 'oui-steps-dot oui-on' : 'oui-steps-dot', style: `left: ${at(i)}` })),
              el('span', { class: 'oui-steps-knob' })),
            el('div', { class: 'oui-steps-names' }, all && opts.map((o, i) => el('span', {
              class: [i === 0 ? 'oui-first' : i === n - 1 ? 'oui-last' : '', i === idx ? 'oui-on' : ''].filter(Boolean).join(' ') || null,
              style: `left: ${i === 0 ? '0' : i === n - 1 ? '100%' : at(i)}`,
            }, o.label))),
            el('input', {
              type: 'range', class: 'oui-steps-input', min: '0', max: String(Math.max(0, n - 1)), step: '1', value: String(idx),
              'aria-label': p.label || null, 'aria-valuetext': picked || null,
            })),
          el('span', { class: 'oui-steps-value' }, all ? '' : picked)),
        p.hint && el('p', { class: 'oui-hint' }, p.hint));
    },
  },
  radios: {
    label: 'Choices', icon: 'success', group: 'Forms',
    hint: 'One of a few, all in view',
    props: { label: 'Notify me about', name: 'notify', options: 'all | Everything\nmentions | Mentions only\nnone | Nothing', value: 'mentions' },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'What the server gets it as.' }),
      area('options', 'Choices', { mono: true, hint: 'One a line: value | What it says, or just the words.' }),
      text('value', 'Picked at first', { hint: 'The value of a choice.' }),
    ],
    render: (p, c) => el('div', c.attrs({ role: 'radiogroup', 'aria-label': p.label || null }),
      p.label && el('span', { class: 'oui-label' }, p.label),
      el('div', { class: 'oui-choices' }, options(p.options).map((o) => el('label', { class: 'oui-check' },
        el('input', { type: 'radio', name: p.name || null, value: o.value, checked: o.value === p.value }), o.label)))),
  },
  segmented: {
    label: 'View switcher', icon: 'fader', group: 'Forms',
    hint: 'Pick one view out of a few',
    props: { options: 'All\nOpen\nDone', value: 'All', name: '' },
    fields: [
      area('options', 'Views', { mono: true, hint: 'One a line: value | What it says, or just the words.' }),
      text('value', 'Picked at first'),
      text('name', 'Name in a form', { hint: 'In a form, the server gets the picked value under this name.' }),
    ],
    render: (p, c) => {
      const opts = options(p.options);
      const picked = opts.some((o) => o.value === p.value) ? p.value : opts[0] && opts[0].value;
      return el('div', c.attrs({ class: 'oui-segmented', role: 'tablist', 'data-name': p.name || null }),
        opts.map((o) => el('button', { type: 'button', role: 'tab', value: o.value !== o.label ? o.value : null, 'aria-selected': String(o.value === picked) }, o.label)));
    },
  },

  // ------------------------------------------------------------ actions
  button: {
    label: 'Button', icon: 'zap', group: 'Actions',
    props: {
      label: 'Button', icon: 'check', variant: 'primary', iconOnly: false,
      action: 'toast', message: 'Done.', page: '', href: '', newTab: false, url: '', method: 'POST', confirm: '',
    },
    fields: [
      text('label', 'Words'),
      icon(),
      choose('variant', 'Look', [['primary', 'Accent'], ['', 'Grey'], ['outline', 'Light accent'], ['ghost', 'No fill'], ['success', 'Green'], ['warning', 'Amber'], ['danger', 'Red']]),
      toggle('iconOnly', 'The icon alone', { hint: 'The words become its tooltip.' }),
      choose('action', 'When pressed', [
        ['toast', 'Say something'], ['page', 'Open a page'], ['link', 'Open a web address'],
        ['reload', 'Read the page’s data again'], ['api', 'Call the server'], ['none', 'Nothing yet'],
      ]),
      text('message', 'It says', { show: (p) => p.action === 'toast' || p.action === 'api', hint: 'In a toast at the foot of the screen.' }),
      { key: 'page', label: 'Page', type: 'page', show: (p) => p.action === 'page' },
      text('href', 'Address', { placeholder: 'https://…', show: (p) => p.action === 'link' }),
      toggle('newTab', 'In a new tab', { show: (p) => p.action === 'link' }),
      text('url', 'Call', { group: 'backend', placeholder: '/api/sync', show: (p) => p.action === 'api', hint: 'Then the page’s data is read again.' }),
      choose('method', 'As', [['POST', 'POST'], ['PUT', 'PUT'], ['PATCH', 'PATCH'], ['DELETE', 'DELETE'], ['GET', 'GET']], { group: 'backend', show: (p) => p.action === 'api' }),
      text('confirm', 'Ask first', { placeholder: 'Delete this for good?', hint: 'A question to say yes to before anything happens.', show: (p) => p.action !== 'none' && p.action !== 'link' }),
    ],
    render: (p, c) => {
      const cls = ['oui-btn', p.variant && `oui-btn-${p.variant}`, p.iconOnly && p.icon && 'oui-btn-icon'].filter(Boolean).join(' ');
      const only = p.iconOnly && p.icon;
      const common = { class: cls, title: only ? p.label : null, 'aria-label': only ? p.label : null };
      const kids = [p.icon && c.icon(p.icon), !only && p.label];
      if (p.action === 'link') {
        return el('a', c.attrs({ ...common, href: safeHref(p.href), target: p.newTab ? '_blank' : null, rel: p.newTab ? 'noopener' : null }), kids);
      }
      const does = {
        toast: { 'data-toast': p.message || 'Done.' },
        page: { 'data-goto': c.pageSlug(p.page) },
        reload: { 'data-reload': true },
        api: { 'data-action': p.url || null, 'data-method': p.url ? p.method : null, 'data-success': p.message || null },
      }[p.action] || {};
      return el('button', c.attrs({ type: 'button', ...common, ...does, 'data-confirm': (p.action !== 'none' && p.confirm) || null }), kids);
    },
  },
};

export const GROUPS = ['Layout', 'Columns', 'Content', 'Data', 'Forms', 'Actions'];

export const uid = () => `b${Math.random().toString(36).slice(2, 9)}`;

// A new block of a type, with what it starts as.
export const make = (type, props) => {
  const def = BLOCKS[type];
  const block = { id: uid(), type, props: { ...def.props, ...props } };
  if (def.slots) block.slots = Object.fromEntries(Object.keys(def.slots).map((s) => [s, []]));
  return block;
};

// Whether a slot takes a block of this type.
export const accepts = (parentType, slot, type) => {
  const def = BLOCKS[type];
  if (def && def.onlyIn && def.onlyIn !== parentType) return false;
  if (!parentType) return true;
  if (def && def.pageOnly) return false;
  const s = BLOCKS[parentType].slots[slot];
  return !s.accepts || s.accepts.includes(type);
};
