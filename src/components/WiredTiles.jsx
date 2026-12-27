import { h, toChildArray } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';

// What hangs on what: a head at the top (a disk controller, a switch) and its
// tiles below, each joined to it by a line. What fits beside each other is one
// row under the middle of the head. What does not is a list, one under the
// other with the line down the left, as on a phone (the owner, 2026-12-27).
//   icon, label, note   the head: its picture, its name, a word beside it
//   title    the head's tooltip
//   min      how narrow a tile may get, in px
//   gap      between the tiles, in px
//   max      the most in one row
// Without tiles only the head stands there.
const LINE = 'absolute bg-blue-400 dark:bg-blue-600';
const DROP = 14;  // from the line over a row down to its tiles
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
  const [list, setList] = useState(true);
  const tiles = toChildArray(children).filter((c) => c && typeof c === 'object');
  const measure = () => {
    if (!box.current) return;
    const fit = Math.min(max, Math.floor((box.current.clientWidth + gap) / (min + gap)));
    setList(tiles.length > fit || fit < 2);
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

  return (
    <div ref={box} role="group" aria-label={typeof label === 'string' ? label : undefined} className={`min-w-0 ${className}`}>
      <Head icon={icon} label={label} note={note} title={title} left={list} />
      {list ? tiles.map((c, i) => (
        <div key={c.key ?? i} data-row={1} className="relative flex" style={{ paddingTop: '8px', paddingLeft: `${LIST}px` }}>
          <span aria-hidden="true" className={LINE} style={{ left: `${STEM}px`, width: '2px', top: 0, height: i === tiles.length - 1 ? 'calc(50% + 5px)' : '100%' }} />
          <div data-wired className="relative flex min-w-0 flex-1 basis-0">
            <span aria-hidden="true" className={LINE} style={{ left: `${STEM - LIST}px`, width: `${LIST - STEM}px`, top: 'calc(50% - 1px)', height: '2px' }} />
            <div className="flex w-full min-w-0 *:w-full">{c}</div>
          </div>
        </div>
      )) : tiles.length > 0 && (
        <div data-row={tiles.length} className="relative flex" style={{ gap: `${gap}px`, paddingTop: `${2 * DROP}px` }}>
          <span aria-hidden="true" className={LINE} style={{ left: 'calc(50% - 1px)', width: '2px', top: 0, height: `${DROP}px` }} />
          {tiles.map((c, i) => (
            <div key={c.key ?? i} data-wired className="relative flex min-w-0 flex-1 basis-0">
              <span aria-hidden="true" className={LINE} style={{ left: 'calc(50% - 1px)', width: '2px', top: `-${DROP}px`, height: `${DROP}px` }} />
              {/* Half a tile to each side, where something is there to reach. */}
              {i > 0 && <span aria-hidden="true" className={LINE} style={{ left: `-${gap / 2}px`, right: '50%', top: `-${DROP}px`, height: '2px' }} />}
              {i < tiles.length - 1 && <span aria-hidden="true" className={LINE} style={{ left: '50%', right: `-${gap / 2}px`, top: `-${DROP}px`, height: '2px' }} />}
              <div className="flex w-full min-w-0 *:w-full">{c}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WiredTiles;
