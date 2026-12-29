import { h } from 'preact';
import { Icon } from '../icons';

// The readings of a card as a row of figures: a big value with its word under
// it (never cut: it wraps), and a small pill beside the word where there is more to say. They share the width, so the row is always filled; where they do not all
// fit they go on in equal columns.
//
//   items   [{ label, value, sub, title, tone }]; a falsy item, and one whose
//           value is null, undefined, false or '', is left out
//           sub: the pill ("of 46.5 GB"); tone ok, warn or bad
//   wrap    a long pill goes on under itself instead of being cut
//   large   how many of them, from the first, are large; the others stand in
//           the size of text on the same line (all)
//   least   the narrowest a figure may get, in px
//   tiles   each on a ground of its own, its word with a small picture above
//           the value: the figures under the sentence of a StateCard. An item
//           then has icon and hue (a text colour class)
const TONE = { ok: 'text-green-700 dark:text-green-400', warn: 'text-amber-700 dark:text-amber-400', bad: 'text-red-600 dark:text-red-400' };

const Figures = ({ items, label, least = 92, large = Infinity, wrap = false, tiles = false, className = '' }) => {
  const rows = (items || []).filter((x) => x && x.value !== null && x.value !== undefined && x.value !== false && x.value !== '');
  if (!rows.length) return null;
  const pill = `max-w-full rounded-md bg-gray-200/70 px-1.5 text-[11px] leading-[1.125rem] tabular-nums text-gray-600 dark:bg-white/[0.08] dark:text-gray-300 ${wrap ? 'wrap-anywhere' : 'truncate'}`;
  if (tiles) {
    return (
      <dl aria-label={label} className={`oui-figures grid gap-2 min-w-0 ${className}`} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${Math.max(least, 128)}px), 1fr))` }}>
        {rows.map((x) => (
          <div key={x.label} title={x.title} className="min-w-0 flex flex-wrap items-center content-start gap-x-2 gap-y-0.5 rounded-xl bg-gray-100/80 px-3 py-2 dark:bg-white/[0.05]">
            <dt className="flex w-full items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">{x.icon && <Icon icon={x.icon} size={14} className={`shrink-0 ${x.hue || ''}`} />}<span className="min-w-0 wrap-break-word">{x.label}</span></dt>
            <dd className={`min-w-0 truncate text-lg font-bold leading-tight tabular-nums ${TONE[x.tone] || 'text-gray-900 dark:text-white'}`}>{x.value}</dd>
            {x.sub && <dd className={pill}>{x.sub}</dd>}
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl aria-label={label} className={`oui-figures grid gap-x-3 gap-y-3 min-w-0 ${className}`} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${least}px, 1fr))` }}>
      {rows.map((x, i) => (
        <div key={x.label} title={x.title} className="min-w-0 flex flex-wrap items-center content-start gap-x-1.5 gap-y-0.5">
          <dt className="order-2 text-xs text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto">{x.label}</dt>
          <dd className={`order-1 w-full truncate leading-[1.40625rem] tabular-nums ${i < large ? 'text-lg font-bold' : 'text-sm font-semibold'} ${TONE[x.tone] || 'text-gray-900 dark:text-white'}`}>{x.value}</dd>
          {x.sub && <dd className={`order-3 ${pill}`}>{x.sub}</dd>}
        </div>
      ))}
    </dl>
  );
};

export default Figures;
