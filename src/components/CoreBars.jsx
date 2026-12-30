import { h } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { t, formatPercent } from '../i18n';

// The threads of a CPU as upright bars, each filled by its load. They always
// fill the width they have. One that is switched off is an empty dashed frame.
//
//   cores    [{ id, pct, off, kind, title, value, short }]; pct null: no reading
//            value: the figure under the bar ("3.84", "22%"), short: the same
//            for a narrow one ("3.8", "22"); sub, subShort: a second
//            figure under it, quieter; name: a word over the bar ("12")
//            kind: a word that groups them ("P-cores"). The groups stand
//            beside each other in one row, each with the same share of it
//            under its own word; where a bar would get narrower than MIN there,
//            they go under each other, each over the whole width
//   tone     (pct) => a background class, for bars that are not a load
//   height   of a bar; less where the bars take more than two rows
//   onClick  (core) => ... makes each bar a button (a core to switch)
//   pressed  with onClick: (core) => boolean
const MIN = 12;
const MIN_FIGURE = 18;
const WIDE = 32;
const GAP = 4;
const BETWEEN = 20;
// A thread at its limit is at work, not broken: amber at most.
const loadTone = (p) => (p >= 90 ? 'bg-amber-500' : 'bg-blue-500');

const roomFor = (width, min) => Math.max(1, Math.floor((width + GAP) / (min + GAP)));

// How many bars of n stand in a row of this width: all of them where they fit,
// else a number that leaves no gap in the last row where there is one.
export const barsPerRow = (n, width, min = MIN) => {
  const room = roomFor(width, min);
  if (n <= room) return n;
  for (let per = room; per >= room / 2; per -= 1) if (n % per === 0) return per;
  return Math.ceil(n / Math.ceil(n / room));
};

// The groups beside each other or not, and the bars per row of each.
export const coreLayout = (counts, width, min = MIN) => {
  const share = (width - BETWEEN * (counts.length - 1)) / counts.length;
  const beside = counts.length > 1 && counts.every((n) => n <= roomFor(share, min));
  const per = counts.map((n) => (beside ? n : barsPerRow(n, width, min)));
  return { beside, per, wide: per.map((n) => ((beside ? share : width) + GAP) / n - GAP), rows: beside ? 1 : Math.max(...counts.map((n, i) => Math.ceil(n / per[i]))) };
};

const Bar = ({ c, height, wide, small, figures, tone, onClick, pressed }) => {
  const Tag = onClick ? 'button' : 'span';
  const says = c.title || `CPU ${c.id}: ${c.off ? t('off') : c.pct == null ? '–' : formatPercent(Math.round(c.pct))}`;
  const bar = (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick ? () => onClick(c) : undefined} aria-pressed={onClick && pressed ? !!pressed(c) : undefined}
      title={says} data-core={c.id} style={{ height: `${height}px` }}
      className={`relative block w-full min-w-0 ${wide < 18 ? 'rounded-[4px]' : 'rounded-md'} overflow-hidden ${c.off ? 'border border-dashed border-gray-400/70 dark:border-white/25' : 'bg-gray-200/80 dark:bg-white/[0.08]'}`}>
      {!c.off && c.pct != null && <span className={`absolute inset-x-0 bottom-0 transition-[height] duration-500 ${tone(c.pct)}`} style={{ height: `${Math.max(3, Math.min(100, c.pct))}%` }} />}
      <span className="sr-only">{says}</span>
    </Tag>
  );
  if (!figures && c.name == null) return bar;
  return (
    <div className="min-w-0">
      {c.name != null && <span aria-hidden="true" className="block mb-0.5 text-center text-[10px] leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400">{c.name}</span>}
      {bar}
      {figures && <span aria-hidden="true" className={`oui-core-figure block mt-0.5 text-center leading-tight whitespace-nowrap tabular-nums text-gray-700 dark:text-gray-300 ${small ? 'text-[10px]' : 'text-xs'}`}>{c.off ? t('off') : (small && c.short) || c.value || '–'}</span>}
      {c.sub != null && <span aria-hidden="true" className={`oui-core-figure block text-center leading-tight whitespace-nowrap tabular-nums text-gray-500 dark:text-gray-400 ${small ? 'text-[10px]' : 'text-xs'}`}>{(small && c.subShort) || c.sub}</span>}
    </div>
  );
};

const CoreBars = ({ cores, height = 56, label, tone = loadTone, onClick, pressed, className = '' }) => {
  const box = useRef(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    const read = () => setWidth(el.clientWidth);
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const groups = [...new Set(cores.map((c) => c.kind || ''))].map((kind) => [kind, cores.filter((c) => (c.kind || '') === kind)]);
  const figures = cores.some((c) => c.value != null);
  const { beside, per, wide, rows } = coreLayout(groups.map(([, own]) => own.length), width || 320, figures ? MIN_FIGURE : MIN);
  // One size of figures for all of them, the one the narrowest needs.
  const small = Math.min(...wide) < WIDE;
  const tall = rows > 2 ? Math.max(20, Math.round((height * 2) / rows)) : height;
  return (
    <div ref={box} role="group" aria-label={label} data-beside={beside} className={`oui-cores grid min-w-0 ${className}`}
      style={{ gap: beside ? `${BETWEEN}px` : '12px', gridTemplateColumns: `repeat(${beside ? groups.length : 1}, minmax(0, 1fr))` }}>
      {groups.map(([kind, own], i) => (
        <div key={kind} data-kind={kind} className="min-w-0">
          {kind && <div className="mb-1 text-xs text-gray-500 dark:text-gray-400">{kind}</div>}
          <div className="grid" style={{ gap: `${GAP}px`, gridTemplateColumns: `repeat(${per[i]}, minmax(0, 1fr))` }}>
            {own.map((c) => <Bar key={c.id} c={c} height={tall} wide={wide[i]} small={small} figures={figures} tone={tone} onClick={onClick} pressed={pressed} />)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CoreBars;
