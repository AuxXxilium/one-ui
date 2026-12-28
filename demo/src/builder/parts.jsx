import { h, Fragment } from 'preact';
import {
  AppTile, AppGrid, BoardDrawing, CanList, CapacityBar, CardPicture, ChipPicture, Chips, CopyField, CoreBars,
  DrivePicture, DriveTile, DriveTiles, DriveRow, DriveLegend, DRAWINGS, Drawing, Empty, FactTile, Facts, FanPicture, Figures,
  FILE_KINDS, GlyphTile, HUES, Icon, IconTile, LevelLegend, Levels, MachinePicture, PathLine, ReviewList, Ring, Secret, SectionCard,
  Shares, Spark, StateCard, ThermoPicture, ThingRow, Timeline, UsageFigures, WayMap,
} from '../../../src/index';
import {
  text, area, choose, toggle, icon, lines, readFields, readAttrs, stateFields, stateAttrs, ROW_SLOTS,
} from './fields';
import { drawn, copyOf } from './draw';

// The builder's elements that are One UI's newer components, drawn by the
// components themselves (draw.js). Each has the same shape as those in
// blocks.js, with view(props, u) in place of render:
//
//   u.t(word)        a word of the frame in the app's language
//   u.edit           drawn for the canvas
//   u.has(slot)      whether a slot is to be drawn: it holds something, or
//                    the canvas offers it
//   u.blocks(slot)   the blocks in it
//   u.page(title)    the address of the page with that title
//   u.id, u.index, u.fieldId(name)
//
//   attrs(props)     more attributes for its root
//   after(root, props, u)   changes what was drawn
//
// Lists are written one a line, the values of one split by |, as everywhere
// in the builder.

const rows = (s) => lines(s).map((l) => l.split('|').map((x) => x.trim()));
const num = (v) => (v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v));
// A state word as the components spell it.
const STATE = { ok: 'ok', run: 'ok', good: 'ok', warn: 'warning', warning: 'warning', error: 'error', bad: 'error', busy: 'busy', off: 'off', stop: 'off', info: 'info' };
const stateWord = (s) => STATE[String(s || '').toLowerCase()];
const CORNER = { ok: 'ok', warning: 'warn', error: 'error', busy: 'busy', off: 'stop' };
const factTone = (s) => ({ warning: 'warn', error: 'bad' })[stateWord(s)];
const CHIP = { ok: 'success', success: 'success', warn: 'warning', warning: 'warning', error: 'error', info: 'info' };
// "RAID 6; btrfs" or "2 to do = warn": short facts in one value.
const pillsOf = (s) => String(s || '').split(';').map((x) => x.trim()).filter(Boolean).map((x) => {
  const [label, tone] = x.split('=').map((y) => y.trim());
  return { label, status: CHIP[tone], tone };
});
const chipItems = (s) => pillsOf(s).map(({ label, status }) => ({ label, status }));

// A value the server can fill: its field, once the part reads from one.
const live = (p, key, value) => (p.source && key ? <span data-key={key}>{value}</span> : value);
const readRows = (what) => readFields(`Where ${what} are in the answer, if they are not at its top.`, 'status');

const Slot = 'oui-slot';
const Actions = () => <Slot name="actions" class="oui-row" />;
const ACTIONS = { optional: true, accepts: ROW_SLOTS, empty: 'Buttons' };
const BODY = (empty, more) => ({ empty, ...more });
const STATES_HINT = 'The state is ok, warn, error or off; empty for none.';
const LINK_HINT = 'opens is the name of a page.';

// A button of the page's list goes to a page: what the file's script reads.
const linkTo = (n, slug) => { if (n && slug) { n.setAttribute('data-goto', slug); n.classList.add('cursor-pointer'); } };

// ---------------------------------------------------------------- drives

// "Name | hdd | state | 8 TB, 31 °C | cache"
const drivesOf = (s) => rows(s).map(([name, kind, state, facts, group]) => ({
  name, kind: kind === 'ssd' || kind === 'nvme' ? 'ssd' : 'hdd', state: state === 'free' ? 'unknown' : stateWord(state) || 'unknown', free: state === 'free',
  lines: String(facts || '').split(',').map((x) => x.trim()).filter(Boolean), cache: group === 'cache',
}));
const DRIVES_HINT = 'One a line: Name | hdd or ssd | state | 8 TB, 31 °C | cache. The state is ok, warn, error, busy, off or free (dashed: not used yet). “cache” puts it in a group of its own.';
const Drives = ({ list, word, label, end }) => {
  const own = list.filter((d) => !d.cache);
  const cache = list.filter((d) => d.cache);
  const tile = (d, i) => <DriveTile key={i} name={d.name} kind={d.kind} state={d.state} free={d.free} lines={d.lines} />;
  return (
    <div className={`flex-1 min-w-0 basis-[19rem] flex flex-wrap items-start gap-x-3 gap-y-2 ${end ? 'sm:justify-end' : ''}`}>
      {own.length > 0 && <DriveTiles label={label} className={`flex-1 min-w-0 basis-[11rem] ${end ? 'sm:justify-end' : ''}`}>{own.map(tile)}</DriveTiles>}
      {cache.length > 0 && (
        <div className="max-w-full pl-3 border-l border-gray-200 dark:border-white/10">
          <DriveTiles label={word} className="flex-nowrap!">{cache.map(tile)}</DriveTiles>
          <p className="text-center text-xs font-semibold text-gray-600 dark:text-gray-400">{word}</p>
        </div>
      )}
    </div>
  );
};

