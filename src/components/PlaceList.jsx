import { h, Fragment } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import Button from './Button';
import Card from './Card';
import { MenuButton, useContextMenu } from './ContextMenu';
import { FILE_WORDS } from './FileView';
import { Icon } from '../icons';

// The places of a file browser, down its left side: what each is called, what
// is there to say about it, and its folders below it, opened level by level.
// Where the page is narrow a row of names to swipe through instead; the
// folders are in the list beside them there. From Ignis's Files page.
//
//   sections  [{ id, label, add: { label, run }, rows: [{ path, label, sub,
//             title, icon, pct, off, tree, menu }] }]
//             pct: how full it is, menu: (path) => items for a right-click
//   path      where the person is; the closest place above it is marked
//   folders   (path) => Promise<[{ path, label, more }]>, its folders
//   onGo(path), onError(text), tick: another value reads the open ones again
//   words     its words in another language (FILE_WORDS), add: the "+"'s

const under = (path, row) => path === row || String(path || '').startsWith(`${row}/`);

const PlaceList = ({ sections, path, folders, onGo, onError, tick, words, add = 'Add', className = '' }) => {
  const w = { ...FILE_WORDS, ...words };
  const [open, setOpen] = useState({});
  const [kids, setKids] = useState({});
  const { onContextMenu, onLongPress, contextMenu } = useContextMenu();

  const read = async (p) => {
    try {
      const list = await folders(p);
      setKids((k) => ({ ...k, [p]: list }));
    } catch (e) {
      setOpen((o) => ({ ...o, [p]: false }));
      if (onError) onError(e.message);
    }
  };
  const toggle = (p) => {
    if (!open[p]) read(p);
    setOpen((o) => ({ ...o, [p]: !o[p] }));
  };
  useEffect(() => { Object.keys(open).forEach((p) => open[p] && read(p)); }, [tick]);

  const rows = sections.flatMap((s) => s.rows);
  const here = rows.filter((r) => !r.off && under(path, r.path)).sort((a, b) => b.path.length - a.path.length)[0];
  const adds = sections.filter((s) => s.add);

  const node = (row, level, of) => {
    const isOpen = !!open[row.path];
    const on = row.path === path || (level === 0 && row === here && !isOpen);
    const menu = row.menu ? () => row.menu(row.path) : null;
    return (
      <Fragment key={row.path}>
        <div className={`relative flex items-center rounded-xl ${on ? 'bg-blue-500/12' : row.off ? '' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}
          style={{ paddingLeft: `${level * 0.8}rem` }}
          {...(menu ? { onContextMenu: onContextMenu(menu), ...onLongPress(menu) } : {})}>
          {row.tree
            ? (
              <button type="button" className="shrink-0 w-5 h-8 flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white"
                aria-expanded={isOpen ? 'true' : 'false'} aria-label={isOpen ? w.close(row.label) : w.open(row.label)} onClick={() => toggle(row.path)}>
                <Icon icon="chevronRight" size={13} className={`transition-transform ${isOpen ? 'rotate-90' : ''}`} />
              </button>
            )
            : <span className="shrink-0 w-5" />}
          <button type="button" disabled={row.off} title={row.title || row.path} aria-current={on ? 'true' : undefined}
            onClick={() => onGo(row.path)}
            onKeyDown={(e) => { if (row.tree && ((e.key === 'ArrowRight' && !isOpen) || (e.key === 'ArrowLeft' && isOpen))) { e.preventDefault(); toggle(row.path); } }}
            className={`flex-1 min-w-0 flex items-center gap-2.5 py-1.5 pr-2 text-left rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-default ${row.off ? 'opacity-50' : ''}`}>
            <Icon icon={row.icon || 'folder'} size={level ? 15 : 18} className={`shrink-0 ${level ? 'text-amber-600 dark:text-amber-400' : 'text-blue-600 dark:text-blue-400'}`} />
            <span className="flex-1 min-w-0">
              <span className={`block wrap-anywhere text-sm leading-tight ${level ? '' : 'font-medium'} text-gray-900 dark:text-white`}>{row.label}</span>
              {row.sub && <span className="block wrap-anywhere text-xs text-gray-500 dark:text-gray-400">{row.sub}</span>}
              {row.pct !== undefined && (
                <span className="block h-1 mt-1 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                  <span className={`block h-full rounded-full ${row.pct >= 95 ? 'bg-red-500' : row.pct >= 85 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${Math.max(0, Math.min(100, row.pct))}%` }} />
                </span>
              )}
            </span>
          </button>
        </div>
        {isOpen && (kids[row.path] || []).map((x) => node({ path: x.path, label: x.label, tree: x.more, menu: of.folderMenu }, level + 1, of))}
        {isOpen && kids[row.path] && kids[row.path].length === 0 && (
          <p className="text-xs text-gray-500 dark:text-gray-400 py-1" style={{ paddingLeft: `${level * 0.8 + 2.9}rem` }}>{w.none}</p>
        )}
      </Fragment>
    );
  };

  return (
    <div className={`min-w-0 ${className}`}>
      <Card flush overflow="visible" className="hidden @4xl:block self-start">
        <nav className="p-2.5 flex flex-col gap-3" aria-label={w.places}>
          {sections.filter((s) => s.rows.length || s.add).map((s) => (
            <div key={s.id} data-places={s.id}>
              {(s.label || s.add) && (
                <div className="flex items-center justify-between gap-2 pl-5 pr-1 min-h-7">
                  <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400">{s.label}</h3>
                  {s.add && (
                    <Button size="xs" variant="icon" title={s.add.label} aria-label={s.add.label} onClick={s.add.run}><Icon icon="plus" size={14} /></Button>
                  )}
                </div>
              )}
              {s.rows.map((r) => node(r, 0, s))}
            </div>
          ))}
        </nav>
      </Card>
      <div className="@4xl:hidden flex gap-2 overflow-x-auto scrollbar-thin pb-1" role="group" aria-label={w.places}>
        {rows.filter((r) => !r.off).map((r) => {
          const on = r === here;
          return (
            <button key={r.path} type="button" title={r.title || r.path} aria-current={on ? 'true' : undefined} onClick={() => onGo(r.path)}
              {...(r.menu ? { onContextMenu: onContextMenu(() => r.menu(r.path)), ...onLongPress(() => r.menu(r.path)) } : {})}
              ref={on ? (el) => { if (el && el.parentNode && !el.dataset.seen) { el.dataset.seen = '1'; el.parentNode.scrollLeft = Math.max(0, el.offsetLeft - 24); } } : undefined}
              className={`shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium ${on ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300' : 'panel text-gray-700 dark:text-gray-200'}`}>
              <Icon icon={r.icon || 'folder'} size={16} />{r.label}
            </button>
          );
        })}
        {adds.length === 1 && <Button variant="secondary" className="shrink-0 self-center" title={adds[0].add.label} aria-label={adds[0].add.label} onClick={adds[0].add.run}><Icon icon="plus" size={16} /></Button>}
        {adds.length > 1 && <span className="shrink-0 self-center"><MenuButton label={add} icon="plus" items={adds.map((s) => ({ label: s.add.label, onClick: s.add.run }))} /></span>}
      </div>
      {contextMenu}
    </div>
  );
};

export default PlaceList;
