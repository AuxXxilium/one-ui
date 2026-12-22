import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { subscribeToasts, dismissToast, toast } from '../toast';
import { Icon } from '../icons';

const BOX = 'pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-xl panel panel-menu text-sm text-left text-gray-800 dark:text-gray-100';
const KINDS = {
  info: { icon: 'info', tone: 'bg-blue-500/15 text-blue-600 dark:text-blue-400' },
  error: { icon: 'warning', tone: 'bg-red-500/15 text-red-600 dark:text-red-400' },
  success: { icon: 'check', tone: 'bg-green-500/15 text-green-600 dark:text-green-400' },
};
const WAY_IN = { bottom: 'animate-[oui-rise-in_160ms_ease-out]', top: 'animate-[oui-drop-in_160ms_ease-out]' };

// Something under way as a toast that stays until it is done - an upload, a
// copy: its name, a figure at the right and a bar. pct null: how far it is is
// not known, and the bar sweeps. Given to <Toaster> as its children.
export const ToastProgress = ({ icon, title, detail, pct, position = 'bottom' }) => (
  <div className={`${BOX} w-[min(26rem,100%)] ${WAY_IN[position]}`}>
    <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center bg-blue-500/15 text-blue-600 dark:text-blue-400">
      <Icon icon={icon} size={13} className={pct == null ? 'animate-pulse' : ''} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="flex items-baseline justify-between gap-3">
        <span className="truncate font-medium">{title}</span>
        {detail && <span className="shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-400">{detail}</span>}
      </span>
      <span className="mt-1.5 block h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
        {pct == null
          ? <span className="block h-full w-1/3 rounded-full bg-blue-500 animate-[oui-sweep_1.4s_ease-in-out_infinite]" />
          : <span className="block h-full rounded-full bg-blue-500 transition-[width] duration-300" style={{ width: `${Math.max(2, Math.min(100, pct))}%` }} />}
      </span>
    </span>
  </div>
);

// In the browser's top layer (a manual popover): above a modal <dialog>,
// which covers every z-index. The popover's own box is reset inline.
const topLayer = (position) => ({
  inset: position === 'top' ? '0.375rem 0 auto 0' : 'auto 0 calc(1.5rem + env(safe-area-inset-bottom)) 0',
  width: 'auto', height: 'auto', margin: 0, border: 0, background: 'transparent', overflow: 'visible', padding: '0 1rem',
});

// The toasts of toast.js on the clearer glass of a menu, the newest at the
// end. A click dismisses one early. Read aloud as a status, without taking
// the focus. AppShell draws one already; an app with its own frame puts
// <Toaster /> in once, anywhere.
//
//   position   'bottom' (default): at the bottom middle, on a phone higher,
//              clear of AppShell's round menu button; 'top': at the top
//              middle, over an app bar's empty middle
//   top        above a modal <dialog> too, in the browser's top layer
//   children   rows of its own before the toasts (<ToastProgress>)
//
// z-85: above dialogs (z-50) and the MediaViewer (z-80), so a confirmation
// from inside one (a download saved from the viewer) is seen; `className`
// for an app whose layers are others.
const Toaster = ({ position = 'bottom', top = false, className = '', children }) => {
  const [items, setItems] = useState([]);
  const ref = useRef(null);
  useEffect(() => subscribeToasts(setItems), []);
  const rows = [].concat(children).filter(Boolean).length;
  const any = items.length + rows;
  useEffect(() => {
    const el = ref.current;
    if (!top || !el || typeof el.showPopover !== 'function') return;
    // Hidden while empty, so the next one is above a dialog opened since.
    try {
      const open = el.matches(':popover-open');
      if (any && !open) el.showPopover();
      if (!any && open) el.hidePopover();
    } catch (e) { /* drawn as a fixed box */ }
  }, [any, top]);
  return (
    // Kept in the page while empty: a live region that appears with its first
    // message is not announced by every screen reader.
    <div
      ref={ref}
      popover={top ? 'manual' : undefined}
      style={top ? { ...topLayer(position), display: any ? undefined : 'none' } : undefined}
      className={`fixed inset-x-0 ${position === 'top' ? 'top-1.5' : 'bottom-[calc(1.5rem+env(safe-area-inset-bottom))] max-md:bottom-[calc(5.5rem+env(safe-area-inset-bottom))]'} z-[85] flex flex-col items-center gap-2 px-4 pointer-events-none ${className}`}
      role="status"
      aria-live="polite"
    >
      {children}
      {items.map((x) => {
        const k = KINDS[x.kind] || KINDS.success;
        return (
          <button key={x.id} type="button" onClick={() => dismissToast(x.id)} className={`${BOX} max-w-[min(36rem,100%)] ${WAY_IN[position]}`}>
            <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${k.tone}`}>
              <Icon icon={k.icon} size={13} />
            </span>
            <span className="min-w-0">{x.message}</span>
          </button>
        );
      })}
    </div>
  );
};

// In place of a page's `const [notice, setNotice] = useState('')`: a
// confirmation set through it becomes a toast and is not kept on the page.
// Only an error, given as { ok: false, text }, is kept, for the page to show
// beside what failed.
//
//   const [error, setNotice] = useNotice();
//   setNotice('Saved.');                 // a toast; error stays ''
//   setNotice({ ok: true, text });       // a toast
//   setNotice({ ok: false, text });      // kept: error is the object
//   setNotice('')                        // clears what is kept
export const useNotice = () => {
  const [kept, setKept] = useState('');
  const set = (v) => {
    if (v && typeof v === 'object' && !Array.isArray(v) && 'ok' in v) {
      if (v.ok) { toast(v.text); setKept(''); } else setKept(v);
      return;
    }
    if (v) toast(v);
    setKept('');
  };
  return [kept, set];
};

export default Toaster;
