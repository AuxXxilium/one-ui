import { h, Fragment } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import Modal from './Modal';
import Button from './Button';
import { Icon } from '../icons';
import { t, tk, words as inLang } from '../i18n';

// Where one stands in a few steps: a numbered line. Those done carry a tick
// and can be pressed to go back; on a phone only the current one and "2 of 4".
//
//   steps    [{ id, label }]
//   at       the current one's index; reach the furthest that may be opened
//   count    (n, total) => "2 of 4", in the app's language
//   brief    only the numbers, for steps whose names are long and stand over the
//            page anyway; the names are read out
export const StepLine = ({ steps, at, reach = at, onGo, brief = false, count = (n, total) => t('{n} of {total}', { n, total }), label = t('Steps'), className = '' }) => (
  <nav aria-label={label} className={`text-xs ${className}`}>
    <ol className="flex items-center gap-2">
      {steps.map((s, i) => {
        const now = i === at;
        const open = !now && i <= reach && !!onGo;
        const inner = (
          <Fragment>
            <span className={`w-5 h-5 shrink-0 rounded-full grid place-items-center text-[11px] font-semibold ${now ? 'bg-blue-500 text-onaccent' : i < at ? 'bg-green-600 text-white' : 'bg-gray-200 dark:bg-white/10'}`}>
              {i < at ? <Icon icon="check" size={12} /> : i + 1}
            </span>
            <span className={brief ? 'sr-only' : 'whitespace-nowrap'}>{s.label}</span>
          </Fragment>
        );
        const cls = `flex items-center gap-1.5 ${now ? 'text-gray-900 dark:text-white font-semibold' : 'text-gray-500 dark:text-gray-400'}`;
        return (
          <li key={s.id} aria-current={now ? 'step' : undefined} className={`flex items-center gap-2 ${now || (at >= steps.length && i === steps.length - 1) ? '' : 'max-sm:hidden'}`}>
            {open
              ? <button type="button" onClick={() => onGo(i)} className={`${cls} rounded-lg px-1 -mx-1 py-0.5 cursor-pointer hover:text-gray-900 dark:hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`}>{inner}</button>
              : <span className={cls}>{inner}</span>}
            {i < steps.length - 1 && <span className="w-4 h-px bg-gray-300 dark:bg-white/15 max-sm:hidden" aria-hidden="true" />}
          </li>
        );
      })}
      <li className="sm:hidden ml-auto text-gray-500 dark:text-gray-400">{count(Math.min(at + 1, steps.length), steps.length)}</li>
    </ol>
  </nav>
);

// A dialog in two to four steps, for a "create" or "set up" with several
// decisions. One simple setting stays a plain Modal.
//
//   steps      [{ id, label, problem }]: problem is why one cannot go on from
//              it yet, as a sentence, or empty. Next is never greyed: pressing
//              it says what is missing, beside the buttons.
//   step, onStep   the current step's index, held by the app
//   onFinish   the last step's button; may return a promise (it waits)
//   finishLabel, finishIcon, finishVariant   that button; "danger" where
//              something is erased
//   info       what stays in sight above or between the buttons on every
//              step: a CapacityBar
//   error      a refusal from the server, shown beside the buttons
//   busy       work is under way: no closing, no stepping
//   fast       a further button beside Next ("All settings")
//   brief      the line above shows the numbers alone (StepLine)
//   onBack     where the dialog was opened from an overview: the first step's
//              left button is Back and calls this; the x still closes
//   footer     own buttons in place of its own, for a page that is no step:
//              work under way, or how it went
//   finished   every step is ticked: how it went
//   still      no fading in, where one dialog follows another
//   words      { next, back, cancel, close, count(n, total), steps }
//
// Enter goes on from any field or card (not in a text area, not on a button
// of its own) - but never presses a danger button: that takes a click, or Tab
// and Enter. Each step is announced and takes the focus as it opens.
const LIST = { next: tk('Next'), back: tk('Back'), cancel: tk('Cancel'), close: tk('Close'), steps: tk('Steps') };

