import { h, Fragment } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import Button from './Button';
import { MenuButton, useContextMenu } from './ContextMenu';
import { formatBytes } from './StatsWidget';
import { Icon } from '../icons';
import { ownLocale, t, tn, tk, words as inLang } from '../i18n';

// One folder of a file browser, drawn: the bar with its actions, the address
// (PathBar), what is marked, and the entries as a list or as tiles. It knows
// nothing of where they come from, so every folder looks and works the same.
// From Ignis's Files page.
//
//   rows      [{ key, name, label, dir, kind, size, mtime, thumb, badge, warn,
//                badgeTip, tip, users, note, dim, link, path, by }]
//             kind: a key of FILE_KINDS, or of `kinds` ({ icon, tone })
//             users: [{ name, running }], who uses it; null where nobody can
//   columns   'plain', 'users' (type and who uses it) or 'bin' (where it was,
//             who deleted it)
//   selected  a Set of keys, onSelect(Set); `single`: one at a time; left out,
//             nothing is marked: a dialog where a click is the choice
//   onOpen    a click or Enter on a row; false: nothing opens it, it is marked
//   menuOf    (rows) => the menu's items for them; an item with `main` is
//             also a button in the bar that shows while something is marked,
//             `key` names the key that runs it (Delete, F2)
//   bgMenu    () => the folder's own menu, on the ground between the rows
//   onDrop    (DataTransfer, row|null): files dropped from the computer
//   actions, address, banner, empty     what stands in its bar, above and in
//             place of the entries
//   lookKey   where list or tiles is remembered
//   words     its words in another language (FILE_WORDS), locale: the dates'
//
// A click opens; the checkbox, Ctrl, Shift and Space mark; a right-click or
// a long press opens the menu and leaves the marks as they are: on a marked
// row it is for all the marked ones.

export const FILE_WORDS = {
  now: tk('Just now'), min: (n) => t('{n} min ago', { n }), hours: (n) => t('{n} h ago', { n }), yesterday: tk('Yesterday'), days: (n) => tn(n, '{n} day ago', '{n} days ago'),
  unused: tk('Not in use'), runs: (name) => t('{name} (running)', { name }), items: (n) => tn(n, '{n} item', '{n} items'), select: (name) => t('Select {name}', { name }),
  list: tk('List'), tiles: tk('Tiles'), view: tk('View'), marked: tk('Marked'), count: (n) => tn(n, '{n} marked', '{n} marked'), unmark: tk('Unmark all'),
  name: tk('Name'), type: tk('Type'), size: tk('Size'), modified: tk('Modified'), used: tk('Used by'), wasIn: tk('Was in'), by: tk('Deleted by'), deleted: tk('Deleted'),
  loading: tk('Loading'), empty: tk('This folder is empty.'),
  up: tk('Up one folder'), location: tk('Location'), search: tk('Search in this folder'),
  places: tk('Places'), open: (name) => t('Show the folders in {name}', { name }), close: (name) => t('Close {name}', { name }), none: tk('No folders here'),
};

