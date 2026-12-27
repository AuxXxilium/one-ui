import { h, toChildArray } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';

// What hangs on what: a head at the top (a disk controller, a switch) and its
// tiles below, each joined to it by a line that comes from the left. They stand
// in two columns, the first half in the first, each with its own line down its
// left side (the owner, 2026-12-27); on a phone in one.
//   icon, label, note   the head: its picture, its name, a word beside it
//   title    the head's tooltip
//   min      how narrow a tile may get, in px
//   gap      between the tiles, in px
// Without tiles only the head stands there.
const LINE = 'absolute bg-blue-400 dark:bg-blue-600';
const STEM = 21;  // the line comes down from the middle of the head's icon,
const LIST = 34;  // and the tiles stand this far in
const OVER = 12;  // over the columns: room for the line across to the second

const Head = ({ icon, label, note, title }) => (
  <div data-head title={title} className="w-fit max-w-full flex items-center gap-2 rounded-xl px-3 py-1.5 bg-gray-200/60 dark:bg-white/[0.07]">
    {icon && <span className="shrink-0 text-blue-600 dark:text-blue-400"><Icon icon={icon} size={20} /></span>}
    <span className="min-w-0 text-sm font-medium leading-tight text-gray-900 dark:text-white wrap-anywhere">{label}</span>
    {note != null && <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">{note}</span>}
  </div>
);

const WiredTiles = ({ icon, label, note, title, min = 208, gap = 8, className = '', children }) => {
  const box = useRef(null);
  const [two, setTwo] = useState(false);
  const tiles = toChildArray(children).filter((c) => c && typeof c === 'object');
  const measure = () => {
    if (!box.current) return;
    setTwo(box.current.clientWidth >= 2 * (min + LIST) + gap);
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

  const half = Math.ceil(tiles.length / 2);
  const columns = two ? [tiles.slice(0, half), tiles.slice(half)] : [tiles];
  return (
    <div ref={box} role="group" aria-label={typeof label === 'string' ? label : undefined} className={`min-w-0 ${className}`}>
      <Head icon={icon} label={label} note={note} title={title} />
      {tiles.length > 0 && (
        <div className="relative flex items-start" style={{ gap: `${gap}px`, paddingTop: two ? `${OVER}px` : undefined }}>
          {two && <span aria-hidden="true" className={LINE} style={{ left: `${STEM}px`, width: '2px', top: 0, height: `${OVER}px` }} />}
          {columns[1]?.length > 0 && <span aria-hidden="true" className={LINE} style={{ left: `${STEM}px`, width: `calc(50% + ${gap / 2 + 2}px)`, top: `${OVER - 2}px`, height: '2px' }} />}
          {columns.map((own, n) => (
            <div key={n} data-column={own.length} className="min-w-0 flex-1 basis-0">
              {own.map((c, i) => (
                <div key={c.key ?? i} className="relative flex" style={{ paddingTop: '8px', paddingLeft: `${LIST}px` }}>
                  <span aria-hidden="true" className={LINE} style={{ left: `${STEM}px`, width: '2px', top: 0, height: i === own.length - 1 ? 'calc(50% + 5px)' : '100%' }} />
                  <div data-wired className="relative flex min-w-0 flex-1 basis-0">
                    <span aria-hidden="true" className={LINE} style={{ left: `${STEM - LIST}px`, width: `${LIST - STEM}px`, top: 'calc(50% - 1px)', height: '2px' }} />
                    <div className="flex w-full min-w-0 *:w-full">{c}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WiredTiles;