// What hangs on what, as WiredTiles draws it, by the box's own width without
// a script: two columns, each with its line down the left from the head; one
// column where it is narrow.
const WIRE = 'absolute bg-blue-400 dark:bg-blue-600';
const Wired = ({ p }) => {
  const tiles = rows(p.items);
  const half = Math.ceil(tiles.length / 2);
  const cols = [tiles.slice(0, half), tiles.slice(half)].filter((c) => c.length);
  return (
    <div role="group" aria-label={p.label || undefined} className="@container min-w-0 rounded-2xl p-3 bg-gray-100/60 dark:bg-white/[0.03]">
      <div className="flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/80 dark:bg-white/10">
        {p.icon && <span className="shrink-0 text-blue-600 dark:text-blue-400"><Icon icon={p.icon} size={20} /></span>}
        <span className="min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere">{p.label}</span>
        {p.note && <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">{p.note}</span>}
      </div>
      <div className="flex flex-col items-stretch @min-[32rem]:flex-row @min-[32rem]:items-start @min-[32rem]:gap-2">
        {cols.map((own, n) => (
          <div key={n} className="min-w-0 flex-1 @min-[32rem]:basis-0">
            {own.map(([name, what, state, facts], i) => {
              const top = n === 0 && i === 0;
              const last = i === own.length - 1;
              const goesOn = last && n === 0 && cols.length > 1;
              const st = stateWord(state);
              return (
                <div key={i} className={`relative pl-[34px] ${i ? 'pt-2' : top ? 'pt-3.5' : 'pt-2 @min-[32rem]:pt-3.5'}`}>
                  <span aria-hidden="true" className={`${WIRE} left-[21px] top-0 w-0.5 ${goesOn ? `h-full ${i ? '@min-[32rem]:h-[calc(50%+5px)]' : '@min-[32rem]:h-[calc(50%+8px)]'}` : last ? (i ? 'h-[calc(50%+5px)]' : top ? 'h-[calc(50%+8px)]' : 'h-[calc(50%+5px)] @min-[32rem]:h-[calc(50%+8px)]') : 'h-full'}`} />
                  <div className="relative">
                    <span aria-hidden="true" className={`${WIRE} -left-[13px] top-[calc(50%-1px)] w-[13px] h-0.5`} />
                    <div data-oui-state={CORNER[st]} className="min-w-0 rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40">
                      {what === 'hdd' || what === 'ssd' ? <DrivePicture kind={what} state={st || 'unknown'} width={36} /> : what && <GlyphTile icon={what} />}
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere">{name}</span>
                        {facts && <span className={`mt-0.5 block text-xs ${st === 'error' ? 'text-red-600 dark:text-red-400' : st === 'warning' ? 'text-amber-700 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400'}`}>{facts}</span>}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- the board

// A mainboard with what sits where, as BoardView draws it: beside the drawing
// where there is room, else as a list under it. The lines are the script's.
const PLACES = { cpu: 'left', graphics: 'left', card: 'left', port: 'left', nvme: 'left', memory: 'right', drive: 'right' };
const AT = { cpu: 'cpu', graphics: 'igpu', card: 'slot', port: 'port', nvme: 'nvme', memory: 'ram', drive: 'sata' };
const PILL = { warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-400', error: 'bg-red-500/15 text-red-700 dark:text-red-400' };
const Pills = ({ s, end }) => {
  const list = pillsOf(s);
  return list.length > 0 && (
    <span className={`flex flex-wrap gap-1 ${end ? 'justify-end' : ''}`}>
      {list.map((x) => <span key={x.label} className={`px-1.5 py-px rounded-md text-[11px] leading-4 font-medium tabular-nums whitespace-nowrap ${PILL[stateWord(x.tone)] || 'bg-gray-500/10 text-gray-700 dark:text-gray-200'}`}>{x.label}</span>)}
    </span>
  );
};
const Board = ({ p }) => {
  const parts = rows(p.items).map(([place, name, pills]) => ({ place: PLACES[place] ? place : 'card', name, pills }));
  const NAME = 'text-[13px] leading-5 font-medium text-gray-900 dark:text-white';
  const side = (which) => (
    <div className="flex flex-col justify-between gap-3 min-w-0 py-1">
      {Object.keys(PLACES).filter((k) => PLACES[k] === which && parts.some((x) => x.place === k)).map((k) => (
        <div key={k} className="flex flex-col gap-1.5 min-w-0">
          {parts.filter((x) => x.place === k).map((x, i) => (
            <div key={i} data-board-at={AT[k]} className={`relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${which === 'left' ? 'items-end text-right self-end' : 'items-start text-left self-start'}`}>
              <span className={`max-w-full line-clamp-2 break-words ${NAME}`}>{x.name}</span>
              <Pills s={x.pills} end={which === 'left'} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
  return (
    <div data-board className="@container min-w-0">
      <div data-board-wide className="w-full max-w-4xl mx-auto hidden @min-[36rem]:grid relative content-center gap-x-7 grid-cols-[minmax(0,1fr)_minmax(12rem,38%)_minmax(0,1fr)]">
        {side('left')}
        <div data-board-pic className="relative w-full aspect-square self-center"><BoardDrawing /></div>
        {side('right')}
        <svg data-board-lines className="absolute inset-0 w-full h-full pointer-events-none text-blue-500 dark:text-blue-400" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" aria-hidden="true" />
      </div>
      <div className="@min-[36rem]:hidden">
        <div className="w-full max-w-56 aspect-square mx-auto"><BoardDrawing /></div>
        <ul className="mt-3 divide-y divide-gray-200/70 dark:divide-white/[0.07]">
          {parts.map((x, i) => (
            <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5">
              <span className={`min-w-0 wrap-anywhere ${NAME}`}>{x.name}</span>
              <span className="ml-auto"><Pills s={x.pills} end /></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- tabs

const tabOf = (b) => ({ id: b.id, ...b.props });
// The buttons of a tab list: which panel each opens, in the file and on the
// canvas. Their look follows aria-selected.
const tabAttrs = (b, i, u) => ({
  type: 'button', role: 'tab', 'aria-selected': String(i === 0), 'aria-controls': `tab-${b.id}`, tabindex: i ? '-1' : undefined, 'data-tab-for': u.edit ? b.id : undefined,
});

// ---------------------------------------------------------------- dialogs

const saveFields = (word) => [
  text('save', word),
  icon('icon', 'Its icon'),
  text('message', 'Says when sent', { hint: 'In a toast at the foot of the screen; the dialog closes.' }),
  text('url', 'Send to', { group: 'backend', placeholder: '/api/users', hint: 'The fields in the dialog go there as JSON, by their names. Empty: nothing is sent.' }),
  choose('method', 'As', [['POST', 'POST (new)'], ['PUT', 'PUT (replace)'], ['PATCH', 'PATCH (change)']], { group: 'backend', show: (p) => p.url }),
];
const nameField = text('name', 'Name', { hint: 'A button with “Open a dialog” and this name opens it.' });
const X = ({ u }) => (
  <button type="button" data-dialog-close title={u.t('Close')} aria-label={u.t('Close')} className="shrink-0 p-1 -mr-1 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200/70 dark:hover:bg-white/10"><Icon icon="close" size={20} /></button>
);
// On the canvas a dialog stands open in the page, so it can be filled.
const Dialog = ({ p, u, wide, head, children, foot }) => {
  const Tag = u.edit ? 'section' : 'dialog';
  return (
    <Tag data-dialog={p.name || 'dialog'} aria-label={p.title || undefined} className={`oui-dialog-box ${u.edit ? 'oui-dialog-shown' : ''} ${wide ? 'oui-dialog-wide' : ''}`}>
      <form method="dialog" data-action={p.url || undefined} data-method={p.url ? p.method : undefined} data-success={p.message || undefined}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5">
          <h2 className="min-w-0 flex-1 text-base font-semibold text-gray-900 dark:text-white">{p.title}</h2>
          {head}
          <X u={u} />
        </div>
        {children}
        <div className="flex flex-wrap items-center justify-end gap-2 px-4 py-2.5 bg-black/[0.04] dark:bg-white/[0.04]">{foot}</div>
      </form>
    </Tag>
  );
};
const Glyph = ({ name }) => (name ? <Icon icon={name} size={16} /> : null);

// ---------------------------------------------------------------- menus

const COUNT = (n) => (Number(n) > 99 ? '99+' : n);
const timeItems = (s) => rows(s).map(([words, when, tone, detail]) => ({ text: words, when, tone: stateWord(tone) || 'info', detail }));

const FILE_NAMES = Object.keys(FILE_KINDS);
const FIGURE_COLOURS = { accent: 'bg-blue-500', green: 'bg-green-500', amber: 'bg-amber-500', violet: 'bg-violet-500', cyan: 'bg-cyan-500', grey: 'bg-gray-400' };
const SPARK_COLOURS = { accent: 'text-blue-500', green: 'text-green-500', amber: 'text-amber-500', red: 'text-red-500', violet: 'text-violet-500', cyan: 'text-cyan-500' };

const CHOICE = 'group/pick relative block min-w-0 p-3 rounded-xl border border-transparent bg-gray-100/80 dark:bg-white/5 cursor-pointer transition-colors hover:bg-gray-200/70 dark:hover:bg-white/10 has-checked:border-blue-400 dark:has-checked:border-blue-600 has-checked:bg-blue-50 dark:has-checked:bg-blue-900/20 has-focus-visible:ring-2 has-focus-visible:ring-blue-500';

const Item = ({ children, name }) => (
  <div className="min-w-0 flex flex-col items-center gap-1.5 text-center">{children}{name && <span className="max-w-full text-xs font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere">{name}</span>}</div>
);
const Under = ({ tone, children }) => <span className={`-mt-1 text-xs tabular-nums ${tone === 'error' ? 'text-red-600 dark:text-red-400' : tone === 'warning' ? 'text-amber-700 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400'}`}>{children}</span>;
const LINEUP = 'flex flex-wrap gap-x-6 gap-y-3';

const DEFS = {
  // ------------------------------------------------------------ cards
  statecard: {
    label: 'State', icon: 'shieldCheck', group: 'Cards',
    hint: 'The head of a page: how it is in one sentence, what is wrong, what puts it right',
    props: {
      state: 'ok', title: 'Everything is running', finding: '', so: '', note: 'Last checked 2 minutes ago', icon: '',
      rings: 'CPU | 12\nMemory | 41\nStorage | 63', source: '', field: '', refresh: '',
    },
    slots: { actions: ACTIONS, body: BODY('Drop figures under it', { optional: true }) },
    fields: [
      choose('state', 'State', [['ok', 'Fine'], ['warning', 'Needs a look'], ['error', 'Something failed'], ['busy', 'Busy'], ['unknown', 'Could not be read'], ['quiet', 'Nobody looks']]),
      text('title', 'The sentence', { hint: 'How it is, in plain words.' }),
      text('finding', 'What is wrong', { placeholder: 'Nothing', hint: 'The worst finding, in its colour.' }),
      text('so', 'What it means', { show: (p) => p.finding }),
      text('note', 'A line under it', { show: (p) => !p.finding }),
      icon('icon', 'Icon in place of the state’s'),
      area('rings', 'Rings', { mono: true, hint: 'Up to four, one a line: Label | percent | text in it | field.' }),
      ...readFields('Where it is in the answer. It takes state, title, finding and so, and each ring its own field.', 'status', '/api/status'),
    ],
    attrs: readAttrs,
    view: (p, u) => (
      <StateCard
        state={p.state} icon={p.icon || undefined} title={live(p, 'title', p.title)}
        finding={p.finding || p.source ? { text: live(p, 'finding', p.finding), so: live(p, 'so', p.so), tone: p.state === 'error' ? 'error' : 'warning' } : undefined}
        note={p.note}
        rings={rows(p.rings).slice(0, 4).map(([label, pct, value, key], i) => ({ key: key || `r${i}`, label, pct: num(pct), value: value || undefined, tone: num(pct) >= 95 ? 'text-red-500' : num(pct) >= 85 ? 'text-amber-500' : 'text-blue-500' }))}
        actions={u.has('actions') && <Actions />}
      >
        {u.has('body') && <Slot name="body" class="oui-stack" />}
      </StateCard>
    ),
    // A state read later brings its own glyph: each is there, one shown.
    after: (root, p) => {
      if (!p.source) return;
      if (!p.finding) {
        // Nothing wrong yet: a finding's edge would say otherwise.
        const look = { ok: 'ok', warning: 'warn', error: 'error', busy: 'busy', unknown: 'warn', quiet: 'stop' }[p.state];
        root.className = root.className.replace(/oui-state-(warn|error|ok|busy|stop)\b/, `oui-state-${look}`);
      }
      const tile = root.querySelector('.w-14');
      tile.dataset.look = p.state;
      if (p.icon) return;
      for (const s of ['ok', 'warning', 'error', 'busy', 'unknown', 'quiet']) {
        if (s === p.state) continue;
        const t = document.createElement('div');
        t.innerHTML = LOOKS(s);
        t.firstChild.dataset.look = s;
        t.firstChild.hidden = true;
        tile.before(t.firstChild);
      }
    },
  },
  sectioncard: {
    label: 'Section', icon: 'maximize', group: 'Cards',
    hint: 'A keyword, how it is at the right, and the picture under it',
    props: { title: 'Storage', note: '', tone: '', chips: '', state: '', stateSource: '', stateField: '', stateRefresh: '' },
    slots: { body: BODY('Drop a picture or figures'), actions: ACTIONS },
    fields: [
      text('title', 'Keyword'),
      text('note', 'Words at the right', { placeholder: 'None', hint: 'How it is, in one or two words.' }),
      choose('tone', 'Their colour', [['', 'Grey'], ['ok', 'Green'], ['warning', 'Amber'], ['error', 'Red']], { show: (p) => p.note }),
      text('chips', 'Facts beside the title', { placeholder: 'RAID 6; btrfs', hint: 'Split by ; and joined into one pill.' }),
      ...stateFields(),
    ],
    attrs: (p) => (p.state ? stateAttrs(p) : {}),
    view: (p, u) => (
      <SectionCard title={p.title} note={p.note || undefined} tone={p.tone || undefined} state={p.state === 'server' ? '' : p.state || undefined}
        chips={p.chips ? <Chips joined small items={chipItems(p.chips)} /> : undefined} actions={u.has('actions') && <Actions />}>
        <Slot name="body" class="oui-stack" />
      </SectionCard>
    ),
  },
  tabcard: {
    label: 'Tabbed card', icon: 'layers', group: 'Cards',
    hint: 'A card whose title band is its navigation',
    props: {},
    slots: { body: { accepts: ['tab'], empty: 'Drop tabs here' } },
    fields: [],
    view: (p, u) => {
      const tabs = u.blocks('body');
      return (
        <div className="panel rounded-2xl overflow-hidden">
          <div role="tablist" data-part-tabs className="grid bg-gray-200/50 dark:bg-gray-900/30" style={{ gridTemplateColumns: `repeat(${tabs.length || 1}, minmax(0, 1fr))` }}>
            {tabs.map((b, i) => {
              const t = tabOf(b);
              return (
                <button key={b.id} {...tabAttrs(b, i, u)} className={`group/tab relative px-4 py-3 max-sm:px-3 flex items-center gap-3 text-left min-w-0 transition-colors hover:bg-white/60 dark:hover:bg-white/5 aria-selected:bg-white/80 dark:aria-selected:bg-gray-800/80 ${i ? 'border-l border-gray-200/80 dark:border-gray-700/70' : ''}`}>
                  {t.icon && <IconTile icon={t.icon} className="max-sm:hidden opacity-70 group-aria-selected/tab:opacity-100" />}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold truncate text-gray-600 dark:text-gray-300 group-aria-selected/tab:text-gray-900 dark:group-aria-selected/tab:text-white">{t.label}</span>
                    {t.subtitle && <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{t.subtitle}</span>}
                  </span>
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400 opacity-0 group-aria-selected/tab:opacity-100" />
                </button>
              );
            })}
          </div>
          <Slot name="body" class="oui-tabs-panels p-4" />
        </div>
      );
    },
  },
  sidetabs: {
    label: 'Side tabs', icon: 'sidebarIcons', group: 'Cards',
    hint: 'A card with small tabs down its edge',
    props: { side: 'right' },
    slots: { body: { accepts: ['tab'], empty: 'Drop tabs here' } },
    fields: [choose('side', 'Tabs on the', [['right', 'Right'], ['left', 'Left']])],
    view: (p, u) => {
      const left = p.side === 'left';
      return (
        <div className={`flex max-sm:flex-col-reverse items-stretch ${left ? 'sm:flex-row-reverse' : ''}`}>
          <div className="panel rounded-2xl min-w-0 flex-1"><Slot name="body" class="oui-tabs-panels p-4" /></div>
          <div role="tablist" data-part-tabs aria-orientation="vertical" className="flex sm:flex-col gap-2 sm:gap-2.5 max-sm:px-4 sm:py-5">
            {u.blocks('body').map((b, i) => {
              const t = tabOf(b);
              return (
                <button key={b.id} {...tabAttrs(b, i, u)} title={t.label} aria-label={t.label}
                  className={`relative shrink-0 w-9 h-9 flex items-center justify-center transition-colors max-sm:rounded-t-xl ${left ? 'sm:rounded-l-xl' : 'sm:rounded-r-xl'} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white aria-selected:bg-white dark:aria-selected:bg-gray-800 aria-selected:text-blue-600 dark:aria-selected:text-blue-400`}>
                  <Icon icon={t.icon || 'layers'} size={16} />
                  {Number(t.count) > 0 && <span className="absolute -top-1 right-0 min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center bg-blue-500 text-on-accent">{COUNT(t.count)}</span>}
                </button>
              );
            })}
          </div>
        </div>
      );
    },
  },
  fold: {
    label: 'Fold', icon: 'chevronRight', group: 'Cards',
    hint: 'A part of a list folded away until it is wanted',
    props: { title: 'More', count: '3', badges: '', open: false },
    slots: { body: BODY('Drop what is folded away') },
    fields: [
      text('title', 'Caption'), text('count', 'How many it holds', { placeholder: 'None' }),
      text('badges', 'In sight while closed', { placeholder: '1 update = info', hint: 'Split by ; with a colour after =: success, warning, error or info.' }),
      toggle('open', 'Open at first'),
    ],
    view: (p, u) => (
      <details className="group/fold" open={p.open || u.edit}>
        <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center gap-1.5 px-1 py-1.5 rounded-lg cursor-pointer text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5">
          <Icon icon="chevronRight" size={14} className="shrink-0 transition-transform group-open/fold:rotate-90" />
          <span className="min-w-0 truncate">{p.title}</span>
          {p.count && <span className="font-normal tabular-nums">{p.count}</span>}
          {p.badges && <span className="ml-auto shrink-0 normal-case tracking-normal"><Chips items={chipItems(p.badges)} /></span>}
        </summary>
        <Slot name="body" class="oui-stack pt-2" />
      </details>
    ),
  },
  things: {
    label: 'Things', icon: 'list', group: 'Cards',
    hint: 'Machines, users, jobs: a picture, a name and a line each',
    props: { items: 'web-01 | server | 4 cores · 8 GB | ok | VM | \nnightly copy | backup | Failed at 02:10 | error | |', wide: false },
    fields: [
      area('items', 'Things', { rows: 6, mono: true, hint: `One a line: Name | icon | line under it | state | word at the right | opens. ${STATES_HINT} ${LINK_HINT}` }),
      toggle('wide', 'One a row', { hint: 'Off: as many beside each other as fit.' }),
    ],
    view: (p, u) => (
      <div className="grid content-start gap-2" style={{ gridTemplateColumns: p.wide ? 'minmax(0, 1fr)' : 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))' }}>
        {rows(p.items).map(([label, ic, note, state, word, opens], i) => {
          const st = stateWord(state);
          return (
            <ThingRow key={i} icon={ic || 'package'} label={label} note={note} tone={st === 'error' ? 'error' : st === 'warning' ? 'warning' : st === 'ok' ? 'on' : st === 'off' ? 'off' : 'plain'}
              noteTone={st === 'error' || st === 'warning' ? st : undefined} dim={st === 'off'} onClick={u.page(opens) ? () => {} : undefined}
              actions={word && <Chips small items={[{ label: word }]} />} />
          );
        })}
      </div>
    ),
    after: (root, p, u) => rows(p.items).forEach((r, i) => linkTo(root.children[i].querySelector('button'), u.page(r[5]))),
  },
  wired: {
    label: 'Wired tiles', icon: 'controller', group: 'Cards',
    hint: 'A controller with its drives, a switch with its devices: what hangs on what',
    props: {
      icon: 'controller', label: 'SATA controller', note: '4 drives',
      items: 'Disk 1 | hdd | ok | 8 TB · 31 °C\nDisk 2 | hdd | ok | 8 TB · 32 °C\nDisk 3 | hdd | ok | 8 TB · 31 °C\nDisk 4 | hdd | warn | 8 TB · 52 °C',
    },
    fields: [
      text('label', 'What they hang on'), text('note', 'A word beside it', { placeholder: 'None' }), icon(),
      area('items', 'Tiles', { rows: 6, mono: true, hint: 'One a line: Name | hdd, ssd or an icon | state | facts. The state is ok, warn, error, busy or off: the tile’s corner.' }),
    ],
    view: (p) => <Wired p={p} />,
  },
  volume: {
    label: 'Volume', icon: 'database', group: 'Cards',
    hint: 'How full it is, what it is made of, and whether a drive may fail',
    props: {
      title: 'data', chips: 'RAID 6; btrfs', state: 'ok', used: '56', free: '7 TB free', of: 'of 16 TB', safe: '2 drives may fail.', guarded: true, cacheWord: 'SSD cache',
      drives: 'Disk 1 | hdd | ok | 8 TB, 31 °C\nDisk 2 | hdd | ok | 8 TB, 32 °C\nDisk 3 | hdd | ok | 8 TB, 31 °C\nDisk 4 | hdd | ok | 8 TB, 33 °C\nSSD 1 | ssd | ok | 1 TB | cache',
      source: '', field: '', refresh: '', stateSource: '', stateField: '', stateRefresh: '',
    },
    slots: { actions: ACTIONS, body: BODY('Drop more under it', { optional: true }) },
    fields: [
      text('title', 'Name'), text('chips', 'Facts beside it', { placeholder: 'RAID 6; btrfs', hint: 'Split by ; and joined into one pill.' }),
      ...stateFields(),
      text('used', 'Percent used', { placeholder: '0–100' }), text('free', 'What is free'), text('of', 'Of how much'),
      area('drives', 'Drives', { rows: 6, mono: true, hint: DRIVES_HINT }),
      text('cacheWord', 'Word under the cache drives'),
      text('safe', 'What may fail', { placeholder: 'None' }), toggle('guarded', 'It is protected', { hint: 'A green shield before the line; off, a grey mark.' }),
      ...readFields('Where it is in the answer. It takes used (a percent), free and of.', 'volumes.data', '/api/storage'),
    ],
    attrs: (p) => ({ ...readAttrs(p), ...(p.state ? stateAttrs(p) : {}) }),
    view: (p, u) => {
      const pct = num(p.used);
      return (
        <SectionCard fill title={p.title} chips={p.chips ? <Chips joined small items={chipItems(p.chips)} /> : undefined} state={p.state === 'server' ? '' : p.state || undefined} actions={u.has('actions') && <Actions />}>
          <div className="flex-1 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="shrink-0 flex items-center gap-4">
              <div data-ring="used"><Ring size={92} pct={pct} value={pct == null ? '—' : `${Math.round(pct)}%`} tone={pct >= 95 ? 'text-red-500' : pct >= 85 ? 'text-amber-500' : 'text-blue-500'} /></div>
              <div>
                <div className="text-lg font-bold leading-tight text-gray-900 dark:text-white">{live(p, 'free', p.free)}</div>
                {p.of && <div className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{live(p, 'of', p.of)}</div>}
              </div>
            </div>
            <Drives list={drivesOf(p.drives)} word={p.cacheWord} label={p.title} end />
          </div>
          {p.safe && (
            <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-300">
              <span className={p.guarded ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}><Icon icon={p.guarded ? 'shieldCheck' : 'info'} size={14} /></span><span>{p.safe}</span>
            </p>
          )}
          {u.has('body') && <Slot name="body" class="oui-stack mt-3" />}
        </SectionCard>
      );
    },
  },
  empty: {
    label: 'Empty page', icon: 'folderOpen', group: 'Cards',
    hint: 'What a page shows before there is anything on it, with the first step',
    props: { drawing: 'folders', title: 'No backups yet', text: 'A backup keeps a second copy somewhere else.' },
    slots: { actions: ACTIONS },
    fields: [choose('drawing', 'Drawing', DRAWINGS.map((d) => [d, d])), text('title', 'What it says'), area('text', 'A line under it')],
    view: (p, u) => <div><Empty picture={<Drawing name={p.drawing} width={150} />} title={p.title} action={u.has('actions') && <Actions />}>{p.text}</Empty></div>,
  },
  dialog: {
    label: 'Dialog', icon: 'restoreWindow', group: 'Cards',
    hint: 'Opened by a button; its button at the bottom sends the fields in it',
    props: { name: 'dialog', title: 'New user', save: 'Save', icon: 'check', message: 'Saved.', url: '', method: 'POST' },
    slots: { body: BODY('Drop fields in the dialog', { rejects: ['form', 'dialog', 'stepdialog'] }) },
    fields: [nameField, text('title', 'Title'), ...saveFields('Button')],
    view: (p, u) => (
      <Dialog p={p} u={u} foot={<button type="submit" className="oui-btn oui-btn-primary"><Glyph name={p.icon} />{p.save || 'Save'}</button>}>
        <Slot name="body" class="oui-stack px-4 py-3" />
      </Dialog>
    ),
  },
  stepdialog: {
    label: 'Step dialog', icon: 'rocket', group: 'Cards',
    hint: 'Something set up in two to four steps, the last one an overview',
    props: { name: 'setup', title: 'New volume', save: 'Create', icon: 'check', message: 'Created.', url: '', method: 'POST' },
    slots: { body: { accepts: ['step'], empty: 'Drop steps here' } },
    fields: [nameField, text('title', 'Title'), ...saveFields('Button of the last step')],
    view: (p, u) => {
      const steps = u.blocks('body');
      return (
        <Dialog p={p} u={u} wide
          head={(
            <ol role="tablist" aria-label={u.t('Steps')} data-part-steps className="flex items-center gap-2 text-xs">
              {steps.map((b, i) => (
                <li key={b.id} role="presentation" className="flex items-center gap-2 max-sm:has-aria-[selected=false]:hidden">
                  <button {...tabAttrs(b, i, u)} className="group/step flex items-center gap-1.5 rounded-lg px-1 -mx-1 py-0.5 text-gray-500 dark:text-gray-400 aria-selected:text-gray-900 dark:aria-selected:text-white aria-selected:font-semibold">
                    <span className="w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold bg-gray-200 dark:bg-white/10 group-data-done/step:bg-green-600! group-data-done/step:text-white group-aria-selected/step:bg-blue-500! group-aria-selected/step:text-on-accent">{i + 1}</span>
                    <span className="whitespace-nowrap">{b.props.label}</span>
                  </button>
                  {i < steps.length - 1 && <span aria-hidden="true" className="w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden" />}
                </li>
              ))}
            </ol>
          )}
          foot={(
            <Fragment>
              <button type="button" data-step-back hidden className="oui-btn mr-auto"><Glyph name="chevronLeft" />{u.t('Back')}</button>
              <button type="button" data-step-next hidden={steps.length < 2} className="oui-btn oui-btn-primary"><Glyph name="chevronRight" />{u.t('Next')}</button>
              <button type="submit" hidden={steps.length > 1} className="oui-btn oui-btn-primary"><Glyph name={p.icon} />{p.save || 'Save'}</button>
            </Fragment>
          )}>
          <Slot name="body" class="oui-tabs-panels px-4 py-3" />
        </Dialog>
      );
    },
  },
  step: {
    label: 'Step', icon: 'chevronRight', group: 'Cards',
    hint: 'One step of a step dialog',
    onlyIn: 'stepdialog',
    props: { label: 'Step' },
    slots: { body: BODY('Drop what this step asks', { rejects: ['form', 'dialog', 'stepdialog'] }) },
    fields: [text('label', 'Name', { hint: 'One or two words, in the row of steps.' })],
    view: (p, u) => <div id={`tab-${u.id}`} role="group" aria-label={p.label || undefined} hidden={u.index > 0}><Slot name="body" class="oui-stack" /></div>,
  },
  review: {
    label: 'Overview list', icon: 'success', group: 'Cards',
    hint: 'What was chosen, each line with a pencil back to its step',
    props: { items: 'Name | data | 1\nProtection | RAID 6 | 2\nDrives | 4 × 8 TB | 1' },
    fields: [area('items', 'Lines', { rows: 5, mono: true, hint: 'One a line: Label | value | number of the step the pencil goes to. A value like {name} shows what was entered in the field of that name.' })],
    view: (p, u) => (
      <ReviewList editLabel={u.t('Change')} onEdit={() => {}} rows={rows(p.items).map(([label, value, step]) => {
        const field = /^\{([\w-]+)\}$/.exec(value || '');
        return { label, value: field ? <span data-entered={field[1]}>…</span> : value, step: num(step) == null ? undefined : num(step) };
      })} />
    ),
    after: (root, p) => {
      const steps = rows(p.items).map((r) => num(r[2])).filter((x) => x != null);
      root.querySelectorAll('button').forEach((b, i) => b.setAttribute('data-step-to', steps[i]));
    },
  },

  // ------------------------------------------------------------ pictures
  drives: {
    label: 'Drives', icon: 'hardDrive', group: 'Pictures',
    hint: 'Drives as pictures, each with its state; an SSD cache beside them',
    props: { items: 'Disk 1 | hdd | ok | 8 TB, 31 °C\nDisk 2 | hdd | error | 8 TB, 34 °C\nSSD 1 | ssd | ok | 1 TB | cache\nDisk 3 | hdd | free | 4 TB', cacheWord: 'SSD cache' },
    fields: [area('items', 'Drives', { rows: 6, mono: true, hint: DRIVES_HINT }), text('cacheWord', 'Word under the cache drives')],
    view: (p) => <Drives list={drivesOf(p.items)} word={p.cacheWord} />,
  },
  raidrow: {
    label: 'Drive layout', icon: 'layers', group: 'Pictures',
    hint: 'How data and protection are spread over drives',
    props: { drives: '4', kind: 'one', legend: true },
    fields: [
      text('drives', 'Drives'),
      choose('kind', 'Protection', [['none', 'None: data on all'], ['one', 'One drive may fail'], ['two', 'Two drives may fail'], ['pairs', 'Pairs'], ['mirror', 'Every drive the same'], ['chain', 'Joined end to end'], ['apart', 'Each on its own']]),
      toggle('legend', 'What the colours are'),
    ],
    view: (p, u) => {
      const how = { one: { parity: 1 }, two: { parity: 2 }, pairs: { copies: 2 }, mirror: { copies: 'all' }, chain: { how: 'chain' }, apart: { how: 'apart' } }[p.kind] || {};
      return <div className="space-y-2"><DriveRow drives={Math.max(1, Math.min(64, num(p.drives) || 1))} {...how} />{p.legend && <DriveLegend data={u.t('Your data')} safe={u.t('Protection')} />}</div>;
    },
  },
  board: {
    label: 'Mainboard', icon: 'cpu', group: 'Pictures',
    hint: 'What sits where in a computer, with its readings',
    props: {
      items: 'cpu | 8-core processor | 3.2 GHz; 48 °C\ngraphics | Built-in graphics | Standby\ncard | Network card 10 GbE | 10 Gb/s\nport | Network 2.5 GbE | 2.5 Gb/s\nnvme | NVMe SSD 1 TB | 41 °C\nmemory | DDR5 4800 | 32 GB\ndrive | Disk 1 | 8 TB; 31 °C\ndrive | Disk 2 | 8 TB; 55 °C = warn',
    },
    fields: [area('items', 'Devices', { rows: 8, mono: true, hint: `One a line: place | name | readings split by ; (a colour after =: warn or error). The place is ${Object.keys(PLACES).join(', ')}.` })],
    view: (p) => <Board p={p} />,
  },
  waymap: {
    label: 'Way map', icon: 'network', group: 'Pictures',
    hint: 'Who is connected with whom, read from left to right',
    props: {
      items: '1 | Internet | globe | connected\n2 | This server | server | 192.0.2.10 | | self\n3 | Laptop | monitor | 192.0.2.21\n3 | Phone | smartphone | 192.0.2.22\n3 | Printer | resources | not reachable | error',
      links: 'Internet > This server\nThis server > Laptop\nThis server > Phone\nThis server > Printer | error',
    },
    fields: [
      area('items', 'Points', { rows: 6, mono: true, hint: `One a line: column | name | icon | line under it | state | self. ${STATES_HINT} self marks this app.` }),
      area('links', 'Lines', { rows: 5, mono: true, hint: 'One a line: from > to | state. The state is ok, warn, error, busy or off (dashed).' }),
    ],
    view: (p) => {
      const pts = rows(p.items).map(([col, label, ic, detail, state, self]) => ({
        col: num(col) || 1, id: label, label, icon: ic || 'server', detail, state: stateWord(state), detailTone: ['warning', 'error'].includes(stateWord(state)) ? stateWord(state) : undefined, self: self === 'self',
      }));
      const cols = [...new Set(pts.map((x) => x.col))].sort((a, b) => a - b).map((n) => pts.filter((x) => x.col === n));
      return <div className="@container min-w-0"><WayMap columns={cols} /></div>;
    },
    after: (root, p) => {
      const map = root.firstElementChild;
      if (!map) return;
      map.setAttribute('data-way-links', JSON.stringify(rows(p.links).map(([ends, state]) => {
        const [from, to] = ends.split('>').map((x) => x.trim());
        return { from, to, state: stateWord(state) || 'ok' };
      }).filter((l) => l.from && l.to)));
    },
  },
  path: {
    label: 'Path', icon: 'link', group: 'Pictures',
    hint: 'Internet, router, this device: where a connection breaks',
    props: { items: 'Internet | globe | ok | connected\nRouter | router | ok | 192.0.2.1\nServer | server | ok | 192.0.2.10 | 2.5 Gb/s | self', hint: '', tone: 'warning' },
    fields: [
      area('items', 'Points', { rows: 5, mono: true, hint: `One a line: Name | icon | state | line under it | on the line before it | self. ${STATES_HINT} The state is also that of the line before the point.` }),
      text('hint', 'A sentence under it', { placeholder: 'None', hint: 'What to do where it breaks.' }),
      choose('tone', 'Its colour', [['', 'Grey'], ['warning', 'Amber'], ['error', 'Red']], { show: (p) => p.hint }),
    ],
    view: (p) => (
      <div className="@container min-w-0">
        <PathLine large points={rows(p.items).map(([label, ic, state, detail, note, self], i) => ({ id: `p${i}`, label, icon: ic || 'server', state: stateWord(state) || 'unknown', detail, note, self: self === 'self' }))} />
        {p.hint && <p className={`mt-2 text-center text-xs ${p.tone === 'error' ? 'text-red-600 dark:text-red-400' : p.tone === 'warning' ? 'text-amber-700 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400'}`}>{p.hint}</p>}
      </div>
    ),
  },
  apps: {
    label: 'App tiles', icon: 'apps', group: 'Pictures',
    hint: 'Apps as on a phone’s home screen',
    props: { items: 'Photos | image | ok\nMusic | music | ok\nBackup | backup | warn | Update\nChat | chat | off\nAdd | plus | add' },
    fields: [area('items', 'Apps', { rows: 6, mono: true, hint: `One a line: Name | icon or address of a picture | state | short note | opens. ${STATES_HINT} “add” is the dashed place for a new one. ${LINK_HINT}` })],
    view: (p, u) => (
      <div className="@container min-w-0"><AppGrid>
        {rows(p.items).map(([label, ic, state, note, opens], i) => {
          const pic = /[/.]/.test(ic || '');
          return <AppTile key={i} label={label} icon={pic ? undefined : ic || 'package'} image={pic ? ic : undefined} dashed={state === 'add'} state={stateWord(state)} note={note} noteTone="warning" onClick={u.page(opens) ? () => {} : undefined} />;
        })}
      </AppGrid></div>
    ),
    after: (root, p, u) => rows(p.items).forEach((r, i) => linkTo(root.firstElementChild.children[i], u.page(r[4]))),
  },
  machine: {
    label: 'Machine', icon: 'monitor', group: 'Pictures',
    hint: 'A machine as the screen it has, by its state',
    props: { state: 'run', os: '', name: '', width: '190' },
    fields: [
      choose('state', 'State', [['run', 'Running'], ['pause', 'Paused'], ['busy', 'Starting'], ['error', 'Failed'], ['off', 'Off']]),
      choose('os', 'On its screen', [['', 'Text'], ['windows', 'Windows'], ['linux', 'A prompt']], { show: (p) => p.state === 'run' }),
      text('name', 'Name under it', { placeholder: 'None' }),
      choose('width', 'Size', [['120', 'Small'], ['190', 'Medium'], ['260', 'Large']]),
    ],
    view: (p) => <Item name={p.name}><MachinePicture state={p.state} os={p.os} width={num(p.width) || 190} /></Item>,
  },
  graphics: {
    label: 'Graphics card', icon: 'gpu', group: 'Pictures',
    hint: 'A card with its fans, or graphics inside the processor',
    props: { kind: 'card', fans: '2', name: '', dim: false },
    fields: [
      choose('kind', 'It is', [['card', 'A card'], ['chip', 'Inside the processor']]),
      choose('fans', 'Fans', [['1', 'One'], ['2', 'Two']], { show: (p) => p.kind === 'card' }),
      text('name', 'Name under it', { placeholder: 'None' }), toggle('dim', 'Not in use'),
    ],
    view: (p) => <Item name={p.name}>{p.kind === 'chip' ? <ChipPicture dim={p.dim} /> : <CardPicture fans={p.fans === '1' ? 1 : 2} dim={p.dim} />}</Item>,
  },
  fans: {
    label: 'Fans', icon: 'fan', group: 'Pictures',
    hint: 'Fans that turn as fast as they do',
    props: { items: 'CPU | 1240\nFront | 820\nRear | 0 | error' },
    fields: [area('items', 'Fans', { mono: true, hint: 'One a line: Name | turns a minute | state. No figure: no reading. The state is ok, warn, error or off.' })],
    view: (p) => (
      <div className={LINEUP}>
        {rows(p.items).map(([name, rpm, state], i) => <Item key={i} name={name}><FanPicture rpm={rpm} state={stateWord(state)} /><span className="order-last"><Under tone={stateWord(state)}>{rpm ? `${rpm} rpm` : '—'}</Under></span></Item>)}
      </div>
    ),
  },
  thermos: {
    label: 'Thermometers', icon: 'thermometer', group: 'Pictures',
    hint: 'Temperatures, filled by how hot',
    props: { items: 'CPU | 48\nDrives | 34\nBoard | 71 | warn' },
    fields: [area('items', 'Temperatures', { mono: true, hint: 'One a line: Name | °C | state. No figure: no reading. The state is ok, warn or error.' })],
    view: (p) => (
      <div className={LINEUP}>
        {rows(p.items).map(([name, c, state], i) => (
          <div key={i} className="flex items-center gap-2">
            <ThermoPicture celsius={c} state={stateWord(state)} />
            <span><span className="block text-lg font-bold leading-tight tabular-nums text-gray-900 dark:text-white">{c ? `${c} °C` : '—'}</span><span className="block text-xs text-gray-500 dark:text-gray-400">{name}</span></span>
          </div>
        ))}
      </div>
    ),
  },
  drawing: {
    label: 'Drawing', icon: 'edit', group: 'Pictures',
    hint: 'A small line drawing that says what something does',
    props: { name: 'bridge', width: '120' },
    fields: [choose('name', 'Drawing', DRAWINGS.map((d) => [d, d])), choose('width', 'Size', [['84', 'Small'], ['120', 'Medium'], ['200', 'Large']])],
    view: (p) => <div><Drawing name={p.name} width={num(p.width) || 120} /></div>,
  },

  // ------------------------------------------------------------ data
  figures: {
    label: 'Figures', icon: 'trend', group: 'Data',
    hint: 'Several values in a row, large, their names under them',
    props: { items: 'Running | 4\nStopped | 1\nCores | 12 | of 16\nHottest | 61 °C | Disk 4 | warn', source: '', field: '', refresh: '' },
    fields: [area('items', 'Figures', { rows: 5, mono: true, hint: 'One a line: Name | value | second line | state | field. The state is ok, warn or error.' }), ...readRows('the fields')],
    attrs: readAttrs,
    view: (p) => <Figures items={rows(p.items).map(([label, value, sub, tone, key]) => ({ label, value: live(p, key, value), sub, tone: ({ ok: 'ok', warning: 'warn', error: 'bad' })[stateWord(tone)] }))} />,
  },
  facts: {
    label: 'Facts', icon: 'info', group: 'Data',
    hint: 'Exact values as name and value, in one or two columns',
    props: { title: '', items: 'Model | Example 4-bay\nIPv4 | 192.0.2.10\nMAC | 02:00:5e:00:53:01\nUptime | 12 days', source: '', field: '', refresh: '' },
    fields: [text('title', 'Heading', { placeholder: 'None' }), area('items', 'Facts', { rows: 5, mono: true, hint: 'One a line: Name | value | state | field. The state is warn or error.' }), ...readRows('the fields')],
    attrs: readAttrs,
    view: (p) => <Facts title={p.title || undefined} items={rows(p.items).map(([label, value, tone, key]) => [label, live(p, key, value), { tone: factTone(tone) }])} />,
  },
  facttile: {
    label: 'Fact tile', icon: 'cores', group: 'Data',
    hint: 'One value with its icon and short facts beside it',
    props: { icon: 'cpu', caption: 'Processor', value: '8 cores', pills: '3.2 GHz; 48 °C', source: '', field: '', refresh: '' },
    fields: [icon(), text('caption', 'Caption'), text('value', 'Value'), text('pills', 'Beside it', { placeholder: '3.2 GHz; 48 °C = warn', hint: 'Split by ; with a colour after =.' }), ...readFields('Which field holds the value, a.b for one inside another.', 'cpu.cores')],
    attrs: readAttrs,
    view: (p) => <FactTile icon={p.icon || 'info'} caption={p.caption} value={live(p, '.', p.value)} pills={p.pills ? chipItems(p.pills) : undefined} wrap />,
  },
  usage: {
    label: 'Usage', icon: 'memory', group: 'Data',
    hint: 'What a memory is made of: a bar and its figures',
    props: { total: '32', items: 'Used | 12.4 GB | 12.4 | accent | large\nCache | 9.1 GB | 9.1 | violet\nFree | 10.5 GB | | | large' },
    fields: [
      text('total', 'The whole bar', { hint: 'In the unit of the parts below.' }),
      area('items', 'Parts', { rows: 5, mono: true, hint: `One a line: Name | what it says | its share of the bar | colour | large. The colour is ${Object.keys(FIGURE_COLOURS).join(', ')}.` }),
    ],
    view: (p) => <UsageFigures total={num(p.total) || 0} items={rows(p.items).map(([label, words, value, tone, large], i) => ({ id: `u${i}`, label, text: words, value: num(value) || 0, tone: FIGURE_COLOURS[tone], large: large === 'large' }))} />,
  },
  shares: {
    label: 'Shares', icon: 'swap', group: 'Data',
    hint: 'A whole and who has how much of it',
    props: { total: '32', items: 'web-01 | 8 | 8 GB\ndb-01 | 12 | 12 GB', rest: 'Free | 12 GB' },
    fields: [
      text('total', 'The whole', { placeholder: 'The parts together' }),
      area('items', 'Parts', { rows: 5, mono: true, hint: 'One a line: Name | number | what it says.' }),
      text('rest', 'What is left', { placeholder: 'Free | 12 GB' }),
    ],
    view: (p) => {
      const [label, words] = String(p.rest || '').split('|').map((x) => x.trim());
      return <Shares total={num(p.total)} items={rows(p.items).map(([name, value, says], i) => ({ id: `s${i}`, label: name, value: num(value) || 0, text: says || value, hue: HUES[i % HUES.length] }))} rest={label ? { label, text: words } : undefined} />;
    },
  },
  capacity: {
    label: 'Capacity bar', icon: 'storage', group: 'Data',
    hint: 'What of the space is yours and what protects it',
    props: { items: 'Usable | 16 | 16 TB | use\nProtection | 16 | 16 TB | safe', note: '' },
    fields: [area('items', 'Parts', { mono: true, hint: 'One a line: Name | number | what it says | use, safe or idle.' }), text('note', 'A word after them', { placeholder: 'None' })],
    view: (p) => <CapacityBar note={p.note || undefined} parts={rows(p.items).map(([label, value, says, tone], i) => ({ id: `c${i}`, label, value: num(value) || 0, text: says || value, tone }))} />,
  },
  cores: {
    label: 'Core bars', icon: 'cores', group: 'Data',
    hint: 'The threads of a processor as bars',
    props: { items: 'P-cores | 34 12 71 8 22 95 14 40\nE-cores | 10 6 off 4' },
    fields: [area('items', 'Bars', { mono: true, hint: 'One group a line: Name | percents split by spaces. off is an empty frame.' })],
    view: (p) => {
      let n = 0;
      return <CoreBars cores={rows(p.items).flatMap((r) => (r.length > 1 ? r[1] : r[0]).split(/[\s,]+/).filter(Boolean).map((x) => ({ id: n++, kind: r.length > 1 ? r[0] : '', off: x === 'off', pct: num(x) })))} />;
    },
  },
  spark: {
    label: 'Trend line', icon: 'activity', group: 'Data',
    hint: 'How a value has moved, with the value beside it',
    props: { label: 'Received', value: '48 MB/s', items: 'accent | 4 6 5 9 12 10 18 26 22 31 44 40 48\ngreen | 2 3 2 4 4 5 7 6 9 8 11 10 12', height: '44' },
    fields: [
      text('label', 'Label', { placeholder: 'None' }), text('value', 'Value now', { placeholder: 'None' }),
      area('items', 'Lines', { mono: true, hint: `One a line: colour | readings split by spaces. The colour is ${Object.keys(SPARK_COLOURS).join(', ')}.` }),
      choose('height', 'Height', [['44', 'Low'], ['80', 'Medium'], ['140', 'Tall']]),
    ],
    view: (p) => {
      const series = rows(p.items).map(([tone, list], i) => ({ key: i, tone: SPARK_COLOURS[tone] || SPARK_COLOURS.accent, values: String(list || '').split(/[\s,]+/).filter(Boolean).map(num) }));
      return (
        <div className="min-w-0">
          {(p.label || p.value) && <div className="mb-1 flex items-baseline justify-between gap-3"><span className="text-xs text-gray-500 dark:text-gray-400">{p.label}</span><span className="text-sm font-semibold tabular-nums text-gray-900 dark:text-white">{p.value}</span></div>}
          <Spark series={series} height={num(p.height) || 44} points={Math.max(2, ...series.map((s) => s.values.length))} label={p.label || undefined} />
        </div>
      );
    },
  },
  levels: {
    label: 'Speed marks', icon: 'speedtest', group: 'Data',
    hint: 'How fast something is, as ++ to −−',
    props: { items: 'Read | 2\nWrite | -1', legend: false, lead: '' },
    fields: [area('items', 'Marks', { mono: true, hint: 'One a line: Name | from 2 (very fast) to -2 (slow).' }), toggle('legend', 'Explain the marks'), text('lead', 'Compared with', { show: (p) => p.legend, placeholder: 'Compared with one drive' })],
    view: (p, u) => {
      const words = ['very fast', 'fast', 'normal', 'slower', 'slow'].map(u.t);
      return <div className="space-y-2"><div><Levels words={words} items={rows(p.items).map(([label, l]) => ({ label, level: Math.max(-2, Math.min(2, Math.round(num(l) || 0))) }))} /></div>{p.legend && <LevelLegend words={words} lead={p.lead || undefined} />}</div>;
    },
  },
  timeline: {
    label: 'Timeline', icon: 'history', group: 'Data',
    hint: 'What happened, the newest first',
    props: { items: 'Backup finished | 10 min ago | ok | 42 GB copied\nPhotos updated | 1 h ago | info\nDisk 4 is warm | 3 h ago | warn' },
    fields: [area('items', 'Entries', { rows: 6, mono: true, hint: 'One a line: Words | when | state | second line. The state is ok, warn, error, off or info.' })],
    view: (p) => <Timeline items={timeItems(p.items)} />,
  },
  canlist: {
    label: 'Can and cannot', icon: 'check', group: 'Data',
    hint: 'What something can do, one line each',
    props: { items: 'yes | H.264 video | Plays everywhere | GPU\nno | AV1 video | | CPU, slower\nlook | Remote access | Needs a certificate |' },
    fields: [area('items', 'Lines', { rows: 5, mono: true, hint: 'One a line: yes, no, look or unknown | what | line under it | word at the right.' })],
    view: (p) => <CanList items={rows(p.items).map(([ok, label, note, word], i) => ({ id: `n${i}`, ok: ok === 'yes' ? true : ok === 'unknown' ? null : false, bad: ok === 'look', label, note, word }))} />,
  },
  files: {
    label: 'File list', icon: 'folder', group: 'Data',
    hint: 'A folder with its files, tinted by what they are',
    props: { items: 'Photos | folder | | Yesterday\nHandbook.pdf | pdf | 2.4 MB | 12 May\nHoliday.mp4 | video | 1.1 GB | 3 May' },
    fields: [area('items', 'Files', { rows: 6, mono: true, hint: `One a line: Name | kind | size | changed. The kind is ${FILE_NAMES.join(', ')}.` })],
    view: (p, u) => {
      const GRID = 'grid gap-x-4 items-center px-1 grid-cols-[minmax(0,1fr)_5rem] @md:grid-cols-[minmax(0,1fr)_5rem_7rem]';
      return (
        <div className="@container min-w-0">
          <div className={`${GRID} pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`}>
            <span className="pl-11">{u.t('Name')}</span><span className="text-right">{u.t('Size')}</span><span className="hidden @md:block">{u.t('Changed')}</span>
          </div>
          {rows(p.items).map(([name, kind, size, when], i) => {
            const k = FILE_KINDS[kind] || FILE_KINDS.other;
            return (
              <div key={i} className={`${GRID} py-1.5 text-sm border-b border-gray-100 dark:border-white/5`}>
                <span className="flex items-center gap-3 min-w-0"><span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${k.tone}`}><Icon icon={k.icon} size={16} /></span><span className="min-w-0 truncate text-gray-800 dark:text-gray-200">{name}</span></span>
                <span className="text-right tabular-nums text-gray-600 dark:text-gray-300">{size || '—'}</span>
                <span className="hidden @md:block truncate text-gray-500 dark:text-gray-400">{when || '—'}</span>
              </div>
            );
          })}
        </div>
      );
    },
  },
  copyfield: {
    label: 'Copy field', icon: 'copy', group: 'Data',
    hint: 'A value with a button that copies it',
    props: { label: 'Address', value: 'https://server.example' },
    fields: [text('label', 'Label'), text('value', 'Value')],
    view: (p, u) => <CopyField label={p.label} value={p.value || ' '} copyLabel={u.t('Copy')} />,
    after: (root, p, u) => {
      Object.assign(root.dataset, { copied: u.t('Copied'), copyFailed: u.t('Press Ctrl+C') });
      root.querySelectorAll('button').forEach((b) => b.setAttribute('data-copy', p.value));
    },
  },
  secret: {
    label: 'Covered value', icon: 'eye', group: 'Data',
    hint: 'A serial number or a key: dots until it is asked for',
    props: { label: 'Serial', value: 'EXAMPLE-0001' },
    fields: [text('label', 'Label'), text('value', 'Value', { hint: 'It is in the file as text: this keeps it off the screen, not out of the page.' })],
    view: (p, u) => (
      <div className="flex items-baseline justify-between gap-3 text-sm">
        {p.label && <span className="text-gray-600 dark:text-gray-400">{p.label}</span>}
        <span className="min-w-0 text-gray-900 dark:text-white"><Secret value={p.value || ' '} what={p.label} showLabel={u.t('Show')} hideLabel={u.t('Hide')} /></span>
      </div>
    ),
    after: (root, p, u) => Object.assign(root.querySelector('[data-secret]').dataset, { value: p.value, show: u.t('Show'), hide: u.t('Hide'), what: p.label || '' }),
  },

  // ------------------------------------------------------------ forms
  choicecards: {
    label: 'Choice cards', icon: 'success', group: 'Forms',
    hint: 'One of a few, each with a drawing and a sentence',
    props: {
      label: 'Kind of network', name: 'network', value: 'bridge', min: '180',
      items: 'bridge | At home | bridge | Reachable by every device | Recommended\nnat | Behind this server | nat | Goes out, nobody comes in\nisolated | On its own | isolated | Only among themselves',
    },
    fields: [
      text('label', 'Label'), text('name', 'Name', { hint: 'What the server gets it as.' }),
      area('items', 'Choices', { rows: 6, mono: true, hint: 'One a line: value | name | drawing | sentence | badge. The drawings are those of the “Drawing” element.' }),
      text('value', 'Picked at first', { hint: 'The value of a choice.' }),
      choose('min', 'Narrowest card', [['140', 'Small'], ['180', 'Medium'], ['260', 'Large']]),
    ],
    view: (p) => (
      <div role="radiogroup" aria-label={p.label || undefined}>
        {p.label && <div className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">{p.label}</div>}
        <div className="grid gap-2.5" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${num(p.min) || 180}px), 1fr))` }}>
          {rows(p.items).map(([value, title, drawing, words, badge]) => (
            <label key={value} className={CHOICE}>
              <input type="radio" name={p.name || undefined} value={value} defaultChecked={value === p.value} className="sr-only!" />
              {DRAWINGS.includes(drawing) && <span className="block mb-2 -ml-1"><Drawing name={drawing} /></span>}
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5"><span className="text-sm font-semibold text-gray-900 dark:text-white">{title || value}</span>{badge && <Chips small items={[{ label: badge, status: 'info' }]} />}</span>
              {words && <span className="mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-300">{words}</span>}
            </label>
          ))}
        </div>
      </div>
    ),
  },
  switchtile: {
    label: 'Switch tile', icon: 'power', group: 'Forms',
    hint: 'A thing that is on or off, with its picture',
    props: { icon: 'wifi', label: 'Wireless', note: 'Two devices are connected', name: 'wifi', checked: true },
    fields: [icon(), text('label', 'Name of the thing'), text('note', 'Line under it', { placeholder: 'None' }), text('name', 'Name', { hint: 'The server gets true or false.' }), toggle('checked', 'On at first')],
    view: (p) => (
      <label className="group/sw rounded-xl bg-gray-100/70 dark:bg-white/[0.04] p-3 min-w-0 flex items-center gap-3 cursor-pointer">
        <span className="grid place-items-center shrink-0 w-10 h-10 rounded-xl bg-gray-500/10 text-gray-500 dark:text-gray-400 group-has-checked/sw:bg-green-600/15 group-has-checked/sw:text-green-600 dark:group-has-checked/sw:text-green-400"><Icon icon={p.icon || 'power'} size={20} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-tight text-gray-900 dark:text-white">{p.label}</span>
          {p.note && <span className="mt-0.5 block text-xs font-normal text-gray-600 dark:text-gray-400">{p.note}</span>}
        </span>
        <input type="checkbox" className="oui-switch" name={p.name || undefined} defaultChecked={!!p.checked} />
      </label>
    ),
  },

  // ------------------------------------------------------------ actions
  menu: {
    label: '“…” menu', icon: 'more', group: 'Actions',
    hint: 'The actions that are not needed every day, behind one glyph',
    props: { label: 'More', icon: 'more', items: 'Rename | rename | | Renamed.\nCheck now | refresh | | The check has started.\nDelete | trash | danger | Deleted. | Delete this for good?' },
    fields: [
      text('label', 'Its name', { hint: 'The tooltip.' }), icon(),
      area('items', 'Entries', { rows: 5, mono: true, hint: `One a line: Words | icon | danger | says | asks first | opens. danger is red and stands last; ${LINK_HINT}` }),
    ],
    view: (p, u) => {
      const list = rows(p.items);
      const entry = ([words, ic, look, says, asks, opens], i) => (
        <button key={i} type="button" role="menuitem" className={`oui-menu-item ${look === 'danger' ? 'oui-menu-item-danger' : ''}`}
          data-goto={u.page(opens)} data-toast={u.page(opens) ? undefined : says || undefined} data-confirm={asks || undefined}><Glyph name={ic} /><span>{words}</span></button>
      );
      return (
        <details className="oui-menu oui-more">
          <summary title={p.label} aria-label={p.label} className="oui-btn oui-btn-icon"><Glyph name={p.icon || 'more'} /></summary>
          <div role="menu" className="oui-menu-panel">
            {list.filter((r) => r[2] !== 'danger').map(entry)}
            {list.some((r) => r[2] === 'danger') && list.some((r) => r[2] !== 'danger') && <hr className="oui-menu-rule" />}
            {list.filter((r) => r[2] === 'danger').map(entry)}
          </div>
        </details>
      );
    },
  },
  bell: {
    label: 'Bell', icon: 'bell', group: 'Actions',
    hint: 'What happened, behind the bell, with how many are new',
    props: { title: 'Notifications', count: '2', items: 'Backup finished | 10 min ago | ok\nDisk 4 is warm | 3 h ago | warn', all: '', opens: '' },
    fields: [
      text('title', 'Its name'), text('count', 'How many are new', { placeholder: 'None', hint: 'Gone once it has been opened.' }),
      area('items', 'Entries', { rows: 5, mono: true, hint: 'One a line: Words | when | state | second line. The state is ok, warn, error, off or info.' }),
      text('all', 'Button for all of them', { placeholder: 'None' }), text('opens', 'It opens', { placeholder: 'Name of a page', show: (p) => p.all }),
    ],
    view: (p, u) => (
      <details className="oui-menu oui-bell">
        <summary title={p.title} aria-label={p.title} className="oui-btn oui-btn-ghost oui-btn-icon relative">
          <Icon icon="bell" size={20} />
          {Number(p.count) > 0 && <span data-new className="absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center">{Number(p.count) > 9 ? '9+' : p.count}</span>}
        </summary>
        <div className="oui-menu-panel">
          <div className="flex items-center justify-between gap-2 pb-1.5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{p.title}</h2>
            {p.all && <button type="button" data-goto={u.page(p.opens)} className="oui-btn">{p.all}</button>}
          </div>
          <div className="max-h-[min(26rem,70dvh)] overflow-y-auto"><Timeline items={timeItems(p.items)} /></div>
        </div>
      </details>
    ),
  },
};

// The glyph of a state, as StateCard draws it: read from the library once.
const looks = {};
const LOOKS = (state) => {
  if (!looks[state]) looks[state] = copyOf(<StateCard state={state} title="" />).querySelector('.w-14').outerHTML;
  return looks[state];
};

// As the builder's elements: render() draws the part and names it and its
// settings on its element, so its markup alone can be imported again.
export const partAttrs = (type, props) => ({ 'data-oui-part': type, 'data-oui-props': JSON.stringify(props) });
export const PARTS = Object.fromEntries(Object.entries(DEFS).map(([type, { view, attrs, after, ...def }]) => [type, {
  ...def,
  part: true,
  render: (p, c) => {
    const u = {
      t: c.t, edit: c.edit, id: c.id, index: c.index, fieldId: c.fieldId, blocks: c.blocks, page: c.pageNamed,
      has: (slot) => c.edit || c.blocks(slot).length > 0,
    };
    return drawn(view(p, u), c, { ...(attrs ? attrs(p) : {}), ...partAttrs(type, p) }, after && ((root) => after(root, p, u)));
  },
}]));
