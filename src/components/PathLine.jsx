import { h, Fragment } from 'preact';
import { Icon } from '../icons';

// A way from here to there as a small line: this device - router - internet.
// Each point carries its state, and the line before it that state's colour,
// so where it breaks is seen.
//
// points: [{ id, icon, label, detail, state, says }]
//   state   ok, error, warning, off (not on this way), unknown (never green:
//           nobody has looked)
//   says    the state in words: the tooltip, and what a screen reader reads
const DOT = {
  ok: 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40',
  warning: 'text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40',
  error: 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40',
  off: 'text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5',
  unknown: 'text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10',
};
const BAR = { ok: 'bg-green-600', warning: 'bg-amber-500', error: 'bg-red-500', off: 'bg-gray-300 dark:bg-white/15', unknown: 'bg-gray-300 dark:bg-white/20' };
const MARK = { ok: 'check', warning: 'warning', error: 'close' };

const PathLine = ({ points, label, className = '' }) => (
  <ol aria-label={label} className={`flex items-start w-full min-w-0 ${className}`}>
    {points.map((p, i) => (
      <Fragment key={p.id}>
        {i > 0 && (
          <li aria-hidden="true" className="flex-1 min-w-3 mt-[13px] flex items-center">
            <span className={`h-0.5 w-full rounded-full ${BAR[p.state] || BAR.unknown}`} />
          </li>
        )}
        <li data-point={p.id} data-state={p.state} title={p.says} className="flex flex-col items-center text-center min-w-0 max-w-[40%] px-1">
          <span className={`relative grid place-items-center w-7 h-7 rounded-full ${DOT[p.state] || DOT.unknown}`}>
            <Icon icon={p.icon} size={15} />
            {MARK[p.state] && (
              <span className={`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${BAR[p.state]}`}><Icon icon={MARK[p.state]} size={9} /></span>
            )}
          </span>
          <span className="mt-1 text-xs font-medium text-gray-900 dark:text-gray-100 max-w-full truncate">{p.label}</span>
          {p.detail && <span className="text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere">{p.detail}</span>}
          {p.says && <span className="sr-only">{p.says}</span>}
        </li>
      </Fragment>
    ))}
  </ol>
);

export default PathLine;
