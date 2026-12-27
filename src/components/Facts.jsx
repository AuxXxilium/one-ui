import { h } from 'preact';

// What is behind "All details": exact values as label and value, in one column
// or, where the box (an @container) has room, two. For a page's main values
// use a picture; this is for the rest.
//
//   items   [[label, value, { title, tone, wide, mono }]]; a falsy item, and
//           one whose value is null, undefined, false or '', is
//           left out
//           tone warn or bad; wide: a row of its own; mono: typewriter face
//   least   for many short ones: as many columns as fit, each at least so many
//           px wide
//   title   a heading over the group
const TONE = { warn: 'text-amber-700 dark:text-amber-400', bad: 'text-red-600 dark:text-red-400' };

const Facts = ({ title, items, least, className = '' }) => {
  const rows = (items || []).filter((r) => r && r[1] !== null && r[1] !== undefined && r[1] !== false && r[1] !== '');
  if (!rows.length) return null;
  return (
    <section aria-label={title} className={`@container min-w-0 ${className}`}>
      {title && <h3 className="mb-1 text-sm font-semibold text-gray-900 dark:text-white">{title}</h3>}
      <dl className={`oui-facts grid ${least ? 'gap-x-6' : 'grid-cols-1 @md:grid-cols-2 gap-x-8'}`} style={least ? { gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${least}px), 1fr))` } : undefined}>
        {rows.map(([label, value, o = {}], i) => (
          <div key={`${i}-${label}`} title={o.title} className={`min-w-0 flex items-baseline justify-between gap-3 py-1.5 border-b border-black/[0.06] dark:border-white/[0.07] ${o.wide ? '@md:col-span-2' : ''}`}>
            <dt className="shrink-0 text-sm text-gray-600 dark:text-gray-400">{label}</dt>
            <dd className={`min-w-0 text-sm text-right wrap-anywhere tabular-nums ${o.mono ? 'font-mono' : ''} ${TONE[o.tone] || 'text-gray-900 dark:text-white'}`}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Facts;
