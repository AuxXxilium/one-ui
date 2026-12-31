import { h } from 'preact';
import Modal from './Modal';
import Button from './Button';
import ToggleSwitch from './ToggleSwitch';
import StateCard from './StateCard';
import StateDot from './StateDot';
import { cornerIn } from '../corners';
import { Icon } from '../icons';
import { t } from '../i18n';

// What pages made of pictures share: the page itself, its details behind one
// button, a page still loading, one that could not be read, and a thing that
// is on or off as a tile. Such a page starts with its state (StateCard), not
// with a heading: the list beside it names it.

export const Page = ({ children, className = '', ...rest }) => <div className={`@container space-y-4 ${className}`} {...rest}>{children}</div>;

// Two cards beside each other where there is room.
export const Pair = ({ children, className = '' }) => <div className={`grid gap-4 @2xl:grid-cols-2 ${className}`}>{children}</div>;

// Exact values, in a dialog behind DetailsButton.
export const Details = ({ title = t('All details'), onClose, children, size = 'lg', closeLabel }) => (
  <Modal isOpen onClose={onClose} title={title} size={size} closeLabel={closeLabel}>
    <div className="@container space-y-5">{children}</div>
  </Modal>
);

// A button of a card's head, or of a row: its symbol alone, the words the
// tooltip and the accessible name (the owner, 2026-12-29). more: what no
// symbol can say, beside it ("+1" for one more of the kind).
//
// One symbol for one meaning, in every app: info details, refresh look again,
// activity statistics, gear settings or the page where it is set, history over
// time, storage a drive's health, chevronRight show it where it belongs,
// external in a new tab, fileText the log. What needs its words keeps them (a
// Button): Save, the answer in a dialog, the button that puts a finding right,
// what restarts or erases.
export const GlyphButton = ({ icon, label, title, spin, more, className = '', ...rest }) => (
  <Button variant="secondary" title={title || label} aria-label={label} className={`h-7 px-2! ${className}`} {...rest}>
    <Icon icon={spin ? 'spinner' : icon} size={16} className={spin ? 'animate-spin' : undefined} />
    {more && <span className="text-xs tabular-nums">{more}</span>}
  </Button>
);
export const DetailsButton = ({ onClick, label = t('All details'), title }) => <GlyphButton icon="info" label={label} title={title} onClick={onClick} />;

// The page while its first answer is on the way: the shape of what comes.
export const Waiting = ({ rows = 2, label = t('Loading') }) => (
  <div role="status" aria-label={label} className="space-y-4">
    <div className="panel rounded-2xl h-[88px] animate-pulse" />
    {Array.from({ length: rows }, (_, i) => <div key={i} className="panel rounded-2xl h-52 animate-pulse" />)}
  </div>
);

// Nothing could be read.
export const NotRead = ({ title, error, retry, busy, retryLabel = t('Retry') }) => (
  <StateCard state="unknown" title={title} note={error}
    actions={retry && <Button variant="secondary" keepLabel icon="refresh" spin={busy} onClick={retry} disabled={busy}>{retryLabel}</Button>} />
);

// The box of one thing inside a card.
export const BOX = 'rounded-xl bg-gray-100/70 dark:bg-white/[0.04]';

// Used of a whole: calm until it gets tight.
export const loadTone = (pct, calm = 'text-blue-500') => (pct >= 95 ? 'text-red-500' : pct >= 85 ? 'text-amber-500' : calm);

// How busy something is: at its limit it is at work, not broken, so never red.
export const busyTone = (pct, calm = 'text-blue-500') => (pct >= 90 ? 'text-amber-500' : calm);

// A glyph on its tile, coloured by a state (on, warning, error, off) or in a
// colour of its own (hue "#rrggbb"). mark: ok, warning, error in its corner.
const GLYPH = {
  on: 'bg-green-600/15 text-green-600 dark:text-green-400', warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  error: 'bg-red-500/15 text-red-600 dark:text-red-400', off: 'bg-gray-500/10 text-gray-500 dark:text-gray-400',
  self: 'bg-blue-500 text-onaccent', plain: 'bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200',
};
const MARK = { ok: ['bg-green-600', 'check'], warning: ['bg-amber-500', 'warning'], error: ['bg-red-500', 'close'] };
export const GlyphTile = ({ icon, tone = 'plain', hue, mark, spin, size = 40, dim, className = '' }) => (
  <span className={`relative grid place-items-center shrink-0 rounded-xl ${hue ? '' : GLYPH[tone] || GLYPH.plain} ${dim ? 'opacity-55' : ''} ${className}`}
    style={{ width: `${size}px`, height: `${size}px`, ...(hue ? { color: hue, background: `${hue}26` } : {}) }}>
    <Icon icon={spin ? 'spinner' : icon} size={Math.round(size / 2)} className={spin ? 'animate-spin' : undefined} />
    {MARK[mark] && <span aria-hidden="true" className={`absolute -bottom-1 -right-1 w-[17px] h-[17px] rounded-full grid place-items-center text-white ${MARK[mark][0]}`}><Icon icon={MARK[mark][1]} size={10} /></span>}
  </span>
);