// The tile a file's glyph sits on, tinted by what it is, so a folder, a
// picture and a disk are told apart before their names are read.
const VIOLET = 'bg-violet-500/12 text-violet-600 dark:text-violet-400';
const PLAIN = 'bg-black/5 text-gray-500 dark:bg-white/10 dark:text-gray-400';
export const FILE_KINDS = {
  folder: { icon: 'folder', tone: 'bg-amber-500/15 text-amber-600 dark:text-amber-400' },
  machine: { icon: 'monitor', tone: 'bg-sky-500/12 text-sky-600 dark:text-sky-400' },
  iso: { icon: 'disc', tone: VIOLET },
  disk: { icon: 'hardDrive', tone: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400' },
  box: { icon: 'package', tone: 'bg-blue-500/12 text-blue-600 dark:text-blue-400' },
  image: { icon: 'image', tone: VIOLET },
  video: { icon: 'film', tone: 'bg-pink-500/12 text-pink-600 dark:text-pink-400' },
  audio: { icon: 'music', tone: 'bg-teal-500/12 text-teal-600 dark:text-teal-400' },
  pdf: { icon: 'fileText', tone: 'bg-red-500/12 text-red-600 dark:text-red-400' },
  text: { icon: 'fileText', tone: 'bg-blue-500/12 text-blue-600 dark:text-blue-400' },
  doc: { icon: 'fileText', tone: 'bg-blue-500/12 text-blue-700 dark:text-blue-300' },
  sheet: { icon: 'fileText', tone: 'bg-green-500/12 text-green-700 dark:text-green-400' },
  slides: { icon: 'fileText', tone: 'bg-orange-500/12 text-orange-700 dark:text-orange-400' },
  archive: { icon: 'package', tone: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400' },
  other: { icon: 'file', tone: PLAIN },
};

const readLook = (key) => { try { return localStorage.getItem(key) === 'grid' ? 'grid' : 'list'; } catch (e) { return 'list'; } };

// When a file last changed, as a file manager says it: lately in words, else
// the date. `when` is seconds since the epoch, 0 for unknown.
export const modifiedLabel = (when, w = inLang(FILE_WORDS), locale) => {
  if (!when) return '\u2014';
  const s = Date.now() / 1000 - when;
  if (s < 60) return w.now;
  if (s < 3600) return w.min(Math.floor(s / 60));
  if (s < 86400) return w.hours(Math.floor(s / 3600));
  if (s < 2 * 86400) return w.yesterday;
  if (s < 7 * 86400) return w.days(Math.floor(s / 86400));
  const d = new Date(when * 1000);
  return d.toLocaleDateString(locale || ownLocale(), {
    day: 'numeric', month: 'short',
    ...(d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}),
  });
};

const fullDate = (when, locale) => (when ? new Date(when * 1000).toLocaleString(locale || ownLocale()) : undefined);

// Files from the computer over the page, not a row being dragged.
const hasFiles = (e) => !!(e.dataTransfer && Array.from(e.dataTransfer.types || []).indexOf('Files') !== -1);

// The columns by what the source has: `type` and `users` only where the
// entries carry them. Widths by the pane's own width, so a desktop window
// counts like a phone.
const GRID = 'grid gap-x-4 items-center grid-cols-[minmax(0,1fr)_5rem]';
const COLS = {
  plain: `${GRID} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem]`,
  users: `${GRID} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_8rem_6rem_8rem_9rem]`,
  bin: `${GRID} @xl:grid-cols-[minmax(0,1fr)_5rem_7rem] @4xl:grid-cols-[minmax(0,1fr)_minmax(0,14rem)_7rem_6rem_8rem]`,
};

const Badge = ({ children, warn, title }) => (
  <span title={title} className={`inline-flex max-w-full truncate px-1.5 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wide ${
    warn ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300' : 'bg-black/5 text-gray-600 dark:bg-white/10 dark:text-gray-300'}`}>
    {children}
  </span>
);

// Who uses a file: green while that machine runs, grey when it is stopped.
const UsedBy = ({ users, w }) => (users.length === 0 ? (
  <span className="text-gray-400 dark:text-gray-500">{w.unused}</span>
) : (
  <Fragment>
    <span
      className={'inline-flex items-center gap-1.5 min-w-0 px-2 py-0.5 rounded-full text-xs font-medium ' + (users[0].running
        ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'
        : 'bg-gray-100 text-gray-700 dark:bg-gray-700/60 dark:text-gray-300')}
      title={users.map((u) => (u.running ? w.runs(u.name) : u.name)).join(', ')}
    >
      <span className={'w-1.5 h-1.5 rounded-full shrink-0 ' + (users[0].running ? 'bg-green-500' : 'bg-gray-400')} />
      <span className="truncate">{users[0].name}</span>
    </span>
    {users.length > 1 && <span className="text-xs text-gray-500 dark:text-gray-400 shrink-0">+{users.length - 1}</span>}
  </Fragment>
));

const Thumb = ({ row, kinds, big }) => {
  const [bad, setBad] = useState(false);
  const kind = (kinds && kinds[row.kind]) || FILE_KINDS[row.kind] || FILE_KINDS.other;
  const size = big ? 'w-full h-24 rounded-t-xl' : 'w-8 h-8 rounded-lg';
  return (
    <span className={`relative shrink-0 overflow-hidden flex items-center justify-center ${size} ${kind.tone}`}>
      {row.thumb && !bad
        ? <img src={row.thumb} alt="" loading="lazy" className="w-full h-full object-cover" onError={() => setBad(true)} />
        : <Icon icon={kind.icon} size={big ? 34 : 16} />}
      {row.link && (
        <span className="absolute right-0 bottom-0 p-px rounded-tl bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          <Icon icon="link" size={big ? 15 : 10} />
        </span>
      )}
    </span>
  );
};

const NONE = new Set();

const FileView = ({
  actions, address, banner, rows, columns = 'plain', loading, error, empty, single = false,
  selected = NONE, onSelect, onOpen, menuOf, bgMenu, onDrop, defaultSort = 'name',
  kinds, lookKey = 'oui_files_look', words, locale, className = '',
}) => {
  const w = { ...inLang(FILE_WORDS), ...words };
  const [look, setLook] = useState(() => readLook(lookKey));
  const [sort, setSort] = useState({ key: defaultSort, dir: defaultSort === 'mtime' ? -1 : 1 });
  const [focus, setFocus] = useState(null);
  const [dropping, setDropping] = useState(false);
  const [dropKey, setDropKey] = useState('');
  const depth = useRef(0);
  const last = useRef(null);
  const listRef = useRef(null);
  const { onContextMenu, onLongPress, contextMenu } = useContextMenu();
  const pickLook = (v) => { setLook(v); try { localStorage.setItem(lookKey, v); } catch (e) { /* this visit only */ } };

  const by = (a, b) => {
    // Folders stay above files whatever the column.
    if (columns !== 'bin' && !!a.dir !== !!b.dir) return a.dir ? -1 : 1;
    let r = 0;
    if (sort.key === 'size') r = (a.size || 0) - (b.size || 0);
    else if (sort.key === 'mtime') r = (a.mtime || 0) - (b.mtime || 0);
    else if (sort.key === 'type') r = String(a.badge || a.note || '').localeCompare(String(b.badge || b.note || ''));
    if (r === 0) r = a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
    return r * sort.dir;
  };
  const list = [...rows].sort(by);
  const marked = list.filter((r) => selected.has(r.key));
  const sortBy = (key) => setSort(sort.key === key ? { key, dir: -sort.dir } : { key, dir: key === 'name' || key === 'type' ? 1 : -1 });

  // ---- marking
  const mark = (row, { range = false } = {}) => {
    if (!onSelect) return;
    if (single) { onSelect(selected.has(row.key) ? new Set() : new Set([row.key])); last.current = row.key; return; }
    const next = new Set(selected);
    const a = list.findIndex((r) => r.key === last.current);
    const b = list.indexOf(row);
    if (range && a !== -1) list.slice(Math.min(a, b), Math.max(a, b) + 1).forEach((r) => next.add(r.key));
    else if (next.has(row.key)) next.delete(row.key);
    else next.add(row.key);
    last.current = row.key;
    onSelect(next);
  };
  const itemsFor = (row) => (menuOf ? menuOf(selected.has(row.key) ? marked : [row]) : []);
  const runKey = (key, row) => {
    const it = itemsFor(row).find((x) => x && x.key === key && !x.disabled);
    if (it) it.onClick();
    return !!it;
  };
  const click = (row) => (ev) => {
    setFocus(row.key);
    if ((ev.target && ev.target.type === 'checkbox') || ev.ctrlKey || ev.metaKey || ev.shiftKey) { mark(row, { range: ev.shiftKey }); return; }
    // The second click of a double-click: the first one opened it already.
    if (ev.detail > 1) return;
    if (onOpen(row) === false) mark(row);
  };
  const keys = (row) => (ev) => {
    // From the row's checkbox too, where the focus is once it was ticked;
    // Space and Enter stay the checkbox's.
    const k = ev.key;
    if (ev.altKey || (ev.target !== ev.currentTarget && !(ev.target.type === 'checkbox' && k !== ' ' && k !== 'Enter'))) return;
    if (k === 'Enter') { ev.preventDefault(); if (onOpen(row) === false) mark(row); return; }
    if (k === ' ' || k === 'Spacebar') { ev.preventDefault(); mark(row); return; }
    if (k === 'Delete' || k === 'F2') { if (runKey(k, row)) ev.preventDefault(); return; }
    if (k === 'Escape' && onSelect && selected.size) { onSelect(new Set()); return; }
    if ((ev.ctrlKey || ev.metaKey) && k.toLowerCase() === 'a' && !single && onSelect) { ev.preventDefault(); onSelect(new Set(list.map((r) => r.key))); return; }
    const all = listRef.current ? [...listRef.current.querySelectorAll('[data-row]')] : [];
    const i = all.indexOf(ev.currentTarget);
    // In the tiles Up and Down go a line, Left and Right a tile.
    const step = look === 'grid' ? Math.max(1, all.filter((x) => x.offsetTop === all[0].offsetTop).length) : 1;
    const to = { ArrowDown: i + step, ArrowUp: i - step, Home: 0, End: all.length - 1, ...(look === 'grid' ? { ArrowRight: i + 1, ArrowLeft: i - 1 } : {}) }[k];
    if (to === undefined || !all.length) return;
    ev.preventDefault();
    const next = all[Math.max(0, Math.min(all.length - 1, to))];
    next.focus();
    next.scrollIntoView({ block: 'nearest' });
  };
  // The one row Tab stops at.
  const tabKey = list.some((r) => r.key === focus) ? focus : (list[0] && list[0].key);
  const rowProps = (row) => {
    const menu = () => [{ label: selected.has(row.key) && marked.length > 1 ? w.items(marked.length) : row.name, disabled: true, title: row.path }, 'separator', ...itemsFor(row)];
    return {
      key: row.key,
      'data-row': '',
      'data-drop': row.dir && onDrop ? row.key : undefined,
      tabIndex: row.key === tabKey ? 0 : -1,
      'aria-selected': selected.has(row.key) ? 'true' : 'false',
      title: row.tip,
      onFocus: () => setFocus(row.key),
      onClick: click(row),
      onKeyDown: keys(row),
      ...(menuOf ? { onContextMenu: onContextMenu(menu), ...onLongPress(menu) } : {}),
      style: { WebkitTouchCallout: 'none' },
    };
  };
  const box = (row, cls = '') => onSelect && (
    <input type="checkbox" tabIndex={-1} className={`shrink-0 ${cls}`} checked={selected.has(row.key)}
      aria-label={w.select(row.name)} onChange={() => {}} />
  );

  // ---- files dropped from the computer
  const drop = onDrop ? {
    onDragEnter: (e) => { if (!hasFiles(e)) return; e.preventDefault(); depth.current += 1; setDropping(true); },
    onDragOver: (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      const el = e.target && e.target.closest ? e.target.closest('[data-drop]') : null;
      const k = el ? el.getAttribute('data-drop') : '';
      if (k !== dropKey) setDropKey(k);
    },
    onDragLeave: (e) => {
      if (!hasFiles(e)) return;
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) { setDropping(false); setDropKey(''); }
    },
    onDrop: (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth.current = 0;
      setDropping(false);
      setDropKey('');
      const el = e.target && e.target.closest ? e.target.closest('[data-drop]') : null;
      onDrop(e.dataTransfer, (el && list.find((r) => r.key === el.getAttribute('data-drop'))) || null);
    },
  } : {};
  // A folder left while files hung over it.
  useEffect(() => { depth.current = 0; setDropping(false); setDropKey(''); }, [!!onDrop]);

  // ---- what is marked: its main actions as buttons, the rest behind "..."
  const chosen = marked.length && menuOf ? menuOf(marked).filter((x) => x && x !== 'separator') : [];
  const main = chosen.filter((x) => x.main);
  const rest = chosen.filter((x) => !x.main);

  const head = (key, label, cls = '') => (
    <button type="button" onClick={() => sortBy(key)}
      className={`${cls} hover:text-gray-900 dark:hover:text-white ${sort.key === key ? 'text-gray-900 dark:text-white' : ''}`}>
      {label}{sort.key === key ? (sort.dir > 0 ? ' ↑' : ' ↓') : ''}
    </button>
  );
  const lookButton = (v, icon, label) => (
    <button type="button" aria-pressed={look === v ? 'true' : 'false'} title={label} aria-label={label} onClick={() => pickLook(v)}
      className={`p-1.5 rounded-lg transition-colors ${look === v ? 'bg-white dark:bg-white/15 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>
      <Icon icon={icon} size={16} />
    </button>
  );

  return (
    <div className={`@container relative min-w-0 flex flex-col ${className} ${dropping && !dropKey ? 'ring-2 ring-inset ring-blue-500 rounded-2xl' : ''}`} {...drop}>
      {/* One row: where, search, what can be done here. Narrow: they wrap. */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-white/10">
        <div className="flex-1 basis-full @2xl:basis-96 min-w-0">{address}</div>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {actions}
          <span className="inline-flex p-0.5 rounded-xl bg-black/5 dark:bg-white/10" role="group" aria-label={w.view}>
            {lookButton('list', 'list', w.list)}
            {lookButton('grid', 'apps', w.tiles)}
          </span>
        </div>
      </div>

      {banner}

      {marked.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-4 py-2 border-b border-gray-200 dark:border-white/10 bg-blue-500/8" role="toolbar" aria-label={w.marked}>
          <span className="text-sm font-semibold text-gray-900 dark:text-white mr-1">{w.count(marked.length)}</span>
          {main.map((x) => (
            <Button key={x.label} variant="secondary" keepLabel gap icon={x.icon} disabled={x.disabled} title={x.title} onClick={x.onClick}>{x.label}</Button>
          ))}
          {rest.length > 0 && <MenuButton items={rest} />}
          <Button variant="secondary" keepLabel gap icon="close" className="ml-auto" onClick={() => onSelect(new Set())}>{w.unmark}</Button>
        </div>
      )}

      {look === 'list' && list.length > 0 && (
        <div className={`${COLS[columns]} px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10`}>
          {head('name', w.name, `text-left ${onSelect ? 'pl-[4.5rem]' : 'pl-11'}`)}
          {columns === 'users' && head('type', w.type, 'hidden @4xl:block text-left')}
          {columns === 'bin' && head('type', w.wasIn, 'hidden @4xl:block text-left')}
          {columns === 'bin' && <span className="hidden @4xl:block">{w.by}</span>}
          {head('size', w.size, 'text-right')}
          {head('mtime', columns === 'bin' ? w.deleted : w.modified, 'hidden @xl:block text-left')}
          {columns === 'users' && <span className="hidden @4xl:block">{w.used}</span>}
        </div>
      )}

      <div ref={listRef} className="min-h-64 flex-1" onContextMenu={bgMenu ? onContextMenu(bgMenu) : undefined}>
        {error && <p className="text-sm text-red-600 dark:text-red-400 px-4 py-6">{error}</p>}
        {!error && loading && list.length === 0 && <p className="text-sm text-gray-500 dark:text-gray-400 px-4 py-6">{w.loading}</p>}
        {!error && !loading && list.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-14 text-center">
            {empty || <Fragment>
              <Icon icon="folderOpen" size={28} className="text-gray-400 dark:text-gray-500" />
              <p className="text-sm text-gray-700 dark:text-gray-300">{w.empty}</p>
            </Fragment>}
          </div>
        )}
        {look === 'list' && list.map((row) => {
          const on = selected.has(row.key);
          return (
            <div {...rowProps(row)}
              className={`${COLS[columns]} px-4 py-1.5 text-sm border-b border-gray-100 dark:border-white/5 cursor-pointer select-none transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                on ? 'bg-blue-500/10 dark:bg-blue-400/10 shadow-[inset_3px_0_0_0_rgb(var(--accent-500))]' : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
              }${row.dim ? ' opacity-50' : ''}${dropKey === row.key ? ' ring-2 ring-inset ring-blue-500' : ''}`}>
              <span className="flex items-center gap-3 min-w-0">
                {box(row)}
                <Thumb row={row} kinds={kinds} />
                <span className="min-w-0">
                  <span className={`block truncate ${on ? 'font-medium text-gray-900 dark:text-white' : 'text-gray-800 dark:text-gray-200'}`}>{row.label || row.name}</span>
                  {columns === 'users' && row.users && row.users.length > 0 && <span className="block truncate text-xs text-gray-500 dark:text-gray-400 @4xl:hidden">{w.used} {row.users.map((u) => u.name).join(', ')}</span>}
                  {row.note && <span className={`block truncate text-xs text-gray-500 dark:text-gray-400 ${columns === 'bin' ? '@4xl:hidden' : ''}`}>{row.note}</span>}
                </span>
              </span>
              {columns === 'users' && <span className="hidden @4xl:block min-w-0">{row.badge && <Badge warn={row.warn} title={row.badgeTip}>{row.badge}</Badge>}</span>}
              {columns === 'bin' && <span className="hidden @4xl:block truncate text-gray-500 dark:text-gray-400" title={row.note}>{row.note}</span>}
              {columns === 'bin' && <span className="hidden @4xl:block truncate text-gray-500 dark:text-gray-400">{row.by}</span>}
              <span className="text-right tabular-nums text-gray-600 dark:text-gray-300">{row.dir && !row.size ? '—' : formatBytes(row.size || 0)}</span>
              <span className="hidden @xl:block truncate text-gray-500 dark:text-gray-400" title={fullDate(row.mtime, locale)}>{modifiedLabel(row.mtime, w, locale)}</span>
              {columns === 'users' && (
                <span className="hidden @4xl:flex items-center gap-1.5 min-w-0">
                  {row.users ? <UsedBy users={row.users} w={w} /> : <span className="text-gray-400 dark:text-gray-500">—</span>}
                </span>
              )}
            </div>
          );
        })}
        {look === 'grid' && list.length > 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 p-4">
            {list.map((row) => {
              const on = selected.has(row.key);
              return (
                <div {...rowProps(row)}
                  className={`group relative rounded-xl cursor-pointer select-none outline-none bg-black/[0.03] dark:bg-white/5 hover:bg-black/[0.06] dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    on || dropKey === row.key ? 'ring-2 ring-blue-500' : ''}${row.dim ? ' opacity-50' : ''}`}>
                  {box(row, `absolute z-10 top-2 left-2 ${selected.size ? '' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'}`)}
                  <Thumb row={row} kinds={kinds} big />
                  <span className="block px-2.5 py-2 min-w-0">
                    <span className="block text-xs font-semibold wrap-anywhere text-gray-900 dark:text-white">{row.label || row.name}</span>
                    {row.users && row.users.length > 0 && <span className="block text-[11px] wrap-anywhere text-gray-500 dark:text-gray-400">{w.used} {row.users.map((u) => u.name).join(', ')}</span>}
                    <span className="block truncate text-[11px] text-gray-500 dark:text-gray-400">{row.dir && !row.size ? modifiedLabel(row.mtime, w, locale) : formatBytes(row.size || 0)}</span>
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {contextMenu}
    </div>
  );
};

