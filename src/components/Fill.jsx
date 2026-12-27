import { h } from 'preact';
import { useState, useRef, useLayoutEffect } from 'preact/hooks';

// Cards side by side that use their height: the row is as high as the card
// that NEEDS the most, and the others put more of their own content into it
// instead of a hole.
//
// Each of these is a box in a column (a card with `flex flex-col`, stretched by
// its grid). What it needs stands as its min-height; everything beyond hangs
// in it without giving it height. So it never makes its card, and with it the
// row, any higher, and what is measured does not depend on what is shown: no
// loop, and the same answer on every render.
//
//   FillList  as many of its children as fit
//   FillBox   its content drawn larger where there is room
//   FillPick  the first of several ways to show a thing that fits
//
// Measured before the first paint, on every render and on every change of size.
const useFit = (ref, fit) => {
  const now = useRef(fit);
  now.current = fit;
  useLayoutEffect(() => { fit(); });
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') {
      const on = () => now.current();
      window.addEventListener('resize', on);
      return () => window.removeEventListener('resize', on);
    }
    let width = -1;
    const ro = new ResizeObserver(() => {
      const el = ref.current;
      if (!el) return;
      // Another height changes nothing but what hangs in the box; another width
      // can change what it needs, which waits for the next frame (WebKit calls
      // the other way a loop).
      const same = el.clientWidth === width;
      width = el.clientWidth;
      if (same) now.current(); else requestAnimationFrame(() => { if (ref.current) now.current(); });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
};

const need = (el, px) => {
  const v = `${Math.ceil(px)}px`;
  if (el.style.minHeight !== v) { el.style.minHeight = v; el.style.flexBasis = v; }
};

// Its children in rows, as many as the height has room for; the others are not
// there, for nobody. What matters most comes first.
//
//   min      how many are needed whatever happens: they give the box its height
//   tile     the least width of a column in px; none: one column
//   cols     at most so many columns
//   gap      px
//   grow     where all of them are shown and there is room left, each row grows
//            up to so many times its height; what is still left goes evenly
//            between the rows
//   onShown  (shown, all) whenever that changes, for "4 more" in the head
//   weight   its share of the room left, among the boxes of one card
//   as       'ul' for a list. The last one shown has data-last
// A child with data-full has a row to itself.
export const FillList = ({ min = 0, tile, cols = 12, gap = 8, grow = 1.35, weight = 1, onShown, as = 'div', className = '', children, ...rest }) => {
  const box = useRef(null);
  const list = useRef(null);
  const told = useRef('');
  useFit(box, () => {
    const b = box.current;
    const l = list.current;
    if (!b || !l) return;
    const kids = [...l.children];
    const width = b.clientWidth;
    const n = kids.length;
    if (width) {
      const s = l.style;
      const most = tile ? Math.max(1, Math.min(cols, Math.floor((width + gap) / (tile + gap)))) : 1;
      // Two rows' worth or less: the columns that leave the fewest places empty.
      let c = Math.max(1, Math.min(most, n));
      const plain = kids.filter((k) => k.dataset.full === undefined).length;
      if (plain > most && plain <= most * 2) for (let x = most; x > most / 2; x -= 1) if (plain % x === 0) { c = x; break; }
      s.gridTemplateColumns = `repeat(${c}, minmax(0, 1fr))`;
      s.gridTemplateRows = '';
      s.alignContent = 'start';
      kids.forEach((k) => { k.style.display = ''; k.style.gridColumn = k.dataset.full !== undefined ? '1 / -1' : ''; });
      const ends = [];
      kids.forEach((k) => ends.push(Math.max(ends[ends.length - 1] || 0, k.offsetTop + k.offsetHeight)));
      const must = Math.min(min, n);
      need(b, must ? ends[must - 1] : 0);
      const height = b.clientHeight;
      let k = must;
      while (k < n && ends[k] <= height + 1) k += 1;
      // A row begun is a row finished.
      const top = k ? kids[k - 1].offsetTop : 0;
      while (k < n && kids[k].offsetTop === top) k += 1;
      let place = 0;
      kids.forEach((el, i) => {
        if (i >= k) { el.style.display = 'none'; delete el.dataset.last; return; }
        if (i === k - 1) el.dataset.last = ''; else delete el.dataset.last;
        if (el.dataset.full !== undefined) { place = 0; return; }
        // The last one of a row takes what the row has left.
        const next = kids[i + 1];
        if (c > 1 && place < c - 1 && (i === k - 1 || next.dataset.full !== undefined)) { el.style.gridColumn = `span ${c - place}`; place = 0; } else place = (place + 1) % c;
      });
      const rows = [];
      for (let i = 0; i < k; i += 1) {
        const y = kids[i].offsetTop;
        const last = rows[rows.length - 1];
        if (last && last.y === y) last.h = Math.max(last.h, kids[i].offsetHeight); else rows.push({ y, h: kids[i].offsetHeight });
      }
      const left = height - (k ? ends[k - 1] : 0);
      if (left > 1 && rows.length) {
        const each = left / rows.length;
        s.gridTemplateRows = rows.map((r) => `${Math.floor(r.h + Math.min(each, r.h * (grow - 1)))}px`).join(' ');
        s.alignContent = rows.length > 1 ? 'space-between' : 'center';
      }
      const say = `${k}/${n}`;
      if (told.current !== say) { told.current = say; if (onShown) onShown(k, n); }
    }
  });
  const Tag = as;
  return (
    <div ref={box} className={`relative min-w-0 ${className}`} style={{ flexGrow: weight, flexShrink: 0 }}>
      <Tag ref={list} {...rest} className="absolute inset-0 grid" style={{ gap: `${gap}px` }}>{children}</Tag>
    </div>
  );
};

// One thing, drawn larger where there is room: children(extra) gets the px it
// may add to its height, 0 where there are none.
//
//   rows   how many times it adds them (three rows of pictures)
//   most   the most of them
//   weight as in FillList; 0 keeps it at its own height
export const FillBox = ({ rows = 1, most = 48, weight = 1, className = '', children }) => {
  const box = useRef(null);
  const inner = useRef(null);
  const rounds = useRef({ at: 0, n: 0 });
  const [extra, setExtra] = useState(0);
  useFit(box, () => {
    const b = box.current;
    if (!b || !b.clientWidth) return;
    const base = inner.current.offsetHeight - extra * rows;
    need(b, base);
    const next = Math.max(0, Math.min(most, Math.floor((b.clientHeight - base) / rows / 4) * 4));
    // What wraps differently when it is larger could go back and forth for
    // ever: after a few rounds in one second it only gets smaller.
    const now = Date.now();
    if (now - rounds.current.at > 1000) rounds.current = { at: now, n: 0 };
    if (next === extra || (next > extra && rounds.current.n > 4)) return;
    rounds.current.n += 1;
    setExtra(next);
  });
  return (
    <div ref={box} className={`relative min-w-0 ${className}`} style={{ flexGrow: weight, flexShrink: 0 }}>
      <div ref={inner} className="absolute inset-x-0 top-1/2 -translate-y-1/2">{children(extra)}</div>
    </div>
  );
};

// ways: what to show, the fullest first, each a column of its own (boxes of
// this file in it work). The first one that fits; the last one is what the card
// needs. The others stay for measuring, unseen and out of reach.
export const FillPick = ({ ways, onPick, className = '' }) => {
  const box = useRef(null);
  const told = useRef(-1);
  const [at, setAt] = useState(ways.length - 1);
  const shown = Math.min(at, ways.length - 1);
  useFit(box, () => {
    const b = box.current;
    if (!b || !b.clientWidth) return;
    const heights = [...b.children].map((el) => {
      el.style.height = 'auto';
      const px = el.offsetHeight;
      el.style.height = '';
      return px;
    });
    need(b, heights[heights.length - 1]);
    const fits = heights.findIndex((px) => px <= b.clientHeight + 1);
    const next = fits === -1 ? ways.length - 1 : fits;
    if (next !== at) setAt(next);
    if (told.current !== next) { told.current = next; if (onPick) onPick(next); }
  });
  return (
    <div ref={box} className={`relative min-w-0 ${className}`} style={{ flexGrow: 1, flexShrink: 0 }}>
      {ways.map((w, i) => (
        <div key={i} aria-hidden={i === shown ? undefined : 'true'} className={`absolute inset-x-0 top-0 h-full flex flex-col ${i === shown ? '' : 'invisible'}`}>{w}</div>
      ))}
    </div>
  );
};