const StepDialog = ({
  isOpen, onClose, title, size = 'xl', steps, step, onStep, onFinish,
  finishLabel = t('Create'), finishIcon = 'check', finishVariant = 'primary',
  brief, onBack, footer, finished = false, still = false, info, error, busy = false, fast, iconSize = 16, words = {}, headerExtra, children,
}) => {
  const w = { ...inLang(LIST), ...words };
  const at = Math.max(0, Math.min(step, steps.length - 1));
  const last = at >= steps.length - 1;
  const here = steps[at] || {};
  const [asked, setAsked] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [furthest, setFurthest] = useState(at);
  const body = useRef(null);
  const shown = useRef(-1);
  const locked = busy || waiting;

  // As far as one has been, but not past a step that is no longer complete.
  const stop = steps.findIndex((s) => s.problem);
  const reach = Math.min(furthest, stop === -1 ? steps.length - 1 : stop);

  useEffect(() => { if (!isOpen) { shown.current = -1; setFurthest(0); setAsked(false); } }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    setAsked(false);
    setFurthest((f) => Math.max(f, at));
    if (shown.current !== at && body.current) {
      const first = shown.current === -1;
      shown.current = at;
      // The first field to type in on the first step, else the step itself:
      // no button keeps the focus, so a second Enter cannot press the next.
      const field = first && window.matchMedia && !window.matchMedia('(pointer: coarse)').matches
        ? body.current.querySelector('input[type="text"], input:not([type])') : null;
      (field || body.current).focus({ preventScroll: true });
      let el = body.current.parentElement;
      while (el && el.scrollHeight <= el.clientHeight) el = el.parentElement;
      if (el && !first) el.scrollTop = 0;
    }
  }, [isOpen, at]);

  const go = (i) => { if (!locked) onStep(i); };
  const next = () => {
    if (locked || footer) return undefined;
    if (here.problem) { setAsked(true); return undefined; }
    if (!last) { onStep(at + 1); return undefined; }
    const r = onFinish();
    if (r && typeof r.then === 'function') { setWaiting(true); Promise.resolve(r).finally(() => setWaiting(false)); }
    return r;
  };
  const onKeyDown = (e) => {
    if (e.key !== 'Enter' || e.defaultPrevented || e.isComposing || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.target.closest('textarea, button, a, select, summary, [contenteditable="true"], [data-own-enter]')) return;
    if (last && finishVariant === 'danger') return;
    e.preventDefault();
    next();
  };

  const said = (asked && here.problem) || error;
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => { if (!locked) onClose(); }}
      title={title}
      size={size}
      still={still}
      closeLabel={w.close}
      headerBelow
      headerExtra={steps.length > 1 || headerExtra ? <Fragment>{steps.length > 1 && <StepLine steps={steps} at={finished ? steps.length : at} reach={reach} onGo={finished || footer ? undefined : go} brief={brief} count={w.count} label={w.steps} className="max-sm:grow" />}{headerExtra}</Fragment> : undefined}
      footer={(
        <div className="w-full min-w-0">
          {said && <p role="alert" className="mb-2 text-sm text-red-600 dark:text-red-400">{said}</p>}
          {footer ? <div className="flex flex-wrap items-center justify-end gap-2 w-full">{footer}</div> : (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 w-full">
            {info && <div className="max-lg:w-full lg:order-2 lg:flex-1 min-w-0">{info}</div>}
            {/* On the first step the x is the way out. */}
            {(at > 0 || onBack) && <Button className="lg:order-1" variant="secondary" icon="chevronLeft" iconSize={iconSize} disabled={locked}
              onClick={() => (at ? go(at - 1) : onBack())}>{w.back}</Button>}
            <div className="ml-auto lg:order-3 flex flex-wrap justify-end gap-2">
              {fast}
              {/* Two buttons, not one with another word: the focus of the one
                  never becomes the other's. */}
              {last
                ? <Button key="finish" variant={finishVariant} icon={finishIcon} iconSize={iconSize} disabled={locked} onClick={next}>{finishLabel}</Button>
                : <Button key="next" variant="primary" icon="chevronRight" iconSize={iconSize} disabled={locked} onClick={next}>{w.next}</Button>}
            </div>
          </div>
          )}
        </div>
      )}
    >
      <div ref={body} tabIndex={-1} role="group" aria-label={here.label || (typeof title === 'string' ? title : undefined)} onKeyDown={onKeyDown} className="outline-hidden @container/step">
        {children}
      </div>
    </Modal>
  );
};

// The review at the end: what was decided, line by line, each with a way
// back to where it was decided. rows: [{ label, value, step }]
export const ReviewList = ({ rows, onEdit, editLabel = t('Change'), className = '' }) => (
  <dl className={`rounded-xl bg-gray-100/80 dark:bg-white/5 px-3 divide-y divide-gray-200 dark:divide-white/10 ${className}`}>
    {rows.filter(Boolean).map((r) => (
      <div key={r.label} className="flex items-center gap-3 py-2 text-sm">
        <dt className="w-32 max-sm:w-24 shrink-0 text-gray-500 dark:text-gray-400">{r.label}</dt>
        <dd className="min-w-0 flex-1 text-gray-900 dark:text-white wrap-anywhere">{r.value}</dd>
        {onEdit && r.step !== undefined && (
          <Button size="sm" variant="secondary" icon="edit" iconOnly aria-label={`${editLabel}: ${r.label}`} title={`${editLabel}: ${r.label}`} onClick={() => onEdit(r.step)}>{editLabel}</Button>
        )}
      </div>
    ))}
  </dl>
);

export default StepDialog;
