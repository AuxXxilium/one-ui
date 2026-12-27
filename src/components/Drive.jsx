import { h } from 'preact';
import { Icon } from '../icons';

// A drive as a picture with how it is: a spinning disk and an SSD drawn
// differently, the state as colour and as a mark in the corner. For a page of
// real drives; DriveRow is the small one that explains a layout. A drive that is
// fine has no mark: the green corner of its card says it.
//
//   kind    hdd or ssd (also NVMe)
//   state   ok, warning, error, busy (being filled or checked), off (switched
//           off, not part of anything), unknown (nobody has asked it)
//   free    empty and to be had: dashed
const BODY = { ok: 'text-blue-500', busy: 'text-blue-500', unknown: 'text-blue-500', warning: 'text-amber-500', error: 'text-red-500', off: 'text-gray-400 dark:text-gray-500' };
const BADGE = { warning: ['bg-amber-500 text-white', 'warning'], error: ['bg-red-500 text-white', 'warning'], busy: ['bg-blue-600 text-onaccent', 'refresh'] };

export const DrivePicture = ({ kind = 'hdd', state = 'unknown', free = false, width = 54, className = '' }) => {
  const badge = !free || state === 'warning' || state === 'error' ? BADGE[state] : null;
  return (
    <span data-drive={kind} data-state={state} aria-hidden="true" className={`relative inline-block shrink-0 ${className}`}>
      <svg width={width} height={(width * 80) / 54} viewBox="0 0 54 80" fill="none" stroke="currentColor" stroke-width="2"
        className={`block ${free && !badge ? 'text-gray-400 dark:text-gray-500' : BODY[state] || BODY.unknown}`}>
        <rect x="1.5" y="1.5" width="51" height="77" rx="6" fill="currentColor" fill-opacity={free ? 0 : 0.13} stroke-dasharray={free ? '5 4' : undefined} />
        {kind === 'hdd' ? (
          <g><circle cx="27" cy="29" r="18" /><circle cx="27" cy="29" r="4.5" fill="currentColor" /><path d="M41 62L30 34" stroke-width="3" stroke-linecap="round" /><circle cx="42" cy="65" r="4" /></g>
        ) : (
          <g><rect x="13" y="13" width="28" height="18" rx="2.5" /><rect x="13" y="38" width="28" height="18" rx="2.5" /><path d="M15 68h24" stroke-width="3" stroke-dasharray="3 3" /></g>
        )}
      </svg>
      {badge && (
        <span className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full grid place-items-center ${badge[0]}`}><Icon icon={badge[1]} size={12} /></span>
      )}
    </span>
  );
};

// The picture with its name and a few short values under it, to press for
// more. Tiles stand in a DriveTiles; four fit in a row on a phone.
//
//   name     the port ("SATA 1") or the product
//   lines    short values under it: size, temperature. { text, tone } or a
//            string; tone bad, warn
//   says     the state in words, for a screen reader and as the tooltip
//   onClick  opens the drive; without it the tile is no button
const LINE = { bad: 'text-red-600 dark:text-red-400 font-medium', warn: 'text-amber-700 dark:text-amber-400 font-medium' };
export const DriveTile = ({ kind, state, free, name, lines = [], says, title, selected = false, onClick, onContextMenu, className = '' }) => {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag {...(onClick ? { type: 'button', onClick, 'aria-expanded': selected } : {})} onContextMenu={onContextMenu} title={title || says}
      className={`grow basis-[4.75rem] max-w-[5.75rem] min-w-0 rounded-xl px-1 py-2 flex flex-col items-center text-center ${selected ? 'bg-blue-50 dark:bg-white/10' : ''} ${
        onClick ? 'cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500' : ''} ${className}`}>
      <DrivePicture kind={kind} state={state} free={free} />
      <span className="mt-1.5 text-xs leading-tight font-semibold text-gray-900 dark:text-white w-full line-clamp-2 wrap-anywhere">{name}</span>
      {lines.filter(Boolean).map((l, i) => (
        <span key={i} className={`text-[11px] leading-snug w-full truncate ${LINE[l.tone] || 'text-gray-500 dark:text-gray-400'}`}>{l.text || l}</span>
      ))}
      {says && <span className="sr-only">{says}</span>}
    </Tag>
  );
};

export const DriveTiles = ({ children, label, className = '' }) => (
  <div role="group" aria-label={label} className={`flex flex-wrap gap-y-1 ${className}`}>{children}</div>
);

export default DriveTile;
