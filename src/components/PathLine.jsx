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
//   line    the state of the way to this point where it is not the point's own
//   note    a word on that way, under its line ("2.5 Gb/s"; large only)
//   self    this device: in the accent (large only)
//   onClick the point is a button
//
// large: big glyph tiles instead of the small round ones, for a card that is
// about the way. A tile is marked only where something is wrong; what is fine
// is said by the green line and the detail. size: px of a tile (48).
const DOT = {
  ok: 'text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/40',
  warning: 'text-amber-700 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/40',
  error: 'text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-900/40',
  off: 'text-gray-400 bg-gray-200/70 dark:text-gray-500 dark:bg-white/5',
  unknown: 'text-gray-500 bg-gray-200/70 dark:text-gray-400 dark:bg-white/10',
};
const BAR = { ok: 'bg-green-600', warning: 'bg-amber-500', error: 'bg-red-500', off: 'bg-gray-300 dark:bg-white/15', unknown: 'bg-gray-300 dark:bg-white/20' };
const MARK = { ok: 'check', warning: 'warning', error: 'close' };

// A long word under a picture is written smaller where there is little room,
// not broken in two: "Uygulamalar", "Приложения".
const wordSize = (label) => {
  const n = typeof label === 'string' ? Math.max(0, ...label.split(/\s+/).map((w) => w.length)) : 0;
  return n > 12 ? 'text-[10px] tracking-tight @sm:text-[11px]' : n > 9 ? 'text-[11px] tracking-tight @sm:text-xs' : 'text-xs';
};

const Large = ({ points, label, size, className }) => (
  <ol aria-label={label} className={`flex items-start justify-center w-full min-w-0 ${className}`}>
    {points.map((p, i) => {
      const Tag = p.onClick ? 'button' : 'span';
      const wrong = p.state === 'error' || p.state === 'warning';
      return (
        <Fragment key={p.id}>
          {i > 0 && (
            <li aria-hidden="true" data-line={p.line || p.state} className="flex-1 min-w-4 max-w-36 text-center" style={{ paddingTop: `${size / 2 - 9}px` }}>
              <span className="h-[18px] flex items-center"><span className={`h-0.5 w-full rounded-full ${BAR[p.line || p.state] || BAR.unknown}`} /></span>
              {p.note && <span className="block text-[11px] -mx-5 text-gray-500 dark:text-gray-400 whitespace-nowrap">{p.note}</span>}
            </li>
          )}
          <li data-point={p.id} data-state={p.state} className="w-[78px] @sm:w-[92px]" style={{ minWidth: `${size + 12}px` }}>
            <Tag type={p.onClick ? 'button' : undefined} onClick={p.onClick} title={p.says} className="group/pt w-full flex flex-col items-center text-center rounded-xl">
              <span style={{ width: `${size}px`, height: `${size}px` }} className={`relative rounded-2xl grid place-items-center transition-colors ${p.self ? 'bg-blue-500 text-onaccent' : `bg-gray-100 dark:bg-white/[0.07] ${p.state === 'off' || p.state === 'unknown' ? 'text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-200'}`} ${p.onClick && !p.self ? 'group-hover/pt:bg-gray-200 dark:group-hover/pt:bg-white/[0.12]' : ''}`}>
                <Icon icon={p.icon} size={Math.round(size * 0.46)} />
                {wrong && <span className={`absolute -top-1.5 -right-1.5 grid place-items-center w-[18px] h-[18px] rounded-full text-white ${BAR[p.state]}`}><Icon icon={MARK[p.state]} size={11} /></span>}
              </span>
              <span className={`mt-1.5 ${wordSize(p.label)} leading-tight font-semibold text-gray-900 dark:text-white max-w-full line-clamp-2 break-words`}>{p.label}</span>
              {p.detail && <span className="text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere tabular-nums">{p.detail}</span>}
              {p.says && <span className="sr-only">{p.says}</span>}
            </Tag>
          </li>
        </Fragment>
      );
    })}
  </ol>
);

const PathLine = ({ points, label, large, size = 48, className = '' }) => (large ? <Large points={points} label={label} size={size} className={className} /> : (
  <ol aria-label={label} className={`flex items-start w-full min-w-0 ${className}`}>
    {points.map((p, i) => (
      <Fragment key={p.id}>
        {i > 0 && (
          <li aria-hidden="true" className="flex-1 min-w-3 mt-[13px] flex items-center">
            <span className={`h-0.5 w-full rounded-full ${BAR[p.line || p.state] || BAR.unknown}`} />
          </li>
        )}
        <li data-point={p.id} data-state={p.state} title={p.says} className="flex flex-col items-center text-center min-w-0 max-w-[40%] px-1">
          <span className={`relative grid place-items-center w-7 h-7 rounded-full ${DOT[p.state] || DOT.unknown}`}>
            <Icon icon={p.icon} size={15} />
            {MARK[p.state] && (
              <span className={`absolute -right-1 -bottom-1 grid place-items-center w-3.5 h-3.5 rounded-full text-white ${BAR[p.state]}`}><Icon icon={MARK[p.state]} size={9} /></span>
            )}
          </span>
          <span className="mt-1 text-xs font-medium leading-tight text-gray-900 dark:text-gray-100 max-w-full wrap-break-word hyphens-auto">{p.label}</span>
          {p.detail && <span className="text-[11px] leading-tight text-gray-500 dark:text-gray-400 max-w-full wrap-anywhere">{p.detail}</span>}
          {p.says && <span className="sr-only">{p.says}</span>}
        </li>
      </Fragment>
    ))}
  </ol>
));

export default PathLine;
