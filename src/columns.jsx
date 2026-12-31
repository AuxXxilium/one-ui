import { h, Fragment, createContext } from 'preact';
import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon, ICONS } from './icons';
import { cornerIn } from './corners';
import { dotWord } from './components/StateDot';
import { toneClass } from './theme';
import { t, formatPercent } from './i18n';

// The columns layout, as Ignis has it since 2026-12-20 (like macOS System
// Settings and iPhone Settings):
//
//   [sidebar]  |  list  |  content
//
// - The sidebar (optional) lists an app's sections, each a glyph on a
//   neutral tile; on a tablet or a narrow window it is the glyphs alone.
// - The list is the open section's views as a grouped list with a short
//   status on the right, or its things (machines, containers) with a state
//   dot, a line of what each has and small rings. It is never collapsible:
//   hiding it hides the way around.
// - The content shows what is picked in the list.
// - Narrow (a phone, a small window): one column at a time, drilled into
//   like iPhone Settings, a back button naming the level before, Back and a
//   swipe from the left edge going up a level.
//
// Plain CSS (columns.css, `oui-` classes), so an app that does not use the
// Tailwind preset can use it too: it needs Preact, the accent variables
// (theme.js, or its own with the same names) and .dark on <html>.
//
//   import { ColumnsShell, GroupedList } from 'one-ui/columns';
//   import 'one-ui/columns.css';
//
// Nothing here is new to apps on the older layout (AppShell, Sidebar): they
// are unchanged.

// ---- the shell

const Ctx = createContext(null);

// { narrow, rail, view, show(view), back() } inside a ColumnsShell, or null.
export const useColumns = () => useContext(Ctx);

const LEVELS = ['side', 'list', 'main'];

// The shell's own width, not the screen's: an app in a window (DSM's, One
// UI's desktop) lays itself out for the window.
const useWidth = (ref) => {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1280));
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => setW(el.getBoundingClientRect().width || window.innerWidth);
    read();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', read);
      return () => window.removeEventListener('resize', read);
    }
    // In the next frame: WebKit reports a loop when the callback changes
    // layout in the same one.
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(read); });
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return w;
};

