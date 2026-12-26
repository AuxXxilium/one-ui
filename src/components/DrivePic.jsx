import { h } from 'preact';
import { Icon } from '../icons';

// One drive, drawn upright: a disk with its platter and arm, or an SSD with
// its chips; its state as a small mark at the corner and in the colour.
//
//   kind    'hdd' the platter, anything else (ssd, nvme, usb) the chips
//   state   ok, warning, error, busy; left out where nobody has looked: no
//           mark then, never a green one
//   as      'free' (belongs to nothing yet: an empty, dashed outline) or
//           'system' (grey: it holds the system, not your data)
//   width   in px, the height follows (54 x 80)
//
// Aria-hidden: the words beside it say the same.
const MARKS = { ok: ['bg-green-600', 'check'], warning: ['bg-amber-500', 'warning'], error: ['bg-red-500', 'close'], busy: ['bg-blue-500', 'refresh'] };
const INK = { free: 'text-gray-400 dark:text-gray-500', system: 'text-gray-400' };

const DrivePic = ({ kind, state, as, width = 40, className = '' }) => {
  const mark = MARKS[state];
  const free = as === 'free';
  const ink = state === 'error' ? 'text-red-500' : state === 'warning' ? 'text-amber-500' : INK[as] || 'text-blue-500';
  const badge = Math.max(12, Math.min(20, Math.round(width * 0.45)));
  return (
    <span aria-hidden="true" data-drive={kind} data-state={state || 'unknown'} className={`relative inline-block shrink-0 ${className}`}>
      <svg width={width} height={Math.round((width * 80) / 54)} viewBox="0 0 54 80" className={`block ${ink}`} fill="none" stroke="currentColor" stroke-width="2.4">
        <rect x="1.5" y="1.5" width="51" height="77" rx="6" fill="currentColor" fill-opacity={free ? 0 : 0.13} stroke-dasharray={free ? '5 4' : undefined} />
        {kind === 'hdd'
          ? <g><circle cx="27" cy="29" r="18" /><circle cx="27" cy="29" r="4.5" fill="currentColor" /><path d="M41 62L30 34" stroke-width="3" stroke-linecap="round" /><circle cx="42" cy="65" r="4" /></g>
          : <g><rect x="13" y="13" width="28" height="18" rx="2.5" /><rect x="13" y="38" width="28" height="18" rx="2.5" /><path d="M15 68h24" stroke-width="3" stroke-dasharray="3 3" /></g>}
      </svg>
      {mark && !free && (
        <span className={`absolute -top-1.5 -right-1.5 rounded-full grid place-items-center text-white ${mark[0]}`} style={{ width: `${badge}px`, height: `${badge}px` }}>
          <Icon icon={mark[1]} size={Math.round(badge * 0.62)} />
        </span>
      )}
    </span>
  );
};

export default DrivePic;
