import { h } from 'preact';

// A whole and who has how much of it, as one bar with its legend: the memory
// handed out to machines, the space of images and data. What is left stays the
// bar's grey.
//
//   items   [{ id, label, value, text, hue, title }]; value a number, text how
//           it is written; hue "#rrggbb", else from HUES in turn. A part of 0
//           keeps its place in the legend.
//   total   the whole; left out, the parts are the whole
//   rest    { label, text }: what is left, last in the legend
//   height  px of the bar
//   legend  false where the figures stand elsewhere
export const HUES = ['#3b82f6', '#22b8cf', '#a78bfa', '#f59e0b', '#ec4899', '#34d399', '#fb923c', '#94a3b8'];
export const hueOf = (i) => HUES[((i % HUES.length) + HUES.length) % HUES.length];

const Shares = ({ items, total, rest, height = 26, legend = true, label, className = '' }) => {
  const list = (items || []).filter(Boolean).map((x, i) => ({ ...x, hue: x.hue || hueOf(i), value: Math.max(0, Number(x.value) || 0) }));
  const sum = list.reduce((a, x) => a + x.value, 0);
  const all = Math.max(Number(total) || 0, sum) || 1;
  return (
    <div className={`min-w-0 ${className}`}>
      <div role="img" aria-label={label || list.map((x) => `${x.label} ${x.text || x.value}`).join(', ')} className="flex gap-0.5 rounded-xl overflow-hidden bg-gray-200 dark:bg-white/10" style={{ height: `${height}px` }}>
        {list.filter((x) => x.value > 0).map((x) => (
          <span key={x.id || x.label} data-share={x.id || x.label} title={x.title || `${x.label}: ${x.text || x.value}`} className="h-full transition-[width] duration-500" style={{ width: `${(x.value / all) * 100}%`, minWidth: '3px', background: x.hue }} />
        ))}
      </div>
      {legend && (
        <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-600 dark:text-gray-400">
          {[...list, rest && { ...rest, id: '-rest', hue: null }].filter(Boolean).map((x) => (
            <li key={x.id || x.label} title={x.title} className="inline-flex items-center gap-1.5 min-w-0">
              <span aria-hidden="true" className={`w-2.5 h-2.5 rounded-[3px] shrink-0 ${x.hue ? '' : 'bg-gray-300 dark:bg-white/20'}`} style={x.hue ? { background: x.hue } : undefined} />
              <span className="min-w-0 wrap-anywhere">{x.label} <b className="font-semibold tabular-nums text-gray-900 dark:text-white">{x.text}</b></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Shares;