// The shell. `side` the sections (or nothing: two columns, the app itself
// being the section), `list` the second column, `children` the content.
// `narrowBelow` (px) one column at a time below it, `railBelow` the
// sidebar's glyphs alone below it. `start` the level a narrow shell opens
// on: 'list' (default) or 'main'. `sideTitle` / `listTitle` name the levels
// on the back buttons. `history`: each level drilled into is an entry in the
// browser's history, so Back goes up a level (off for a page that keeps its
// own history). `named`: the app's own header (or the window's title bar)
// already names the list, so the list shows no title of its own while the
// shell is wide, as beside a sections column with names (columns.css).
// `listTone` the list's colour where its groups name none: the open section's
// (theme.js TONES).
export const ColumnsShell = ({
  side, list, children, narrowBelow = 768, railBelow = 1100, rail: railChosen = false,
  start = 'list', sideTitle = '', listTitle = '', history = true, className = '', mainRef, mainClass = '', named = false, listTone,
}) => {
  const ref = useRef(null);
  const width = useWidth(ref);
  const narrow = width < narrowBelow;
  const rail = !!side && !narrow && (railChosen || width < railBelow);
  const top = side ? 'side' : 'list';
  const [view, setView] = useState(() => (start === 'main' ? 'main' : start === 'side' && side ? 'side' : top));
  const viewRef = useRef(view);
  viewRef.current = view;

  // Back from the content goes to the list; without a list (a section with a
  // single view) to the sections.
  const above = (v) => {
    if (v === 'main') return list ? 'list' : top;
    if (v === 'list') return top;
    return top;
  };

  useEffect(() => {
    if (!history) return undefined;
    const onPop = (e) => {
      const s = e && e.state && e.state.ouiCols;
      const v = s && LEVELS.indexOf(s) !== -1 ? s : top;
      viewRef.current = v;
      setView(v);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [history, top]);

  const show = (v) => {
    if (LEVELS.indexOf(v) === -1 || v === viewRef.current) return;
    if (history && narrow && LEVELS.indexOf(v) > LEVELS.indexOf(viewRef.current)) {
      try {
        const st = window.history.state || {};
        if (!st.ouiCols) window.history.replaceState({ ...st, ouiCols: viewRef.current }, '');
        window.history.pushState({ ...(window.history.state || {}), ouiCols: v, ouiFrom: true }, '');
      } catch (e) { /* no history here: the level changes in place */ }
    }
    // At once, not at the next render: a row and its page may both ask for
    // the same level in one click, which must stay one history entry.
    viewRef.current = v;
    setView(v);
  };
  const back = () => {
    const to = above(viewRef.current);
    let st = null;
    try { st = window.history.state; } catch (e) { st = null; }
    if (history && st && st.ouiFrom && st.ouiCols === viewRef.current) { window.history.back(); return; }
    viewRef.current = to;
    setView(to);
  };

  // A swipe right from the left edge goes up a level, as on an iPhone. Only
  // from the edge and only sideways, so a page's own swipes stay its own.
  const backRef = useRef(back);
  backRef.current = back;
  useEffect(() => {
    if (!narrow) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    let from = null;
    const down = (e) => {
      const p = e.touches && e.touches[0];
      const left = el.getBoundingClientRect().left;
      from = p && e.touches.length === 1 && p.clientX - left <= 28 && viewRef.current !== top ? { x: p.clientX, y: p.clientY } : null;
    };
    const up = (e) => {
      const p = e.changedTouches && e.changedTouches[0];
      if (!from || !p) return;
      const dx = p.clientX - from.x;
      const dy = Math.abs(p.clientY - from.y);
      from = null;
      if (dx >= 70 && dy <= 45) backRef.current();
    };
    el.addEventListener('touchstart', down, { passive: true });
    el.addEventListener('touchend', up, { passive: true });
    return () => { el.removeEventListener('touchstart', down); el.removeEventListener('touchend', up); };
  }, [narrow, top]);

  // Each level starts at its top.
  const mainEl = useRef(null);
  useEffect(() => { if (narrow && mainEl.current) mainEl.current.scrollTop = 0; }, [view, narrow]);

  const shown = narrow ? (view === 'list' && !list ? 'main' : view) : '';
  const backBtn = (label, onClick) => (
    <div className="oui-cols-back">
      <button type="button" className="oui-back-btn" onClick={onClick}>
        <Icon icon={ICONS.chevronLeft} size={18} />{label}
      </button>
    </div>
  );
  const ctx = { narrow, rail, view: narrow ? shown : 'all', show, back, width };
  return (
    <Ctx.Provider value={ctx}>
      <div
        ref={ref}
        className={`oui-cols ${className}`}
        data-narrow={narrow ? '1' : '0'}
        data-named={named ? '1' : undefined}
        data-view={shown || 'all'}
        data-list={list ? '1' : '0'}
      >
        {side && <aside className={`oui-cols-side${rail ? ' is-rail' : ''}`}>{side}</aside>}
        {list && (
          <div className={listTone ? `oui-cols-list ${toneClass(listTone)}` : 'oui-cols-list'}>
            {narrow && side && backBtn(sideTitle, back)}
            <div className="oui-cols-list-body">{list}</div>
          </div>
        )}
        <main
          ref={(el) => { mainEl.current = el; if (typeof mainRef === 'function') mainRef(el); else if (mainRef) mainRef.current = el; }}
          className={`oui-cols-main ${mainClass}`}
        >
          {narrow && (list || side) && backBtn(list ? listTitle : sideTitle, back)}
          {children}
        </main>
      </div>
    </Ctx.Provider>
  );
};

// ---- a list that comes from inside the page

// Where the page itself knows its list - its tabs, its machines - it hands
// the list out from inside (<ColumnContent>), and whoever holds the page puts
// it where the list goes: an app's own frame, or a window of the desktop
// (WindowColumns). From Ignis.
//
//   the page     <ColumnContent><GroupedList … /></ColumnContent>
//                draws nothing where it stands
//   the frame    const [slot] = useState(createColumnSlot);
//                const filled = useColumnFilled(slot);
//                <ColumnHost.Provider value={{ slot, … }}>
//                  {filled && <nav><ColumnSlot slot={slot} /></nav>}  {page}
//                </ColumnHost.Provider>
//
// useColumnHost() is what the frame provides (whatever it adds beside
// `slot`), or null where nobody takes a list: a page then shows its own tabs.
export const ColumnHost = createContext(null);
export const useColumnHost = () => {
  const host = useContext(ColumnHost);
  return host && host.slot ? host : null;
};

export const createColumnSlot = () => {
  let list = [];
  const subs = new Set();
  const tell = () => subs.forEach((fn) => fn());
  return {
    set: (key, node) => {
      const at = list.findIndex((x) => x.key === key);
      if (at === -1) list = [...list, { key, node }];
      else if (list[at].node === node) return;
      else list = list.map((x) => (x.key === key ? { key, node } : x));
      tell();
    },
    drop: (key) => { list = list.filter((x) => x.key !== key); tell(); },
    get: () => list,
    subscribe: (fn) => { subs.add(fn); return () => subs.delete(fn); },
  };
};

const useSlot = (slot, read) => {
  const [value, setValue] = useState(() => read(slot));
  useLayoutEffect(() => {
    const on = () => setValue(() => read(slot));
    on();
    return slot.subscribe(on);
  }, [slot]);
  return value;
};
const slotFilled = (slot) => slot.get().length > 0;
const slotList = (slot) => slot.get();
export const useColumnFilled = (slot) => useSlot(slot, slotFilled);
export const ColumnSlot = ({ slot }) => (
  <Fragment>{useSlot(slot, slotList).map((x) => <Fragment key={x.key}>{x.node}</Fragment>)}</Fragment>
);

let slotKeys = 0;
export const ColumnContent = ({ children }) => {
  const host = useColumnHost();
  const slot = host && host.slot;
  const key = useRef(0);
  if (!key.current) { slotKeys += 1; key.current = slotKeys; }
  useLayoutEffect(() => { if (slot) slot.set(key.current, children); });
  useLayoutEffect(() => (slot ? () => slot.drop(key.current) : undefined), [slot]);
  return null;
};

// A window's page with its list on the left inside the window, as the
// sections sit in an app's own frame: rows on the window's ground, no box, no
// dividers. By the window's width, not the screen's: from `wideAt` px the
// list with names, from `railAt` the glyphs alone (their names in the
// tooltip, a state dot on the tile's corner), below one level at a time with
// a back button. A page that hands out no list has the window to itself.
//
//   width     the window's, in px
//   page      { id, label, tone }: the list's name for a screen reader and on the
//             back button, and its section's colour; handed on to the page
//             (useColumnHost().page)
//   pageRef, pageClass   the scrolling page
//
// The host it provides: { slot, page, win: true, drill, show('list'|'main') };
// drill says one level at a time. The level is the window's own, never the
// address.
export const WindowColumns = ({ width, page, wideAt = 860, railAt = 600, pageRef, pageClass = '', children }) => {
  const [slot] = useState(createColumnSlot);
  const filled = useColumnFilled(slot);
  const [level, show] = useState('list');
  const size = width >= wideAt ? 'wide' : width >= railAt ? 'rail' : 'drill';
  const drill = size === 'drill';
  return (
    <ColumnHost.Provider value={{ slot, page, win: true, drill, show }}>
      <div className="oui-wcols" data-size={size} data-list={filled ? '1' : '0'} data-view={drill && filled ? level : 'all'}>
        <nav className={`oui-wcol scrollbar-thin ${toneClass(page && page.tone)}`} aria-label={page && page.label}>
          <ColumnSlot slot={slot} />
        </nav>
        <div ref={pageRef} className={`oui-win-page ${pageClass}`}>
          {drill && filled && (
            <div className="oui-wback">
              <button type="button" onClick={() => show('list')} className="oui-back-btn">
                <Icon icon={ICONS.chevronLeft} size={18} />{page && page.label}
              </button>
            </div>
          )}
          {children}
        </div>
      </div>
    </ColumnHost.Provider>
  );
};

// ---- glyphs, hues, dots, rings

// Muted hues for glyphs ("colourful but not too colourful"): the glyph alone
// coloured on a neutral tile; related entries share one.
export const HUES = ['blue', 'green', 'red', 'amber', 'violet', 'gray'];
export const hueClass = (hue) => `oui-hue-${HUES.indexOf(hue) !== -1 ? hue : 'gray'}`;

// A glyph on its neutral tile: `icon` a One UI glyph (name or element), or
// `children` an app's own (an <svg> or its Icon), or `html` markup: the
// app's own glyph markup only, never text from elsewhere.
export const GlyphTile = ({ icon, hue, size = 'md', html, children }) => (
  <span className={`oui-glyph-tile oui-glyph-${size} ${hueClass(hue)}`} aria-hidden="true">
    {html ? <span className="oui-glyph-html" dangerouslySetInnerHTML={{ __html: html }} />
      : children || (icon ? <Icon icon={icon} size={size === 'lg' ? 18 : 15} /> : null)}
  </span>
);

// A thing's state as a dot: run (green), pause (amber), error (red), busy
// (blue), stop (grey).
export const Dot = ({ state = 'stop', title }) => (
  <span className={`oui-dot oui-dot-${state}`} title={title} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : 'true'} />
);

// CPU or memory as a ring, its name and figure in the tooltip. A value not
// known (pct null: not measured yet, or never reported) is an empty grey
// ring, `note` saying why in the tooltip ("measuring …", "the guest
// reports no value"), so nothing jumps when the value comes.
// `variant`: 'small' (the ring alone, 20 px: a list's row), 'card' (26 px,
// its name and figure beside it, "–" while not known: a thing's card) or
// 'large' (fills its grid cell up to 7rem, the figure inside and the name
// under it: an overview). `format(pct)` writes the figure (the app's
// locale), default "12%".
const pctText = (p) => formatPercent(Math.round(p));
export const MiniRing = ({ pct, color = '#3b82f6', label = '', size, note = '', variant = 'small', format = pctText }) => {
  const r = 11;
  const c = 2 * Math.PI * r;
  const known = pct !== null && pct !== undefined && pct !== '' && Number.isFinite(Number(pct));
  const p = known ? Math.max(0, Math.min(100, Number(pct))) : 0;
  const figure = known ? format(Math.round(p)) : '–';
  const text = known ? `${label} ${figure}`.trim() : `${label}${label ? ': ' : ''}${note || '–'}`;
  const sw = variant === 'large' ? 2.5 : variant === 'card' ? 3.5 : 4;
  const svg = (props) => (
    <svg viewBox="0 0 28 28" aria-hidden="true" {...props}>
      <circle cx="14" cy="14" r={r} fill="none" stroke="rgb(148 163 184 / 0.25)" stroke-width={sw} />
      {known && (
        <circle cx="14" cy="14" r={r} fill="none" stroke={color} stroke-width={sw} stroke-linecap="round"
          stroke-dasharray={c} stroke-dashoffset={c * (1 - p / 100)} transform="rotate(-90 14 14)" />
      )}
    </svg>
  );
  const cls = `oui-ring oui-ring-${variant}${known ? '' : ' is-empty'}`;
  if (variant === 'large') {
    return (
      <span className={cls} title={text} aria-label={text} role="img">
        <span className="oui-ring-large-box">
          {svg({ className: 'oui-ring-large-svg' })}
          <b className="oui-ring-large-figure">{figure}</b>
        </span>
        <span className="oui-ring-large-label">{label}</span>
      </span>
    );
  }
  if (variant === 'card') {
    return (
      <span className={cls} title={text} aria-label={text} role="img">
        {svg({ width: size || 26, height: size || 26 })}
        <span>{label}<br /><b className="oui-ring-figure">{figure}</b></span>
      </span>
    );
  }
  return (
    <span className={cls} title={text} aria-label={text} role="img">
      {svg({ width: size || 20, height: size || 20 })}
    </span>
  );
};

// CPU and memory of a running thing as two rings, CPU left, RAM right (red
// when high). Always both while it runs (`running`, or either value known):
// a value not there yet or never is an empty grey ring with `cpuNote` /
// `memNote` in its tooltip (default: measuring …). A stopped thing: none.
// `variant` and `format` as MiniRing's; `className` replaces the pair's own
// (oui-rings, or oui-rings-card for cards).
export const UsageRings = ({
  cpu, mem, cpuLabel = 'CPU', memLabel = 'RAM', running, cpuNote = t('measuring …'), memNote = t('measuring …'),
  variant = 'small', format, className,
}) => {
  const has = (v) => v !== null && v !== undefined && v !== '' && !Number.isNaN(Number(v));
  if (running === false || (!running && !has(cpu) && !has(mem))) return null;
  return (
    <span className={className || (variant === 'card' ? 'oui-rings oui-rings-card' : 'oui-rings')}>
      <MiniRing variant={variant} format={format} pct={has(cpu) ? cpu : null} color={cpu > 85 ? '#ef4444' : '#3b82f6'} label={cpuLabel} note={cpuNote} />
      <MiniRing variant={variant} format={format} pct={has(mem) ? mem : null} color={mem > 90 ? '#ef4444' : '#a855f7'} label={memLabel} note={memNote} />
    </span>
  );
};

// The tint of a card with something wrong (corners.js): pause|warn amber,
// error red, '' for any other state.
export const stateEdge = (state) => (cornerIn(state) ? `oui-state-edge oui-state-${cornerIn(state)}` : '');

// ---- rows and lists

// Up and Down between the rows of a list, Home and End to its ends.
export const onListKeys = (e) => {
  // A short list may stand as a bar: left and right there as well.
  const bar = e.currentTarget.classList.contains('oui-col-bar');
  const key = bar && e.key === 'ArrowRight' ? 'ArrowDown' : bar && e.key === 'ArrowLeft' ? 'ArrowUp' : e.key;
  if (['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(key) === -1) return;
  const rows = [...e.currentTarget.querySelectorAll('[data-oui-row]')].filter((r) => r.offsetParent !== null);
  if (!rows.length) return;
  const i = rows.indexOf(document.activeElement);
  let n = i;
  if (key === 'ArrowDown') n = i < 0 ? 0 : Math.min(rows.length - 1, i + 1);
  if (key === 'ArrowUp') n = i < 0 ? 0 : Math.max(0, i - 1);
  if (e.key === 'Home') n = 0;
  if (e.key === 'End') n = rows.length - 1;
  e.preventDefault();
  rows[n].focus();
};

// The list's head: its name (large when narrow) and its controls (a "+").
export const ColumnHead = ({ title, children }) => (
  <div className="oui-col-head">
    <h2 className="oui-col-title">{title}</h2>
    {children && <div className="oui-col-head-end">{children}</div>}
  </div>
);

// One row: a glyph tile or a state dot, the name (and a line under it), a
// short status and anything else (rings) on the right, a chevron when
// narrow. `href` makes it a link (a middle click opens it elsewhere);
// otherwise a button. Picking it in a narrow shell goes to `next`: the
// content ('main', default), the list ('list', a row of the sections) or
// nowhere (null). `size` 'lg' the larger glyph tile (an app's sections);
// `external` a link that opens in a new tab, with its mark. `tone` the colour
// of the group it belongs to where the group or the list does not say
// (theme.js TONES); without any the accent. `state` warn or error: a dot
// after the name.
export const NavRow = ({
  href, selected, onPick, icon, glyph, html, hue, label, sub, status, title, end, dot, dotTitle, next = 'main',
  size, external = false, tone, state,
}) => {
  const cols = useColumns();
  const pick = (e) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || (e.button && e.button !== 0))) return;
    if (external) return;
    if (e) e.preventDefault();
    if (onPick) onPick();
    if (cols && cols.narrow && next) cols.show(next);
  };
  const inner = (
    <Fragment>
      {dot && <Dot state={dot} title={dotTitle} />}
      {(icon || glyph || html) && <GlyphTile icon={icon} html={html} hue={hue} size={size}>{glyph}</GlyphTile>}
      <span className="oui-col-text">
        <span className="oui-col-label">{label}</span>
        {sub && <span className="oui-col-sub">{sub}</span>}
      </span>
      {cornerIn(state) && !dot && <Dot state={cornerIn(state) === 'warn' ? 'pause' : 'error'} title={dotWord(cornerIn(state))} />}
      {status != null && status !== '' && <span className="oui-col-status">{status}</span>}
      {end}
      {external ? <Icon icon={ICONS.external} size={13} className="oui-col-ext" /> : <Icon icon={ICONS.chevronRight} size={14} className="oui-col-chev" />}
    </Fragment>
  );
  const common = {
    'data-oui-row': true,
    'aria-current': selected ? 'page' : undefined,
    title: title || undefined,
    // The row's hue for its selected mark (the corner's line).
    className: `oui-col-row${selected ? ' is-selected' : ''}${hue ? ` ${hueClass(hue)}` : ''}${tone ? ` ${toneClass(tone)}` : ''}`,
    onClick: pick,
  };
  return href ? <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} {...common}>{inner}</a> : <button type="button" {...common}>{inner}</button>;
};

