import { h } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';

// Who is connected with whom, as a map read from left to right: the internet -
// this app - the addresses behind it; the home network - LAN or NAT - the
// machines. Columns of points, and lines from one column to the next.
//
//   columns  [[{ id, icon, image, label, detail, detailTone, hue, self, state,
//               size, title, onClick, extra }], ...]
//            state  ok, warning, error: a mark at the point; off: dimmed
//            self   this app, in the accent; hue "#rrggbb" its own colour
//            extra  what stands at the right of a point in the last column;
//            below  true: on a narrow map it stands under the words instead
//   links    [{ from, to, state, title }]; state ok, warning, error, busy (in the
//            accent), off (grey and dashed: nothing goes there now), unknown
//            (grey)
//   A map of four columns is as wide as its card (the internet - the router -
//   the ports - this app).
//   row      the least height of a point's row, in px
//
// A point of the last column is a line of its own, picture and words beside
// each other. In the columns before it the words stand under the picture, from
// 28 rem on (an @container around it) beside it, unless the column has one
// point only: there the picture is in the middle of the height whatever stands
// under it, so the line between two such points is straight. What the lines say is said
// in words by each point's detail. A name wraps between its words and after a
// hyphen or a dot, never inside a word: a word too long for its line ends in
// "..." and has the whole name as its tooltip.
//
// From 28 rem on a map whose last column has no extra stands in the middle of
// its card: with three columns the one in the middle is exactly there, the two
// beside it equally wide. The pictures of a column are on one line. With an
// extra the last column takes what is left, up to the right edge.
const LINE = { ok: 'text-green-600', warning: 'text-amber-500', error: 'text-red-500', busy: 'text-blue-500', off: 'text-gray-400 dark:text-gray-500', unknown: 'text-gray-400 dark:text-gray-500' };
const TEXT = { ok: 'text-green-700 dark:text-green-400', warning: 'text-amber-700 dark:text-amber-400', error: 'text-red-600 dark:text-red-400' };
const MARK = { ok: ['bg-green-600', 'check'], warning: ['bg-amber-500', 'warning'], error: ['bg-red-500', 'close'] };

const Glyph = ({ p, size }) => (
  <span data-glyph className={`relative shrink-0 grid place-items-center rounded-2xl ${p.state === 'off' ? 'opacity-55' : ''} ${
    p.self && !p.image ? 'bg-blue-500 text-onaccent' : p.hue || p.image ? '' : 'bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200'}`}
  style={{ width: `${size}px`, height: `${size}px`, ...(p.hue && !p.self && !p.image ? { color: p.hue, background: `${p.hue}26` } : {}) }}>
    {p.image ? <img src={p.image} alt="" className="w-full h-full object-contain" /> : <Icon icon={p.icon} size={Math.round(size * 0.46)} />}
    {MARK[p.mark || p.state] && <span aria-hidden="true" className={`absolute -bottom-1 -right-1 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${MARK[p.mark || p.state][0]}`}><Icon icon={MARK[p.mark || p.state][1]} size={11} /></span>}
  </span>
);

// Each part of a name that may stand on a line of its own is a box that is not
// broken.
const nameParts = (label) => (typeof label !== 'string' ? label : label.split(/\s+/).filter(Boolean).flatMap((word, i) => [
  i ? ' ' : null,
  ...word.match(/[^-./_]*[-./_]+|[^-./_]+/g).map((part, j) => <span key={`${i}.${j}`} data-part className="inline-block max-w-full truncate align-bottom">{part}</span>),
]));

const Point = ({ p, first, last, alone, mid }) => {
  const Tag = p.onClick ? 'button' : 'div';
  const under = !last && alone;
  return (
    <div data-point={p.id} data-state={p.state} className={`min-w-0 flex items-center ${last && p.below ? 'flex-wrap gap-x-3 gap-y-1 py-2 @md:flex-nowrap @md:py-0' : 'gap-3'} ${last ? '' : `justify-center ${!alone || (first && mid) ? '@md:justify-start' : ''}`}`}>
      <Tag type={p.onClick ? 'button' : undefined} onClick={p.onClick} title={p.title}
        className={`min-w-0 max-w-full items-center rounded-xl ${under ? 'grid grid-rows-[1fr_auto_1fr] justify-items-center' : 'flex'} ${last ? `gap-2.5 text-left ${p.below ? 'basis-full @md:basis-0 @md:flex-1' : 'flex-1'}` : under ? 'text-center' : 'flex-col text-center @md:flex-row @md:text-left @md:gap-2.5'} ${p.onClick ? 'transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]' : ''}`}>
        {under && <span aria-hidden="true" />}
        <Glyph p={p} size={p.size || (under ? 52 : 42)} />
        <span data-words className={`min-w-0 max-w-full ${last ? '' : under ? 'mt-1.5 self-start' : 'mt-1 @md:mt-0'}`}>
          <span data-name={typeof p.label === 'string' ? p.label : undefined} className={`block font-semibold leading-tight text-gray-900 dark:text-white ${last ? 'text-sm line-clamp-2' : under ? 'text-xs' : 'text-xs @md:text-sm'}`}>{nameParts(p.label)}</span>
          {p.detail && <span className={`block mt-0.5 leading-tight wrap-anywhere tabular-nums ${last ? 'text-xs' : 'text-[11px] @md:text-xs'} ${TEXT[p.detailTone] || 'text-gray-500 dark:text-gray-400'}`}>{p.detail}</span>}
        </span>
      </Tag>
      {p.below ? <div className="pl-[52px] @md:pl-0 @md:shrink-0">{p.extra}</div> : p.extra}
    </div>
  );
};

