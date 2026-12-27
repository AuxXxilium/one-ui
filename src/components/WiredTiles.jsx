import { h, toChildArray } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';

// What hangs on what: a head at the top (a disk controller, a switch) and its
// tiles below, each joined to it by a line: in pairs, the line between them down
// the middle with a branch to each side (the owner, 2026-12-27). Where two do
// not fit beside each other, on a phone, a list with the line down the left.
//   icon, label, note   the head: its picture, its name, a word beside it
//   title    the head's tooltip
//   min      how narrow a tile may get, in px
//   gap      between the tiles, in px
// Without tiles only the head stands there.
const LINE = 'absolute bg-blue-400 dark:bg-blue-600';
const DROP = 14;  // from the head down to the first tiles
const STEM = 21;  // in a list it comes down from the middle of the head's icon,
const LIST = 34;  // and the tiles stand this far in
const BRANCH = 14; // in pairs: from the line in the middle to a tile

const Head = ({ icon, label, note, title, left }) => (
  <div data-head title={title} className={`w-fit max-w-full flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/60 dark:bg-white/[0.07] ${left ? '' : 'mx-auto'}`}>
    {icon && <span className="shrink-0 text-blue-600 dark:text-blue-400"><Icon icon={icon} size={20} /></span>}
    <span className="min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere">{label}</span>
    {note != null && <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">{note}</span>}
  </div>
);

const WiredTiles = ({ icon, label, note, title, min = 208, gap = 8, className = '', children }) => {
  const box = useRef(null);
  const [list, setList] = useState(true);
  const tiles = toChildArray(children).filter((c) => c && typeof c === 'object');
  const measure = () => {
    if (!box.current) return;
    setList(box.current.clientWidth < 2 * (min + BRANCH));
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

  const pairs = Array.from({ length: Math.ceil(tiles.length / 2) }, (_, i) => tiles.slice(2 * i, 2 * i + 2));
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
      )) : pairs.map((two, r) => (
        <div key={r} data-row={two.length} className="relative flex" style={{ gap: `${2 * BRANCH}px`, paddingTop: r ? `${gap}px` : `${DROP}px` }}>
          <span aria-hidden="true" className={LINE} style={{ left: 'calc(50% - 1px)', width: '2px', top: 0, height: r === pairs.length - 1 ? `calc(50% + ${(r ? gap : DROP) / 2 + 1}px)` : '100%' }} />
          {[0, 1].map((i) => (two[i] ? (
            <div key={two[i].key ?? i} data-wired className="relative flex min-w-0 flex-1 basis-0">
              <span aria-hidden="true" className={LINE} style={{ [i ? 'left' : 'right']: `-${BRANCH}px`, width: `${BRANCH}px`, top: 'calc(50% - 1px)', height: '2px' }} />
              <div className="flex w-full min-w-0 *:w-full">{two[i]}</div>
            </div>
          ) : <div key="none" className="min-w-0 flex-1 basis-0" />))}
        </div>
      ))}
    </div>
  );
};

export default WiredTiles;
