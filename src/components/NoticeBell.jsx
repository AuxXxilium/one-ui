import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { useDismiss } from './AccountMenu';
import Timeline from './Timeline';
import { Icon } from '../icons';
import { t, tn } from '../i18n';

// The bell in an app's header, and what happened lately behind it. One place
// on every page, instead of a list at the end of the overview.
//
//   items    Timeline's items, the newest first, each with
//            at      when it happened, in ms. Without one it is something that
//                    is so now (an update is there): new until it was seen once
//            counts  it is something for this person. Left out: a warning and an
//                    error count, the rest is only in the list
//   store    the name the last look is kept under, in this browser
//   onOpen   called when the list opens: read the latest
//   onAll    leads to the app's longer history; without it there is no button
//   empty, error, title, allLabel, newLabel (n) => text   its words
//
// The number is what is new since the last look. In a browser that never
// looked, only the last day counts, not years of history.
const DAY = 86400000;
const read = (store) => {
  try {
    const s = JSON.parse(localStorage.getItem(store));
    if (s && Number.isFinite(s.at)) return { at: s.at, ids: Array.isArray(s.ids) ? s.ids : [] };
  } catch (e) { /* none kept, or not readable */ }
  return { at: Date.now() - DAY, ids: [] };
};

export const newNotices = (items, seen) => (items || []).filter((x) => x
  && (x.counts ?? (x.tone === 'warning' || x.tone === 'error'))
  && (x.at == null ? !seen.ids.includes(x.id) : x.at > seen.at));

const NoticeBell = ({
  items, store = 'oui-notices', onOpen, onAll, error, empty = t('Nothing happened yet.'),
  title = t('Notifications'), allLabel = t('Show all'), newLabel = (n) => tn(n, '{n} new', '{n} new'), className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(() => read(store));
  const wrap = useRef(null);
  useDismiss(open, setOpen, [wrap]);
  const list = (items || []).filter(Boolean);
  const fresh = newNotices(list, seen).length;

  // Looked at: everything there is now, also what arrives while it is open.
  useEffect(() => {
    if (!open || !fresh) return;
    const next = { at: Math.max(seen.at, ...list.map((x) => x.at || 0)), ids: list.filter((x) => x.at == null).map((x) => x.id) };
    try { localStorage.setItem(store, JSON.stringify(next)); } catch (e) { /* kept for this page only */ }
    setSeen(next);
  }, [open, fresh]);

  const toggle = () => { if (!open && onOpen) onOpen(); setOpen(!open); };
  return (
    <div className={`relative ${className}`} ref={wrap}>
      <button type="button" onClick={toggle} title={title} aria-label={fresh ? `${title}, ${newLabel(fresh)}` : title} aria-haspopup="dialog" aria-expanded={open}
        className="relative p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors">
        <Icon icon="bell" size={20} />
        {fresh > 0 && <span data-new className="absolute -top-0.5 -right-0.5 min-w-[1.05rem] h-[1.05rem] px-1 rounded-full bg-red-600 text-white text-[10px] font-semibold flex items-center justify-center">{fresh > 9 ? '9+' : fresh}</span>}
      </button>
      {open && (
        // On a phone across the screen: as wide as this it would run out of the left edge.
        <div role="dialog" aria-label={title} className="absolute right-0 mt-2 w-96 max-sm:fixed max-sm:inset-x-2 max-sm:top-14 max-sm:mt-0 max-sm:w-auto rounded-xl panel panel-dialog shadow-xl z-50 p-2">
          <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h2>
            {onAll && <button type="button" onClick={() => { setOpen(false); onAll(); }} className="px-2.5 py-1 rounded-lg text-xs font-medium text-gray-900 dark:text-white bg-gray-200/70 dark:bg-white/10 hover:bg-gray-300/70 dark:hover:bg-white/15 transition-colors">{allLabel}</button>}
          </div>
          <div className="max-h-[min(26rem,70dvh)] overflow-y-auto scrollbar-thin px-2 pb-1">
            {error && <p className="pb-1.5 text-sm text-gray-600 dark:text-gray-400">{error}</p>}
            <Timeline label={title} empty={error ? undefined : empty}
              items={list.map((x) => ({ ...x, onClick: x.onClick && (() => { setOpen(false); x.onClick(); }) }))} />
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticeBell;
