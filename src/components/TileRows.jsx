import { h, toChildArray } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';

// Tiles beside each other in rows that are always full: as many across as fit,
// the rest shared out so that no tile stands alone under the others (five with
// room for four are three and two), and the tiles of a shorter row are wider.
//   min   how narrow a tile may get, in px
//   gap   between them, in px
//   max   the most in one row

// How many tiles each row holds, the longer rows first; one left over (seven,
// two across) is the first, across the top.
export const rowsOf = (n, across) => {
  if (n < 1) return [];
  const rows = Math.ceil(n / Math.max(1, across));
  const each = Math.floor(n / rows);
  const out = Array.from({ length: rows }, (_, i) => each + (i < n % rows ? 1 : 0));
  return out[0] > 1 && out[rows - 1] === 1 ? [out.pop(), ...out] : out;
};

const TileRows = ({ min = 208, gap = 8, max = 6, className = '', children }) => {
  const box = useRef(null);
  const [across, setAcross] = useState(1);
  const tiles = toChildArray(children).filter((c) => c && typeof c === 'object');
  const measure = () => {
    if (box.current) setAcross(Math.min(max, Math.max(1, Math.floor((box.current.clientWidth + gap) / (min + gap)))));
  };
  useLayoutEffect(measure);
  useLayoutEffect(() => {
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const ro = new ResizeObserver(() => requestAnimationFrame(measure));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const widths = rowsOf(tiles.length, across).flatMap((k) => Array(k).fill(k));
  return (
    <div ref={box} className={`flex flex-wrap ${className}`} style={{ gap: `${gap}px` }}>
      {tiles.map((c, i) => (
        // A hair under the share, so that rounding never moves the last one down.
        <div key={c.key ?? i} className="flex min-w-0 *:w-full" style={{ flex: `1 1 calc((100% - ${(widths[i] - 1) * gap}px) / ${widths[i]} - 0.5px)` }}>{c}</div>
      ))}
    </div>
  );
};

export default TileRows;
