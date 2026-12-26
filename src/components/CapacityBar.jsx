import { h } from 'preact';
import { SAFE_BG } from './Drawings';

// Where the space of several drives goes: what can be used in the accent,
// what the protection takes green (violet beside a green accent), what is left over grey - the colours
// DriveRow draws the drives in.
//
// parts: [{ id, label, value, text, tone }]: tone use, safe or idle; value a
// number (their sum is the whole bar), text how it is written ("14.6 TB"). A
// part of 0 keeps its place in the legend, so nothing jumps as drives are
// chosen.
const FILL = { use: 'bg-blue-500', safe: SAFE_BG, idle: 'bg-gray-300 dark:bg-white/20' };

const CapacityBar = ({ parts, label, note, className = '' }) => {
  const list = parts.filter(Boolean);
  const sum = list.reduce((n, p) => n + Math.max(0, p.value || 0), 0);
  return (
    <div className={`min-w-0 ${className}`}>
      <div className="flex h-2 rounded-full overflow-hidden bg-gray-200 dark:bg-white/10" role="img"
        aria-label={`${label ? `${label}: ` : ''}${list.map((p) => `${p.label} ${p.text}`).join(', ')}`}>
        {sum > 0 && list.map((p) => (p.value > 0 ? (
          <div key={p.id || p.label} data-part={p.tone} className={`${FILL[p.tone] || FILL.idle} transition-[width] duration-300 motion-reduce:transition-none`} style={{ width: `${(p.value / sum) * 100}%` }} />
        ) : null))}
      </div>
      <div className="flex flex-wrap gap-x-4 mt-1.5 text-xs text-gray-600 dark:text-gray-300" aria-hidden="true">
        {list.map((p) => (
          <span key={p.id || p.label} title={p.title} className="whitespace-nowrap">
            <i className={`inline-block w-2 h-2 rounded-full mr-1.5 ${FILL[p.tone] || FILL.idle}`} />{p.label} <b className="font-semibold tabular-nums">{p.text}</b>
          </span>
        ))}
        {note && <span className="text-gray-500 dark:text-gray-400">{note}</span>}
      </div>
    </div>
  );
};

export default CapacityBar;
