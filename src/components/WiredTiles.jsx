import { h, toChildArray } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';
import { rowsOf } from './TileRows';

// What hangs on what: a head at the top (a disk controller, a switch) and its
// tiles below, each joined to it by a line. The rows are TileRows': always
// full, as many across as fit.
//   icon, label, note   the head: its picture, its name, a word beside it
//   title    the head's tooltip
//   min      how narrow a tile may get, in px
//   gap      between the tiles, in px
//   max      the most in one row
//
// One row hangs under the middle of the head. With more, a line runs down the
// left side to the later rows. One tile across, the lines come in from the
// left, as in a list. Without tiles only the head stands there.
const LINE = 'absolute bg-blue-400 dark:bg-blue-600';
const DROP = 14;  // from the line over a row down to its tiles
const SIDE = 14;  // room for the line down the left side
const STEM = 21;  // in a list it comes down from the middle of the head's icon,
const LIST = 34;  // and the tiles stand this far in

const Head = ({ icon, label, note, title, left }) => (
  <div data-head title={title} className={`w-fit max-w-full flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/60 dark:bg-white/[0.07] ${left ? '' : 'mx-auto'}`}>
    {icon && <span className="shrink-0 text-blue-600 dark:text-blue-400"><Icon icon={icon} size={20} /></span>}
    <span className="min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere">{label}</span>
    {note != null && <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">{note}</span>}
  </div>
);

const WiredTiles = ({ icon, label, note, title, min = 208, gap = 8, max = 6, className = '', children }) => {
  const box = useRef(null);
  const [across, setAcross] = useState(1);
  const tiles = toChildArray(children).filter((c) => c && typeof c === 'object');
  const fit = (w) => Math.min(max, Math.max(1, Math.floor((w + gap) / (min + gap))));
  const measure = () => {
    if (!box.current) return;
    const w = box.current.clientWidth;
    // More than one row gives up the room at its side.
    setAcross(tiles.length > fit(w) ? fit(w - SIDE) : fit(w));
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
  }, [tiles.length]);

  const rows = rowsOf(tiles.length, across);
  const list = across === 1;
  const many = list || rows.length > 1;
  let at = 0;
  return (
    <div ref={box} role="group" aria-label={typeof label === 'string' ? label : undefined} className={`min-w-0 ${className}`}>
      <Head icon={icon} label={label} note={note} title={title} left={list} />
      {rows.map((k, r) => {
        const own = tiles.slice(at, at += k);
        const last = r === rows.length - 1;
        // The line down the side: from the first row's line to the last row's.
        const side = many && (list
          ? <span aria-hidden="true" className={LINE} style={{ left: `${STEM}px`, width: '2px', top: 0, height: last ? 'calc(50% + 5px)' : '100%' }} />
          : <span aria-hidden="true" className={LINE} style={{ left: 0, width: '2px', top: r ? 0 : `${DROP}px`, height: last ? `${DROP}px` : r ? '100%' : `calc(100% - ${DROP}px)` }} />);
        return (
          <div key={r} data-row={k} className="relative flex" style={{ gap: `${gap}px`, paddingTop: list ? '8px' : `${2 * DROP}px`, paddingLeft: list ? `${LIST}px` : many ? `${SIDE}px` : undefined }}>
            {side}
            {!r && !list && <span aria-hidden="true" className={LINE} style={{ left: 'calc(50% - 1px)', width: '2px', top: 0, height: `${DROP}px` }} />}
            {own.map((c, i) => (
              <div key={c.key ?? i} data-wired className="relative flex min-w-0 flex-1 basis-0">
                {list ? <span aria-hidden="true" className={LINE} style={{ left: `${STEM - LIST}px`, width: `${LIST - STEM}px`, top: 'calc(50% - 1px)', height: '2px' }} /> : [
                  <span key="d" aria-hidden="true" className={LINE} style={{ left: 'calc(50% - 1px)', width: '2px', top: `-${DROP}px`, height: `${DROP}px` }} />,
                  // Half a tile to each side, where something is there to reach.
                  (i > 0 || many) && <span key="l" aria-hidden="true" className={LINE} style={{ left: i ? `-${gap / 2}px` : `-${SIDE}px`, right: '50%', top: `-${DROP}px`, height: '2px' }} />,
                  i < k - 1 && <span key="r" aria-hidden="true" className={LINE} style={{ left: '50%', right: `-${gap / 2}px`, top: `-${DROP}px`, height: '2px' }} />,
                ]}
                <div className="flex w-full min-w-0 *:w-full">{c}</div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default WiredTiles;
