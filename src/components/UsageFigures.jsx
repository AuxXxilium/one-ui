import { h } from 'preact';

// What a store is made of, a memory above all: a slim bar, under it the two or
// three figures that matter in large, and the others smaller. Each figure that
// is a part of the bar carries its colour. Bar and figures spread evenly over
// the height the card has, so nothing is pressed together beside a taller one.
// Four figures of one size stand two by two, never three and one.
//
//   total   what the whole bar stands for
//   items   [{ id, label, text, value, tone, large, title }]; a falsy one is
//           left out. value: its share of the bar, in the order given; without
//           one it is only a figure (a total). text: what the figure says,
//           tone: a background class for its part and its swatch,
//           large: one of the large figures
//   rest    id of the item that is the empty end of the bar: not drawn there
//   label   what the bar shows, for a reader
const Figure = ({ x }) => (
  <div className="min-w-0" title={x.title} data-figure={x.id}>
    <dd className={`tabular-nums break-words text-gray-900 dark:text-white ${x.large ? 'text-lg leading-6 font-bold' : 'text-sm font-semibold'}`}>{x.text}</dd>
    <dt className="mt-0.5 flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400">
      {x.tone && <span aria-hidden="true" className={`mt-[3px] w-2.5 h-2.5 rounded-sm shrink-0 ${x.tone}`} />}
      <span className="min-w-0 break-words">{x.label}</span>
    </dt>
  </div>
);

const Row = ({ items, least, className }) => (items.length ? (
  <dl className={`grid gap-3 ${className}`} style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${items.length === 4 ? `max(${least}px, 34%)` : `${least}px`}, 1fr))` }}>{items.map((x) => <Figure key={x.id} x={x} />)}</dl>
) : null);

const UsageFigures = ({ items, total, rest, label, className = '' }) => {
  const all = (items || []).filter(Boolean);
  const drawn = all.filter((x) => x.value > 0 && x.id !== rest);
  const pct = (v) => (total > 0 ? Math.max(0, Math.min(100, (v / total) * 100)) : 0);
  return (
    <div className={`oui-usage flex-1 min-w-0 flex flex-col justify-evenly gap-4 ${className}`}>
      <div role="img" aria-label={`${label ? `${label}: ` : ''}${all.map((x) => `${x.label} ${x.text}`).join(', ')}`} className="w-full h-5 shrink-0 flex rounded-full overflow-hidden bg-gray-200/80 dark:bg-white/[0.08]">
        {drawn.map((x) => <span key={x.id} data-part={x.id} title={`${x.label}: ${x.text}`} className={`h-full shrink-0 transition-[width] duration-500 ${x.tone}`} style={{ width: `${pct(x.value)}%` }} />)}
      </div>
      <Row items={all.filter((x) => x.large)} least={120} className="shrink-0" />
      <Row items={all.filter((x) => !x.large)} least={84} className="shrink-0" />
    </div>
  );
};

export default UsageFigures;