// A thing that is on or off: its picture, its name, what is there to say about
// it now, and the switch. children: what it needs while it is on. state and
// dot: as ThingRow's. clamp cuts a
// long note after two lines (the whole of it in the title).
export const SwitchTile = ({ icon, label, note, title, checked, disabled, warning, onChange, actions, busy, clamp, state, dot, children, className = '' }) => (
  <div className={`${BOX} p-3 min-w-0 ${className}`} title={title} data-oui-state={cornerIn(state)}>
    <div className="flex items-center gap-3">
      <GlyphTile icon={icon} spin={busy} tone={warning ? 'warning' : checked ? 'on' : 'off'} />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold leading-tight text-gray-900 dark:text-white">{label}{(cornerIn(state) || dot) && <StateDot state={cornerIn(state) || dot} className="ml-2 align-middle" />}</div>
        {note && <div className={`mt-0.5 text-xs ${clamp ? 'line-clamp-2' : ''} ${warning ? 'text-amber-700 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400'}`}>{note}</div>}
      </div>
      {actions}
      <ToggleSwitch checked={checked} disabled={disabled || busy} onChange={onChange} label={typeof label === 'string' ? label : undefined} />
    </div>
    {children && <div className="mt-3">{children}</div>}
  </div>
);

// A thing in a row: its picture, name and line, and what can be done with it
// at the right. onClick makes picture and name the button.
//
//   note, tone    the line under the name; ok, warning, error
//   state         warn or error: tinted, with the dot beside the name
//   dot           a StateDot's state: the dot alone
//   chips, children   between the name and the actions; they go under it
//                     where the row is narrow
export const ThingRow = ({ icon, hue, tone, mark, spin, dim, state, dot, label, note, noteTone, title, onClick, onContextMenu, actions, children, className = '', ...rest }) => {
  const Tag = onClick ? 'button' : 'div';
  return (
    <div className={`${BOX} min-w-0 px-3 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`} title={title} onContextMenu={onContextMenu} data-oui-state={cornerIn(state)} {...rest}>
      <Tag type={onClick ? 'button' : undefined} onClick={onClick} className="min-w-0 flex-[1_1_12rem] flex items-center gap-3 text-left">
        <GlyphTile icon={icon} hue={hue} tone={tone} mark={mark} spin={spin} dim={dim} />
        <span className="min-w-0">
          <span className="block text-sm font-semibold leading-tight text-gray-900 dark:text-white wrap-anywhere">{label}{(cornerIn(state) || dot) && <StateDot state={cornerIn(state) || dot} className="ml-2 align-middle" />}</span>
          {note && <span className={`mt-0.5 block text-xs wrap-anywhere ${noteTone === 'error' ? 'text-red-600 dark:text-red-400' : noteTone === 'warning' ? 'text-amber-700 dark:text-amber-400' : noteTone === 'ok' ? 'text-green-700 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'}`}>{note}</span>}
        </span>
      </Tag>
      {children}
      {actions && <div className="ml-auto flex items-center justify-end gap-1.5">{actions}</div>}
    </div>
  );
};

// What something can and cannot do, one line each: a check or a dash, what it
// is, what it is good for, and in a word how it is done ("GPU", "CPU,
// slower").  items: [{ id, ok, label, note, word, title }]; ok null: unknown.
export const CanList = ({ items, label, className = '' }) => (
  <ul aria-label={label} className={`grid gap-2 min-w-0 ${className}`}>
    {(items || []).filter(Boolean).map((x) => (
      <li key={x.id || x.label} title={x.title} data-can={x.ok === null ? 'unknown' : x.ok ? 'yes' : 'no'} className={`${BOX} min-w-0 flex items-center gap-3 px-3 py-2.5`}>
        <span aria-hidden="true" className={`w-8 h-8 rounded-full grid place-items-center shrink-0 ${x.ok ? 'bg-green-600/15 text-green-600 dark:text-green-400' : x.bad ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400' : 'bg-gray-200 dark:bg-white/[0.07] text-gray-500 dark:text-gray-400'}`}>
          <Icon icon={x.ok ? 'check' : x.ok === null ? 'help' : x.bad ? 'warning' : 'minus'} size={16} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold leading-tight text-gray-900 dark:text-white">{x.label}</span>
          {x.note && <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">{x.note}</span>}
        </span>
        {x.word && <span className={`max-w-[45%] text-right text-sm ${x.ok ? 'text-green-700 dark:text-green-400' : x.bad ? 'text-amber-700 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400'}`}>{x.word}</span>}
      </li>
    ))}
  </ul>
);
