import { h, Fragment } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import { Icon } from '../../icons';
import { useDismiss } from '../AccountMenu';
import { APP_MIME } from './state';
import TopBar from '../TopBar';
import { Clock, dropGap } from '../Clock';

// The bar across the top of the desktop: a launcher with every page of the
// app, the open windows as pills - the one in front lifted out in white, as
// the sidebar marks the current page, a minimised one just its label - the
// app's own controls (`tray`: the account menu, notifications), a clock that
// opens a calendar, and Show desktop at the end. Solid or glass with the rest
// of the app (.oui-bar in one-ui.css).

// The pages with no section first, then each section in the order it first
// appears, as the sidebar groups them.
const groupApps = (apps, label) => {
  const groups = [];
  const loose = apps.filter((a) => !a.section);
  if (loose.length) groups.push({ name: '', label, apps: loose });
  apps.forEach((a) => {
    if (!a.section) return;
    let g = groups.find((x) => x.name === a.section);
    if (!g) { g = { name: a.section, label: a.sectionLabel || a.section, apps: [] }; groups.push(g); }
    g.apps.push(a);
  });
  return groups;
};

// An app's glyph unless the app hands in its own (Desktop's `glyph`).
export const drawIcon = (app, size) => <Icon icon={app.icon} size={size} />;
// Its tile: in the accent, or in the app's own colour.
export const tileClass = (app) => (app.color ? 'text-white' : 'bg-linear-to-br from-blue-400 to-blue-600 text-on-accent');
export const tileStyle = (app, glow) => (app.color ? {
  background: `linear-gradient(135deg, ${app.color}b3, ${app.color})`,
  ...(glow ? { boxShadow: `0 4px 10px -3px ${app.color}66` } : {}),
} : undefined);

// The launcher: every page, searchable, as tiles, grouped as the sidebar
// groups them (an `unlisted` one only when searched for). Right-click a tile for the app's menu; drag one out onto the
// desktop to put it there.
const Launcher = ({ apps, text, glyph, onOpen, onContextMenu, appMenu, onClose, footer, gap = 8 }) => {
  const [q, setQ] = useState('');
  const input = useRef(null);
  useEffect(() => { if (input.current) input.current.focus(); }, []);
  const needle = q.trim().toLowerCase();
  const hits = needle
    ? apps.filter((a) => `${a.label} ${a.words || ''} ${a.subtitle || ''} ${a.sectionLabel || a.section || ''}`.toLowerCase().includes(needle))
    : apps.filter((a) => !a.unlisted);
  const groups = needle ? [{ name: 'results', label: text.results, apps: hits }] : groupApps(hits, text.apps);

  const tile = (app) => (
    <button
      key={app.id}
      type="button"
      onClick={() => onOpen(app.id)}
      onContextMenu={app.href ? undefined : onContextMenu(appMenu(app.id, 'launcher'))}
      draggable={!app.href}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'copyMove';
        e.dataTransfer.setData(APP_MIME, app.id);
        e.dataTransfer.setData('text/plain', app.label);
        // Closed as the drag starts, so the desktop under it takes the drop.
        setTimeout(onClose, 0);
      }}
      title={app.subtitle || app.label}
      className="group flex flex-col items-center gap-1.5 p-2 rounded-xl text-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
    >
      <span className={`relative w-11 h-11 rounded-2xl ${tileClass(app)} shadow-md shadow-blue-500/20 flex items-center justify-center transition-transform group-hover:scale-105`} style={tileStyle(app, true)}>
        {glyph(app, 22)}
        {app.href && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-800 text-[9px] leading-4 text-gray-500 dark:text-gray-300 shadow-sm" aria-hidden="true">↗</span>}
      </span>
      <span className="text-xs font-medium text-gray-800 dark:text-gray-100 leading-tight line-clamp-2">{app.label}</span>
    </button>
  );

  return (
    <div className="absolute left-0 top-full w-[min(36rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-3 z-50" style={{ marginTop: `${gap}px` }}>
      <div className="relative mb-2">
        <Icon icon="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          ref={input}
          type="search"
          value={q}
          onInput={(e) => setQ(e.currentTarget.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && hits.length) onOpen(hits[0].id); }}
          placeholder={text.search}
          aria-label={text.search}
          className="w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white border-0 focus:outline-hidden focus:ring-2 focus:ring-blue-500/50"
        />
      </div>
      <div className="max-h-[min(30rem,calc(100vh-10rem))] overflow-y-auto scrollbar-thin">
        {groups.map((g) => (
          <div key={g.name} className="pt-1">
            <div
              className={`px-2 pb-1 text-[11px] font-semibold uppercase tracking-widest ${g.apps[0]?.color ? 'opacity-80' : 'text-gray-400 dark:text-gray-500'}`}
              style={g.apps[0]?.color && g.name !== 'results' ? { color: g.apps[0].color } : undefined}
            >
              {g.label}
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">{g.apps.map(tile)}</div>
          </div>
        ))}
        {!hits.length && <p className="px-2 py-6 text-sm text-center text-gray-500 dark:text-gray-400">{text.noMatch}</p>}
      </div>
      {footer && <div className="mt-2 pt-2 px-2 border-t border-black/5 dark:border-white/10 text-xs text-gray-500 dark:text-gray-400">{footer}</div>}
    </div>
  );
};

