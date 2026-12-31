import { h, cloneElement } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import StateDot from './StateDot';
import { cornerIn } from '../corners';

// A card of a page made of pictures: a short title and, right of it, how it is
// in one or two words or a button. No band and no glyph beside the title: the
// picture under it says what the card is about.
//
//   title    a keyword ("Storage")
//   note     one or two words at the right ("OK", "2 of 4 running")
//   tone     ok, warning, error: the note's colour
//   chips    a Chips: facts of the thing itself ("DDR5 6800 MT/s"). They stand
//            in the title's row, before the note and the buttons, never in a
//            line of pills under it; where that row is too narrow they are
//            grey text in the card (Chips' plain; a component of its own takes
//            the prop on)
//   actions  buttons in place of the note, or after it
//   state    warn or error: the tint and the dot beside the title
//            (corners.js), nothing for any other. Without it a note in warning
//            or error has them by itself
//   dot      run, stop or busy: the dot alone, for a thing that can be off where
//            nothing else on the card says it
const TONE = { ok: 'text-green-700 dark:text-green-400', warning: 'text-amber-700 dark:text-amber-400', error: 'text-red-600 dark:text-red-400' };

// Whether the title's row holds the chips too: they are tried in it, and where
// anything wraps they go into the card until it gets wider than it was then.
const useRoom = (has, about) => {
  const head = useRef(null);
  const [tight, setTight] = useState(0);
  const was = useRef(about);
  useLayoutEffect(() => { if (was.current !== about) { was.current = about; setTight(0); } }, [about]);
  useLayoutEffect(() => {
    const el = head.current;
    if (!has || !el) return undefined;
    const read = () => setTight((t) => {
      const w = el.clientWidth;
      if (t) return w > t ? 0 : t;
      const [title, side] = el.children;
      if (!side || !w) return 0;
      const a = title.getBoundingClientRect(); const b = side.getBoundingClientRect();
      const line = parseFloat(getComputedStyle(title).lineHeight) || 24;
      return b.top >= a.bottom - 2 || a.height > line * 1.6 || b.height > 44 || side.scrollWidth > side.clientWidth + 1 ? w : 0;
    });
    read();
    const watch = new ResizeObserver(read);
    watch.observe(el);
    return () => watch.disconnect();
  }, [has, about, tight]);
  return [head, !tight];
};

const SectionCard = ({ title, note, tone, chips, actions, fill, state, dot, children, className = '', ...rest }) => {
  const [head, room] = useRoom(!!chips, typeof title === 'string' ? title : '');
  const beside = chips && room;
  const wrong = cornerIn(state ?? (note ? tone : ''));
  return (
    <section aria-label={typeof title === 'string' ? title : undefined} className={`@container min-w-0 rounded-2xl panel p-4 ${fill ? 'flex flex-col ' : ''}${className}`} data-oui-state={wrong} {...rest}>
      <div ref={head} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-h-8">
        <h3 className={`min-w-0 text-base font-semibold text-gray-900 dark:text-white ${wrong || dot ? 'flex items-center gap-2' : ''}`}>{wrong || dot ? <span className="min-w-0">{title}</span> : title}{(wrong || dot) && <StateDot state={wrong || dot} />}</h3>
        {(note || actions || beside) && (
          <div className="ml-auto min-w-0 flex flex-wrap items-center justify-end gap-2">
            {beside && <span data-chips="row" className="min-w-0 inline-flex">{chips}</span>}
            {note && <span className={`text-sm font-medium ${TONE[tone] || 'text-gray-600 dark:text-gray-400'}`}>{note}</span>}
            {actions}
          </div>
        )}
      </div>
      {chips && !room && <div data-chips="text" className="mt-1">{cloneElement(chips, { plain: true })}</div>}
      <div className={`mt-3 ${fill ? 'flex-1 min-h-0 flex flex-col' : ''}`}>{children}</div>
    </section>
  );
};

export default SectionCard;