// The lines are drawn from picture to picture as they really stand: from the
// right edge of a point (its words where they stand beside the picture) to the
// left edge of the next one's picture.
const useWires = (box, links, key) => {
  const [paths, setPaths] = useState([]);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const read = () => {
      el.querySelectorAll('[data-name]').forEach((n) => {
        if ([...n.querySelectorAll('[data-part]')].some((s) => s.scrollWidth > s.clientWidth)) n.title = n.dataset.name;
        else n.removeAttribute('title');
      });
      const o = el.getBoundingClientRect();
      const at = (id) => [...el.querySelectorAll('[data-point]')].find((p) => p.dataset.point === id);
      const next = links.map((l) => {
        const a = at(l.from); const b = at(l.to);
        if (!a || !b) return null;
        const g = a.querySelector('[data-glyph]').getBoundingClientRect();
        const w = a.querySelector('[data-words]').getBoundingClientRect();
        const t = b.querySelector('[data-glyph]').getBoundingClientRect();
        const x1 = (w.left >= g.right - 1 && w.width ? w.right + 6 : g.right) - o.left;
        const y1 = g.top + g.height / 2 - o.top;
        const x2 = t.left - o.left;
        const y2 = t.top + t.height / 2 - o.top;
        const m = (x1 + x2) / 2;
        return { id: `${l.from}>${l.to}`, state: l.state || 'ok', d: `M${x1.toFixed(1)} ${y1.toFixed(1)}C${m.toFixed(1)} ${y1.toFixed(1)} ${m.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` };
      }).filter(Boolean);
      setPaths((had) => (JSON.stringify(had) === JSON.stringify(next) ? had : next));
    };
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    el.querySelectorAll('[data-point]').forEach((p) => watch.observe(p));
    return () => watch.disconnect();
  }, [key]);
  return paths;
};

// The columns of a map in the middle: both sides the same width, lines between.
const MIDDLE = {
  2: '@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]',
  3: '@md:grid @md:w-fit @md:max-w-full @md:mx-auto @md:grid-cols-[minmax(0,1fr)_clamp(1rem,22cqi_-_4.5rem,8rem)_auto_clamp(1rem,22cqi_-_4.5rem,8rem)_minmax(0,1fr)]',
  // Four: the third column may hold several with their words beside them, the last is one point.
  4: '@md:grid @md:grid-cols-[auto_minmax(1rem,1fr)_auto_minmax(1.5rem,1fr)_minmax(0,max-content)_minmax(1.5rem,1fr)_auto]',
};

const WayMap = ({ columns, links = [], label, row = 62, wide = false, className = '' }) => {
  const cols = (columns || []).filter((c) => c && c.length);
  const out = [];
  const mid = cols.length > 1 && !cols[cols.length - 1].some((p) => p.extra) ? MIDDLE[cols.length] : undefined;
  const box = useRef(null);
  const paths = useWires(box, links, JSON.stringify([cols.map((c) => c.map((p) => [p.id, p.label, p.detail, p.size, !!p.extra])), links.map((l) => [l.from, l.to, l.state])]));
  cols.forEach((c, i) => {
    const last = i === cols.length - 1;
    if (i) out.push(<div key={`w${i}`} aria-hidden="true" className="flex-1 min-w-4 max-w-5 @md:max-w-48" />);
    out.push(
      <div key={`c${i}`} className={`grid min-w-0 ${last ? (wide ? 'flex-[7_1_0]' : 'flex-[3_1_0]') : c.length === 1 ? `w-16 shrink-0 ${mid && !i ? '@md:w-auto' : '@md:w-24'}` : 'w-[5.5rem] @md:w-auto @md:max-w-52 shrink-0'}`} style={{ gridAutoRows: `minmax(${row}px, 1fr)`, alignItems: 'center' }}>
        {c.map((p) => <Point key={p.id} p={p} first={!i} last={last} alone={c.length === 1} mid={!!mid} />)}
      </div>,
    );
  });
  return <div role="group" aria-label={label} ref={box} className={`relative flex items-stretch gap-1 @md:gap-1.5 w-full min-w-0 ${mid || ''} ${className}`}>
    <svg aria-hidden="true" fill="none" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
      {paths.map((p) => <path key={p.id} data-link={p.id} d={p.d} stroke="currentColor" stroke-width="2" stroke-dasharray={p.state === 'off' ? '5 5' : undefined} className={LINE[p.state] || LINE.unknown} />)}
    </svg>
    {out}
  </div>;
};

export default WayMap;