// A group of rows on an inset ground, with an optional caption above (on a
// rail of glyphs alone a thin line in its place). `tone` the group's colour.
export const NavGroup = ({ label, tone, children }) => (
  <Fragment>
    {label && <div className="oui-col-caption">{label}</div>}
    <div className={tone ? `oui-col-group ${toneClass(tone)}` : 'oui-col-group'}>{children}</div>
  </Fragment>
);

// An app's or a section's views as the list: groups of rows
// ({ label?, tone?, items: [{ id, label, sub?, title?, status?, icon?, glyph?, html?, hue?, href? }] }),
// the one shown (`value`) marked. As the sections column: next="list".
//
// `bar`: a short list of fixed views (one group, at most BAR_MAX rows, nothing
// above or below it) may stand as a bar over the page instead of a column
// beside it, which gives the page the column's width (owner, 2026-12-23). The
// list only says so (.oui-col-bar); the frame that holds it lays it out, and
// a phone or a desktop window keeps the list.
export const BAR_MAX = 5;
const isShort = (groups) => {
  const shown = groups.filter((g) => g && g.items && g.items.length);
  return shown.length === 1 && !shown[0].label && shown[0].items.length <= BAR_MAX;
};
export const GroupedList = ({ groups, value, onPick, title, head, before, after, bar = false, next = 'main' }) => (
  <Fragment>
    {(title || head) && <ColumnHead title={title}>{head}</ColumnHead>}
    {before}
    <div onKeyDown={onListKeys} role="navigation" aria-label={title || undefined}
      className={bar && !head && !before && !after && isShort(groups) ? 'oui-col-bar' : undefined}>
      {groups.filter((g) => g && g.items && g.items.length).map((g, gi) => (
        <NavGroup key={g.label || gi} label={g.label} tone={g.tone}>
          {g.items.map((it) => (
            <NavRow
              key={it.id}
              href={it.href}
              selected={it.selected != null ? it.selected : it.id === value}
              onPick={() => (it.onPick ? it.onPick() : onPick && onPick(it.id))}
              icon={it.icon}
              glyph={it.glyph}
              html={it.html}
              hue={it.hue}
              label={it.label}
              sub={it.sub}
              status={it.status}
              title={it.title}
              end={it.end}
              dot={it.dot}
              tone={it.tone}
              state={it.state}
              next={next}
            />
          ))}
        </NavGroup>
      ))}
    </div>
    {after}
  </Fragment>
);

