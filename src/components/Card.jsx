import { h, Fragment } from 'preact';
import { Icon, IconTile } from '../icons';
import Chips from './Chips';
import StateDot from './StateDot';
import { cornerIn } from '../corners';

// White on the app's wash, rounded-2xl, with neither a hairline nor a shadow:
// the fill against the wash is the edge. The title band is a neutral grey,
// fixed rather than the accent so headers stay quiet, with the icon on its
// own small tile (.oui-card-head and .oui-icon-tile in css/controls.css, for
// an app that wants its own).
//
// overflow is "hidden" so content stays inside the rounded corners; a card
// holding a dropdown passes overflow="visible" so the menu can escape it.
// The class names are written out in full: Tailwind reads the source as text,
// so a constructed "overflow-${x}" is a class it never generates.
//
// The fill is the .panel class from one-ui.css, so the whole app turns glass
// at once when the Glass surface is picked; `glass` makes just this card
// see-through.
//
// state: 'warn' amber or 'error' red, the tint and the dot beside the title
// (corners.js, data-oui-state); any other draws nothing.
//
//   pills     the card's state - <Chips>, a <StatusBadge> - at the right of
//             the band, before `actions` in the same row. A subtitle that is
//             a <Chips> row is taken as the pills
//   actions   the band's controls, at its right end. Beside pills its buttons
//             take the pills' height, type and round ends
//             (.oui-head-actions), so the row reads as one
//   flush     no padding round the content, for one that draws its own bands
//             edge to edge (a toolbar, a table)
//   fill      as tall as the box it sits in: cards in a row of equal height
//
// The band wraps, but only once the right side leaves the title less than
// 10rem: a long subtitle wraps within the title rather than send the buttons
// to a line of their own.
//
// Anything not named here is spread onto the outer div, so an onClick or an
// id reaches the card instead of being dropped.
const Card = ({
  title, subtitle, pills, children, className = '', bodyClass, actions, icon, iconTone, iconSpin = false,
  overflow = 'hidden', glass = false, flush = false, fill = false, state, ...props
}) => {
  if (!pills && subtitle && subtitle.type === Chips) { pills = subtitle; subtitle = null; }
  const body = `${bodyClass !== undefined ? bodyClass : flush ? '' : 'p-4'} ${fill ? 'flex-1 min-h-0' : ''}`;
  return (
    <div
      {...props}
      data-oui-state={cornerIn(state)}
      className={`panel ${glass ? 'panel-glass' : ''} rounded-2xl ${overflow === 'visible' ? 'overflow-visible' : 'overflow-hidden'} ${fill ? 'h-full flex flex-col' : ''} ${className}`}
    >
      {(title || actions || pills) && (
        // rounded-t-2xl on the band itself: a card with overflow visible does
        // not clip it, and its square corners would show past the card's.
        <div className="oui-card-head px-4 py-3 rounded-t-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3 min-w-0 flex-1 basis-40">
            {icon && <IconTile icon={icon} tone={iconTone} spin={iconSpin} />}
            <div className="min-w-0">
              {title && <h3 className="text-sm font-semibold text-gray-800 dark:text-white">{title}{cornerIn(state) && <StateDot state={state} className="ml-2 align-middle" />}</h3>}
              {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {(pills || actions) && (
            <div className="flex flex-wrap items-center justify-end gap-2 ml-auto max-w-full min-w-0">
              {pills && <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-full min-w-0">{pills}</div>}
              {actions && <div className={`flex flex-wrap items-center justify-end max-w-full ${pills ? 'oui-head-actions gap-1.5' : 'gap-2'}`}>{actions}</div>}
            </div>
          )}
        </div>
      )}
      <div className={body}>{children}</div>
    </div>
  );
};

// The box an item sits in inside a card - a disk, a sensor, one fact - so
// items are told apart by boxes rather than by rules between rows.
export const TILE = 'bg-gray-100/60 dark:bg-gray-900/40 rounded-xl';

// One fact in a TILE: a small label above the value. mono for values that
// are codes, addresses or numbers; off for ordinary words. state: warn or
// error, as on Card.
//
//   tone       a text colour for a value coloured by what it says (a load, a
//              temperature)
//   extra      a quieter note after the value ("CPU 2")
//   truncate   one line each, cut with "..." rather than wrapped
export const InfoTile = ({ label, value, mono = true, tone, extra, truncate = false, className = '', state }) => (
  <div className={`${TILE} px-3 py-2 ${truncate ? 'min-w-0' : ''} ${className}`} data-oui-state={cornerIn(state)}>
    <div className={`text-xs text-gray-500 dark:text-gray-400 ${truncate ? 'truncate' : ''}`}>{label}{cornerIn(state) && <StateDot state={state} className="ml-1.5" />}</div>
    <div className={`text-sm ${mono ? 'font-mono' : 'font-medium'} ${truncate ? 'truncate' : 'wrap-break-word'} ${tone || 'text-gray-900 dark:text-white'}`}>
      {truncate ? <span className="font-semibold">{value}</span> : value}
      {extra && <span className="ml-1.5 text-xs text-gray-500 dark:text-gray-400">{extra}</span>}
    </div>
  </div>
);

// A fact with its glyph: the glyph in a small square, a status dot on it
// where there is one, a quiet caption above the value. A button when it leads
// somewhere (onClick).
//
//   icon, caption, value, title
//   badge      the dot's fill class (bg-green-500)
//   mono, dim  the value in the typewriter face, or stepped back
//   wrap       the value on two lines before it is cut
//   pills      what else there is to say of it, as <Chips joined>'s items, in one
//              small pill: at the right end of the caption's line (a caption too
//              long for both is shortened, then the pill takes a line of its own);
//              without a caption right behind the value, or under it. An empty list
//              keeps the value at the height of the tiles beside it that have one
export const FactTile = ({ icon, badge, caption, value, title, mono, dim, wrap, pills, onClick, className = '' }) => {
  const text = <span className={`${pills && !caption ? 'min-w-0' : 'block'} text-sm font-semibold ${!wrap ? 'truncate' : pills ? 'wrap-anywhere' : 'line-clamp-2 break-words'} ${mono ? 'font-mono' : ''} ${dim ? 'text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-white'}`}>{value}</span>;
  const more = pills && <Chips joined small tile items={pills} className={`${caption ? 'ml-auto' : ''} ${dim ? 'opacity-60' : ''}`} />;
  const line = pills && caption;
  const body = (
    <Fragment>
      <span className="relative shrink-0 w-8 h-8 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] flex items-center justify-center text-gray-500 dark:text-gray-400">
        <Icon icon={icon} size={16} />
        {badge && <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-zinc-800 ${badge}`} />}
      </span>
      <span className={`min-w-0 ${line ? 'flex-1 self-start' : ''}`}>
        {line ? (
          <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span className="oui-fact-cap grow min-w-0 text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums" style={{ flexBasis: `min(${String(caption).length + 1}ch, 2.5rem)` }}>{caption}</span>
            {more}
          </span>
        ) : !pills && <span className="block text-xs text-gray-500 dark:text-gray-400 truncate tabular-nums">{caption}</span>}
        {pills && !caption ? <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">{text}{more}</span> : text}
      </span>
    </Fragment>
  );
  const cls = `${TILE} ${className} min-w-0 flex items-center gap-3 px-3 py-2.5 text-left`;
  return onClick
    ? <button type="button" onClick={onClick} title={title} className={`${cls} hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors`}>{body}</button>
    : <div title={title} className={cls}>{body}</div>;
};

export default Card;