const Taskbar = ({
  apps, wins, focusedId, title, logo, text, clock, onClockSettings,
  onOpen, onPill, onPillMenu, appMenu, onContextMenu, pinned, pinnedNames,
  onBarMenu, onClosePill, onShowDesktop, tray, footer, glyph = drawIcon, brand,
}) => {
  const [launcher, setLauncher] = useState(false);
  const [gap, setGap] = useState(8);
  const wrap = useRef(null);
  useDismiss(launcher, setLauncher, [wrap]);
  const byId = (id) => apps.find((x) => x.id === id);
  // A taskbar button's menu opens under the bar at the pointer's x, so it
  // never covers the button it is for.
  const belowBar = (handler) => (e) => {
    const bar = e.currentTarget.closest('header');
    handler({
      clientX: e.clientX,
      clientY: bar ? bar.getBoundingClientRect().bottom + 4 : e.clientY,
      preventDefault: () => e.preventDefault(),
      stopPropagation: () => e.stopPropagation(),
    });
  };

  // Pinned apps first, in the order they were pinned, open or not, then every
  // other open window in the order it was opened.
  const ids = (pinned || []).filter(byId).concat(wins.map((w) => w.id).filter((id) => (pinned || []).indexOf(id) === -1));

  const press = () => { setGap(dropGap(wrap.current)); setLauncher(!launcher); };
  const start = (
    <div ref={wrap} className="relative">
      {brand ? brand({ open: launcher, onClick: press, title: text.apps }) : (
        <button
          type="button"
          onClick={press}
          aria-haspopup="true"
          aria-expanded={launcher}
          title={text.apps}
          className={`flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl transition-colors ${launcher ? 'bg-black/5 dark:bg-white/10' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
        >
          {typeof logo === 'string' ? <img src={logo} alt="" className="h-7 w-7 rounded-lg" /> : logo}
          {title && <span className="hidden sm:block text-sm font-semibold text-gray-800 dark:text-white">{title}</span>}
          <Icon icon="apps" size={16} className="text-gray-500 dark:text-gray-400" />
        </button>
      )}
      {launcher && (
        <Launcher
          apps={apps}
          text={text}
          glyph={glyph}
          appMenu={appMenu}
          onContextMenu={onContextMenu}
          onOpen={(id) => { setLauncher(false); onOpen(id); }}
          onClose={() => setLauncher(false)}
          footer={footer}
          gap={gap}
        />
      )}
    </div>
  );

  return (
    <TopBar
      start={start}
      onContextMenu={onBarMenu}
      end={(
        <Fragment>
          {tray}
          {clock && <Clock text={text} onSettings={onClockSettings} />}
          {onShowDesktop && (
            <button
              type="button"
              onClick={onShowDesktop}
              title={text.showDesktop}
              aria-label={text.showDesktop}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            >
              <Icon icon="showDesktop" size={18} />
            </button>
          )}
        </Fragment>
      )}
    >
      {ids.map((id) => {
        const app = byId(id);
        if (!app) return null;
        const w = wins.find((x) => x.id === id);
        const front = w && id === focusedId && !w.min;
        if (!w) {
          // Pinned and closed: its name dimmed, or its icon alone.
          return (
            <button
              key={id}
              type="button"
              onClick={() => onOpen(id)}
              onContextMenu={belowBar(onPillMenu(id))}
              title={app.label}
              aria-label={app.label}
              className={`shrink-0 rounded-lg flex items-center text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${
                pinnedNames ? 'gap-1.5 pl-1.5 pr-3 py-1 text-sm' : 'w-8 h-8 justify-center'
              }`}
            >
              {pinnedNames ? (
                <Fragment>
                  <span className="w-6 h-6 rounded-md flex items-center justify-center opacity-80">{glyph(app, 16)}</span>
                  <span className="max-w-[10rem] truncate text-gray-500 dark:text-gray-400">{app.label}</span>
                </Fragment>
              ) : glyph(app, 17)}
            </button>
          );
        }
        return (
          <button
            key={id}
            type="button"
            onClick={() => onPill(id)}
            onMouseDown={(e) => { if (e.button === 1) e.preventDefault(); }}
            onAuxClick={(e) => { if (e.button === 1) { e.preventDefault(); onClosePill(id); } }}
            onContextMenu={belowBar(onPillMenu(id))}
            title={text.closeHint(app.label)}
            className={`relative flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-lg shrink-0 text-sm transition-colors ${
              front
                ? 'panel shadow-sm text-gray-900 dark:text-white'
                : w.min
                  ? 'text-gray-500 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/10'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10'
            }`}
          >
            <span className={`w-6 h-6 rounded-md flex items-center justify-center ${front ? 'text-blue-600 dark:text-blue-400' : ''}`}>
              {glyph(app, 16)}
            </span>
            <span className="max-w-[10rem] truncate">{app.label}</span>
            {/* The running mark under an open app, the accent when in front. */}
            <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full ${front ? 'w-5 bg-blue-500' : 'w-2.5 bg-gray-400 dark:bg-gray-500'}`} />
          </button>
        );
      })}
    </TopBar>
  );
};

export default Taskbar;