// The address line of a folder view: up, the address as steps, and a search,
// in one line; it wraps when narrow. The steps are named for people, the real
// path is on hover.
//
//   path, parent       where the view is, and its parent (null at the top)
//   crumbs             [{ label, path }], the first one the place itself
//   onNavigate(path)   go there
//   locations          [{ path, label }]: the first step chooses between them
//   filter, onFilter   the search box, when the view has one; onSearch(text):
//                      Enter in it
export const PathBar = ({ path, parent, onNavigate, locations = [], filter, onFilter, onSearch, placeholder, crumbs, words, className = '' }) => {
  const w = { ...inLang(FILE_WORDS), ...words };
  const root = crumbs[0];
  const places = locations.filter((l) => l && l.path);
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <Button variant="secondary" disabled={parent === null || parent === undefined} onClick={() => onNavigate(parent)}
        title={w.up} aria-label={w.up} className="px-2! min-h-9">
        <Icon icon="arrowUp" size={16} />
      </Button>

      <div
        className="flex-1 min-w-56 flex items-center gap-0.5 min-h-9 px-1.5 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 overflow-x-auto scrollbar-thin"
        title={path}
      >
        {places.length > 1 ? (
          <select
            className="shrink-0 max-w-48 truncate bg-transparent rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none cursor-pointer"
            value={places.some((l) => l.path === root.path) ? root.path : ''}
            onChange={(e) => e.target.value && onNavigate(e.target.value)}
            aria-label={w.location}
          >
            {!places.some((l) => l.path === root.path) && <option value="">{root.label}</option>}
            {places.map((l) => <option key={l.path} value={l.path}>{l.label}</option>)}
          </select>
        ) : (
          <button
            type="button"
            className="shrink-0 rounded-md px-1.5 py-0.5 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => onNavigate(root.path)}
          >
            {root.label}
          </button>
        )}
        {crumbs.slice(1).map((c, i, rest) => (
          <Fragment key={c.path}>
            <Icon icon="chevronRight" size={14} className="shrink-0 text-gray-400" />
            <button
              type="button"
              className={`shrink-0 rounded-md px-1.5 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                i === rest.length - 1 ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'
              }`}
              onClick={() => onNavigate(c.path)}
            >
              {c.label}
            </button>
          </Fragment>
        ))}
      </div>

      {onFilter && (
        <div className="relative w-full sm:w-56">
          <Icon icon="search" size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            className="w-full min-h-9 pl-8 pr-2 py-1 rounded-lg text-sm bg-white dark:bg-gray-900/50 ring-1 ring-gray-300 dark:ring-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filter}
            placeholder={placeholder || w.search}
            onInput={(e) => onFilter(e.target.value)}
            onKeyDown={onSearch ? (e) => { if (e.key === 'Enter') onSearch(e.target.value); } : undefined}
            aria-label={placeholder || w.search}
          />
        </div>
      )}
    </div>
  );
};

export default FileView;
