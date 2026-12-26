import { h, Fragment } from 'preact';
import StatusBadge from './StatusBadge';
import { Icon } from '../icons';

// A row of figures as badges, in place of a sentence: "3 online" green,
// "1 away" grey, "↓ 1.5 MB/s" in the accent. From Firevisor.
//
// Each item is { label, status, icon, flip, title, mono, tone }. A falsy item
// is left out, so a figure that does not apply is written `cond && {...}`.
//
//   status   as StatusBadge's: success, warning, error - fixed whatever the
//            accent - info for a reading in the accent, nothing for a count
//   icon     a name from ICONS before the label; flip turns it over (an
//            arrowUp drawn as a down arrow)
//   mono     the label in the typewriter face, for a code or a module name
//   tone     a class list in place of a status, for a colour of its own that
//            is not a status (a user's role)
//
//   joined   the figures of ONE thing as one pill, its segments divided by a
//            thin rule - ( 13 GB free | 14 GB usable ), ( ↓ 1.5 KB/s | ↑ 5.5 KB/s )
//            - rather than separate pills that read as separate things. Each
//            segment keeps its own colour; a long one (a graphics card's full
//            name) shortens with "..." rather than running past its card, the
//            whole of it on hover. A list of separate things stays separate
//            pills.
//   wrap     with joined, for a fact ( Board | ASUS PRIME X570-PRO ): a text
//            too long for the room goes on in a second line, never "..."
//   onClick  with joined: the whole pill is a button; title is its tooltip,
//            in place of each segment's own text
//   small    the size for a box's header line: 10 px, no vertical padding
//
// In dark mode the accent's badge is a step lighter than StatusBadge's own:
// with a dark accent shade (amber's 900 is a brown) its tint all but vanished
// on the card, and a rate read as loose text beside pills.
const INFO_DARK = 'dark:bg-blue-500/20! dark:text-blue-300!';
const SMALL_BADGE = 'py-0! text-[10px]!';

const SEG = {
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-300',
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
};

// A fact stands on the card itself, not in its title band: a step darker, or
// it had no visible ground there in light mode.
const ON_CARD = 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300';

const Chips = ({ items, className = '', joined = false, small = false, wrap = false, title, onClick }) => {
  const list = (items || []).filter(Boolean);
  if (!list.length) return null;
  const inner = (c) => (
    <Fragment>
      {c.icon && <Icon icon={c.icon} size={small ? 10 : 11} className={c.flip ? 'rotate-180' : ''} />}
      {c.label}
    </Fragment>
  );
  if (joined && (list.length > 1 || wrap || onClick)) {
    const Tag = onClick ? 'button' : 'span';
    return (
      <Tag type={onClick ? 'button' : undefined} onClick={onClick} title={title}
        className={`inline-flex items-stretch max-w-full min-w-0 overflow-hidden font-medium tabular-nums divide-x ${
        wrap ? 'rounded-xl text-left' : 'rounded-full whitespace-nowrap'} ${onClick ? 'transition hover:brightness-95 dark:hover:brightness-125' : ''} divide-black/10 dark:divide-white/10 ${
        small ? 'text-[10px] leading-[1.34] shrink-0' : 'text-xs'} ${className}`}>
        {list.map((c, i) => (
          <span
            key={`${i}-${c.label}`}
            title={c.title || (!title && typeof c.label === 'string' ? c.label : undefined)}
            className={`inline-flex items-center gap-1 px-2 ${typeof c.label === 'string' && c.label.length > 16 ? 'min-w-0' : 'shrink-0'} ${small ? '' : 'py-0.5'} ${c.mono ? 'font-mono' : ''} ${c.tone || SEG[c.status] || (wrap ? ON_CARD : SEG.default)}`}
          >
            {c.icon && <Icon icon={c.icon} size={small ? 10 : 11} className={`shrink-0 ${c.flip ? 'rotate-180' : ''}`} />}
            <span className={wrap ? 'min-w-0 wrap-anywhere' : 'truncate'}>{c.label}</span>
          </span>
        ))}
      </Tag>
    );
  }
  return (
    <span className={`inline-flex flex-wrap items-center gap-1 ${small ? 'shrink-0' : ''} ${className}`}>
      {list.map((c, i) => (c.tone ? (
        <span
          key={`${i}-${c.label}`}
          title={c.title}
          className={`inline-flex items-center gap-1 px-2 rounded-full font-medium whitespace-nowrap ${small ? 'text-[10px]' : 'py-0.5 text-xs'} ${c.mono ? 'font-mono' : ''} ${c.tone}`}
        >
          {inner(c)}
        </span>
      ) : (
        <StatusBadge
          key={`${i}-${c.label}`}
          status={c.status}
          title={c.title}
          className={`oui-chip px-2! tabular-nums ${c.status === 'info' ? INFO_DARK : ''} ${small ? SMALL_BADGE : ''} ${c.mono ? 'font-mono!' : ''}`}
        >
          {inner(c)}
        </StatusBadge>
      )))}
    </span>
  );
};

export default Chips;
