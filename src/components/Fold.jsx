import { h } from 'preact';
import { useState } from 'preact/hooks';
import { Icon } from '../icons';
import Chips from './Chips';

// A group of a list that is folded away until it is wanted: its caption is
// the button, with how many it holds, and `badges` (Chips items: updates
// waiting, something not running) stay in sight at its end while it is
// closed, so folding hides nothing that needs someone.
//
// `store` remembers open or closed in the browser under that key.
// `forceOpen` shows it open without changing what is remembered: a search
// that finds something inside, a link that leads to an entry of it.
const read = (key) => {
  try { return key ? localStorage.getItem(key) : null; } catch (e) { return null; }
};

const Fold = ({ title, count, badges = [], store, defaultOpen = false, forceOpen = false, children, className = '' }) => {
  const [open, setOpen] = useState(() => { const v = read(store); return v === null ? defaultOpen : v === '1'; });
  const shown = open || forceOpen;
  const toggle = () => {
    const next = !shown;
    setOpen(next);
    try { if (store) localStorage.setItem(store, next ? '1' : '0'); } catch (e) { /* remembering is optional */ }
  };
  const chips = badges.filter(Boolean);
  return (
    <section className={`oui-fold space-y-2 ${className}`}>
      <h3>
        <button
          type="button"
          aria-expanded={shown}
          disabled={forceOpen && !open}
          onClick={toggle}
          className="w-full flex items-center gap-1.5 px-1 py-1.5 rounded-lg text-left text-[11px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 enabled:hover:text-gray-800 dark:enabled:hover:text-gray-200 enabled:hover:bg-black/5 dark:enabled:hover:bg-white/5"
        >
          <Icon icon="chevronRight" size={14} className={`shrink-0 transition-transform ${shown ? 'rotate-90' : ''}`} />
          <span className="min-w-0 truncate">{title}</span>
          {count !== undefined && count !== null && <span className="font-normal tabular-nums">{count}</span>}
          {chips.length > 0 && <span className="ml-auto shrink-0 normal-case tracking-normal"><Chips items={chips} /></span>}
        </button>
      </h3>
      {shown && children}
    </section>
  );
};

export default Fold;