// A filter field for a long list, or a search. onKeyDown for Enter, Escape
// and the way into the list below.
export const ListFilter = ({ value, onInput, onKeyDown, placeholder = t('Filter'), label }) => (
  <div className="oui-col-search">
    <Icon icon={ICONS.search} size={15} />
    <input type="search" value={value} onInput={(e) => onInput(e.currentTarget.value)} onKeyDown={onKeyDown}
      placeholder={placeholder} aria-label={label || placeholder} />
  </div>
);

// Things that run (machines, containers) as the list: an "All" row first
// (the overview), each thing with its state dot, a line of what it has and
// its rings, a filter once the list is long, and the other views as rows of
// their own. rows: [{ id, name, sub, dot, dotTitle, end, title, href }];
// all: { label, icon, glyph, hue, count, selected, onPick, href };
// views: [{ id, label, icon, glyph, hue, status, selected, onPick, href }]
// or groups of them ({ label, tone, items }). `tone` the colour of "All" and
// the things.
export const ItemList = ({
  title, head, all, rows, selected, onPick, views, filterAt = 4, filterPlaceholder = t('Filter'), filterLabel, empty, tone,
}) => {
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLocaleLowerCase();
  const shown = q ? rows.filter((r) => `${r.name} ${r.sub || ''}`.toLocaleLowerCase().includes(q)) : rows;
  const viewGroups = !views || !views.length ? []
    : views[0] && views[0].items ? views : [{ items: views }];
  return (
    <Fragment>
      {(title || head) && <ColumnHead title={title}>{head}</ColumnHead>}
      {rows.length >= filterAt && (
        <ListFilter value={filter} onInput={setFilter} placeholder={filterPlaceholder} label={filterLabel} />
      )}
      <div onKeyDown={onListKeys} role="navigation" aria-label={title || undefined}>
        {all && (
          <NavGroup tone={tone}>
            <NavRow href={all.href} selected={all.selected} onPick={all.onPick} icon={all.icon} glyph={all.glyph}
              hue={all.hue || 'blue'} label={all.label} status={all.count} />
          </NavGroup>
        )}
        {shown.length > 0 && (
          <NavGroup tone={tone}>
            {shown.map((r) => (
              <NavRow key={r.id} href={r.href} selected={selected === r.id} onPick={() => onPick(r.id)}
                dot={r.dot || 'stop'} dotTitle={r.dotTitle} label={r.name} sub={r.sub} title={r.title} end={r.end}
                icon={r.icon} glyph={r.glyph} hue={r.hue} />
            ))}
          </NavGroup>
        )}
        {!shown.length && empty && <div className="oui-col-none">{empty}</div>}
        {viewGroups.map((g, gi) => (
          <NavGroup key={g.label || gi} label={g.label} tone={g.tone}>
            {g.items.map((v) => (
              <NavRow key={v.id} href={v.href} selected={!!v.selected} onPick={v.onPick} icon={v.icon} glyph={v.glyph}
                html={v.html} hue={v.hue || 'gray'} label={v.label} status={v.status} />
            ))}
          </NavGroup>
        ))}
      </div>
    </Fragment>
  );
};

// ---- the content of a thing

// The row above a thing's card: its views as tabs first (`tabs`, the app's
// own Segmented or similar), the page's controls (gear, "?") at the end.
export const DetailTop = ({ tabs, end }) => (
  <div className="oui-detail-top">
    <div className="oui-detail-tabs">{tabs}</div>
    {end && <div className="oui-detail-end">{end}</div>}
  </div>
);

// A thing's actions in one row under its card that never wraps; the app's
// own buttons as children. `useColumns().narrow` says when to show the
// glyphs alone (their names in the tooltip).
export const ActionRow = ({ children }) => (
  <div className="oui-action-row" data-keep-selection>{children}</div>
);
