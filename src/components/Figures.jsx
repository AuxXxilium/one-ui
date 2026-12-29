import { h } from 'preact';
import { Icon } from '../icons';

// The readings of a card as a row of figures: a big value with its word under
// it (never cut: it wraps). They share the width, so the row is always filled;
// where they do not all fit they go on in equal columns. All of a row are of
// one height, their values on one line (the owner, 2026-12-29).
//
//   items   [{ label, value, sub, title, tone }]; a falsy item, and one whose
//           value is null, undefined, false or '', is left out
//           sub: a small pill beside the word for something short that belongs
//           to the reading ("CPU 1", "limited"). It never takes a line of its
//           own: without room beside the word it is in the tooltip alone. A
//           limit ("of 105 W", "at most 1708 MHz") is no pill, it goes into
//           title
//           tone: ok, warn or bad
//   large   how many of them, from the first, are large; the others stand in
//           the size of text on the same line (all)
//   least   the narrowest a figure may get, in px
//   tiles   each on a ground of its own, its word with a small picture above
//           the value: the figures under the sentence of a StateCard. An item
//           then has icon and hue (a text colour class)
const TONE = { ok: 'text-green-700 dark:text-green-400', warn: 'text-amber-700 dark:text-amber-400', bad: 'text-red-600 dark:text-red-400' };

// The pill, in what its line has left: a line of its own height that shows
// nothing past it, with a first piece of no width, so a pill without room
// falls out of sight instead of being cut or making the figure higher.
const Pill = ({ children }) => (
  <dd className="oui-figure-pill flex h-[1.125rem] min-w-0 flex-[1_0_0] flex-wrap overflow-hidden">
    <i aria-hidden="true" className="h-full w-px" />
    <span className="whitespace-nowrap rounded-md bg-gray-200/70 px-1.5 text-[11px] leading-[1.125rem] tabular-nums text-gray-600 dark:bg-white/[0.08] dark:text-gray-300">{children}</span>
  </dd>
);

const titleOf = (x) => [x.title, typeof x.sub === 'string' && x.sub].filter(Boolean).join('\n') || undefined;

const Figures = ({ items, label, least = 92, large = Infinity, tiles = false, className = '' }) => {
  const rows = (items || []).filter((x) => x && x.value !== null && x.value !== undefined && x.value !== false && x.value !== '');
  if (!rows.length) return null;
  if (tiles) {
    return (
      <dl aria-label={label} className={`oui-figures grid gap-2 min-w-0 ${className}`} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${Math.max(least, 128)}px), 1fr))` }}>
        {rows.map((x) => (
          <div key={x.label} title={titleOf(x)} className="min-w-0 flex flex-col gap-0.5 rounded-xl bg-gray-100/80 px-3 py-2 dark:bg-white/[0.05]">
            <dt className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">{x.icon && <Icon icon={x.icon} size={14} className={`shrink-0 ${x.hue || ''}`} />}<span className="min-w-0 wrap-break-word">{x.label}</span></dt>
            <div className="mt-auto flex items-center gap-1.5">
              <dd className={`min-w-0 truncate text-lg font-bold leading-tight tabular-nums ${TONE[x.tone] || 'text-gray-900 dark:text-white'}`}>{x.value}</dd>
              {x.sub && <Pill>{x.sub}</Pill>}
            </div>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl aria-label={label} className={`oui-figures grid gap-x-3 gap-y-3 min-w-0 ${className}`} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${least}px), 1fr))` }}>
      {rows.map((x, i) => (
        <div key={x.label} title={titleOf(x)} className="min-w-0 flex flex-col">
          <div className="order-2 flex items-start gap-1.5">
            <dt className="min-w-0 text-xs leading-[1.125rem] text-gray-500 dark:text-gray-400 wrap-break-word hyphens-auto">{x.label}</dt>
            {x.sub && <Pill>{x.sub}</Pill>}
          </div>
          <dd className={`truncate leading-[1.40625rem] tabular-nums ${i < large ? 'text-lg font-bold' : 'text-sm font-semibold'} ${TONE[x.tone] || 'text-gray-900 dark:text-white'}`}>{x.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default Figures;
