import { h } from 'preact';
import { useRef, useState, useLayoutEffect } from 'preact/hooks';
import Card from './Card';
import Segmented from './Segmented';
import { Icon } from '../icons';

// A box with small tabs pulled out from behind its left or right edge, like
// the index tabs on the side of a binder. A click on one switches what the
// box shows.
//
//   <SideTabs side="right" value={view} onChange={setView} tabs={[
//     { id: 'overview', label: 'Overview', icon: 'main' },
//     { id: 'files', label: 'Files', icon: 'file', count: 12 },
//   ]}>
//     {view === 'overview' ? <Overview /> : <Files />}
//   </SideTabs>
//
//   tabs         [{ id, label, icon, subtitle?, count?, tone?, disabled? }]
//                count is a bubble on the tab; tone 'danger' makes it red
//   value, onChange
//   side         'right' (default) or 'left'
//   title, subtitle, icon, actions
//                the box's title bar; left out, it names the open tab
//                (label, subtitle, icon). header={false} for none
//   size         'sm' (default): small tabs with the icon alone, named by a
//                label while hovered. 'lg': larger tabs with the icon over
//                the name, written down the tab as on a binder's index tabs
//   glass, bodyClass, className   as Card's
//   label        what a screen reader calls the row of tabs
//
// For a page's subtabs, put it under PageTabs: the page tab picks the
// section, the side tabs the view inside it.
//
// Everything stays inside its own footprint. The tabs have a column of
// their own beside the box, 2.25rem wide (2.75rem large), and the box is at
// least as tall as its tabs, so none hangs below it. The first tab starts
// where the box's content does: level with the bottom of its title bar,
// measured, since a wrapping subtitle makes the bar taller; without a title
// bar, clear of the box's rounded corner. Every tab starts at the
// box's edge, never behind it: under glass the box is see-through, and a
// tab tucked behind it showed through as a ghost. A tucked tab is a little
// narrower; the pointer pulls it out to the column's edge and a small label
// names it, over the box's own edge. The open one is the box's colour, full
// width, and curves into the box's edge above and below, so it reads as
// coming out of the box rather than stuck on beside it.
// With no room beside the box - a phone, a narrow window of the desktop -
// the tabs become a Segmented row above it.
// The outline of a box with its open tab on the right, in px from the box's
// top left: the box's rounded rectangle (corners of 16, rounded-2xl), the
// tab out to x beyond it (outer corners of 12, rounded-xl), and curves of 8
// where the two meet - none above a tab level with a title bar (flat).
const R = 16;
const TR = 12;
const F = 8;
const shapePath = ({ W, H, t, h, x, flat }) => {
  const e = W + x;
  return [
    `M${R} 0H${W - R}A${R} ${R} 0 0 1 ${W} ${R}`,
    flat ? `V${t}` : `V${t - F}A${F} ${F} 0 0 0 ${W + F} ${t}`,
    `H${e - TR}A${TR} ${TR} 0 0 1 ${e} ${t + TR}V${t + h - TR}A${TR} ${TR} 0 0 1 ${e - TR} ${t + h}`,
    `H${W + F}A${F} ${F} 0 0 0 ${W} ${t + h + F}`,
    `V${H - R}A${R} ${R} 0 0 1 ${W - R} ${H}H${R}A${R} ${R} 0 0 1 0 ${H - R}V${R}A${R} ${R} 0 0 1 ${R} 0Z`,
  ].join('');
};

// That outline as an SVG for CSS: the fill for a mask, or a stroke for the
// edge line. A box with its tabs on the left is the same outline mirrored.
const shapeUrl = (s, right, paint) => {
  const w = s.W + s.x;
  const mirror = right ? '' : ` transform="translate(${w} 0) scale(-1 1)"`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${s.H}" viewBox="0 0 ${w} ${s.H}"><path${mirror} d="${shapePath(s)}" ${paint}/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const SideTabs = ({
  tabs = [], value, onChange, side = 'right', size = 'sm', title, subtitle, icon, actions, header = true,
  glass = false, bodyClass, className = '', label = 'Views', children,
}) => {
  const rail = useRef(null);
  const box = useRef(null);
  const right = side !== 'left';
  const large = size === 'lg';
  const open = tabs.find((t) => t.id === value) || tabs[0];
  const titled = header && (title !== undefined ? !!(title || actions) : !!(open && open.label));

  // The title bar's height: where the box's content starts. Followed as it
  // changes, as a subtitle wraps or a view with a longer one opens.
  const [top, setTop] = useState(null);
  useLayoutEffect(() => {
    const card = box.current && box.current.querySelector('[role="tabpanel"]');
    const bar = titled && card ? card.firstElementChild : null;
    if (!bar) { setTop(null); return undefined; }
    const measure = () => setTop(bar.offsetHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    return () => ro.disconnect();
  }, [titled, value]);

  // Under glass the box and its open tab are one shape: the box's own glass
  // layer reaches out over the tab and is cut to the box, the tab and the
  // curves between them, and its faint edge is drawn round that shape.
  // Two panes of glass side by side - box and tab - each blur only what is
  // behind them, so they never quite matched, and the box's edge line ran
  // straight past the tab. Measured here, and again as the box changes size
  // or another tab opens.
  const [shape, setShape] = useState(null);
  const isFirst = open && tabs[0] && open.id === tabs[0].id;
  useLayoutEffect(() => {
    const card = box.current && box.current.querySelector('[role="tabpanel"]');
    if (!card || !rail.current) return undefined;
    const measure = () => {
      const tab = rail.current.querySelector('[aria-selected="true"]');
      // The rail is display: none on a phone: no tabs beside the box.
      if (!tab || !rail.current.offsetParent) { setShape(null); return; }
      const c = card.getBoundingClientRect();
      const r = tab.getBoundingClientRect();
      setShape({
        W: Math.round(c.width),
        H: Math.round(c.height),
        t: Math.round(r.top - c.top),
        h: Math.round(r.height),
        // The open tab's full width less the 2px it lies over the box.
        x: (large ? 44 : 36) - 2,
        flat: titled && isFirst,
      });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(measure);
    ro.observe(card);
    ro.observe(rail.current);
    return () => ro.disconnect();
  }, [value, large, titled, tabs.length]);

  // Up and Down move between the tabs and open the one reached, as a
  // vertical tab list does; Home and End go to the ends.
  const onKey = (e) => {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(e.key) === -1) return;
    e.preventDefault();
    const live = tabs.filter((t) => !t.disabled);
    const at = live.findIndex((t) => t.id === value);
    let next = at;
    if (e.key === 'ArrowDown') next = (at + 1) % live.length;
    if (e.key === 'ArrowUp') next = (at - 1 + live.length) % live.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = live.length - 1;
    onChange(live[next].id);
    const btn = rail.current && rail.current.querySelector(`[data-tab="${live[next].id}"]`);
    if (btn) btn.focus();
  };

  const tabList = (
    // The column beside the box, over it, so a tab's label paints over the
    // box's edge too. Its top is the title bar's height,
    // or 1.5rem without one; its bottom padding keeps the last tab and its
    // curve clear of the box's rounded bottom corner.
    <div
      ref={rail}
      role="tablist"
      aria-label={label}
      aria-orientation="vertical"
      onKeyDown={onKey}
      // z-20, over the box (z-10): the box's shadow, strong under dark glass,
      // fell across the tabs and made the open one darker than the box. Two
      // pixels over the box's edge, so the open tab covers the edge line the
      // box draws under glass where the two meet.
      className={`relative z-20 hidden sm:flex flex-col gap-2.5 ${large ? 'w-11' : 'w-9'} pb-6 ${titled ? '' : 'pt-6'} ${right ? '-ml-0.5 items-start order-2' : '-mr-0.5 items-end order-1'}`}
      style={titled ? { paddingTop: `${top == null ? 60 : top}px` } : undefined}
    >
      {tabs.map((t) => {
        const on = t.id === open?.id;
        const badge = t.count != null && t.count !== 0;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            data-tab={t.id}
            aria-selected={on}
            aria-label={t.label}
            tabIndex={on ? 0 : -1}
            disabled={t.disabled}
            onClick={() => onChange(t.id)}
            // Pulled out by its width, not a transform: a transform would make
            // the tab a stacking context and trap its label under the box.
            // Square on the box's side, rounded on the outer one. Large: a
            // column with the icon over the name, as tall as its name.
            className={`group/tab relative shrink-0 flex transition-[width,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${
              right ? 'rounded-r-xl' : 'rounded-l-xl'
            } ${
              large ? `${right ? 'flex-col' : 'flex-col-reverse'} items-center gap-2 py-3` : 'h-9 items-center justify-center'
            } ${
              on
                ? `panel oui-sidetab-on ${large ? 'w-11' : 'w-9'} text-blue-600 dark:text-blue-400`
                : `${large ? 'w-[2.375rem] enabled:hover:w-11 focus-visible:w-11' : 'w-[1.875rem] enabled:hover:w-9 focus-visible:w-9'} bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`
            }`}
          >
            {/* The open tab's curves into the box's edge, above and below.
                None above the first tab under a title bar: the edge there is
                the bar's, in another colour. */}
            {on && !(titled && t.id === tabs[0].id) && <span aria-hidden="true" className={`oui-sidetab-curve ${right ? 'oui-curve-tl' : 'oui-curve-tr'}`} />}
            {on && <span aria-hidden="true" className={`oui-sidetab-curve ${right ? 'oui-curve-bl' : 'oui-curve-br'}`} />}
            {/* Large: the icon turns with the name, a quarter clockwise on
                the right and anticlockwise on the left, and leads it - at
                the top on the right, at the bottom on the left (flex-col-
                reverse), as a sideways label reads. */}
            <Icon icon={t.icon || 'layers'} size={16} className={`shrink-0 ${large ? (right ? 'rotate-90' : '-rotate-90') : ''}`} />
            {/* Down the tab, read from the top on the right and from the
                bottom on the left, as a book's spine faces each way. */}
            {large && (
              <span className={`[writing-mode:vertical-rl] whitespace-nowrap text-xs font-medium tracking-wide ${right ? '' : 'rotate-180'}`}>
                {t.label}
              </span>
            )}
            {badge && (
              <span className={`absolute -top-1 ${right ? 'right-0' : 'left-0'} min-w-4 h-4 px-1 rounded-full text-[10px] font-bold leading-4 text-center tabular-nums ring-2 ring-[var(--color-bg)] ${
                t.tone === 'danger' ? 'bg-red-500 text-white' : 'bg-blue-500 text-on-accent'
              }`}>
                {t.count > 99 ? '99+' : t.count}
              </span>
            )}
            {/* The name, on the box's side of the tab, while it is hovered
                or focused. The open tab needs none: the title bar has it. */}
            {!on && !large && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-30 top-1/2 -translate-y-1/2 ${right ? 'right-full mr-1' : 'left-full ml-1'} whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-lg opacity-0 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100 transition-opacity duration-150`}
              >
                {t.label}
                {badge ? ` · ${t.count}` : ''}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className={className}>
      {tabs.length > 1 && (
        <div className="sm:hidden mb-2">
          <Segmented size="xs" value={value} onChange={onChange} items={tabs.map((t) => ({ id: t.id, label: t.label, count: t.count, disabled: t.disabled }))} />
        </div>
      )}
      {/* isolate: the box's z-10 and the labels' z-30 count only among
          themselves, not against the rest of the page. */}
      <div ref={box} className={`relative isolate flex items-stretch ${shape ? 'oui-has-shape' : ''}`}>
        {tabList}
        {/* overflow visible: under glass its glass layer reaches out over
            the open tab, and hidden would cut it off at the box's edge. The
            outline goes in as CSS variables; one-ui.css uses them only
            under glass. */}
        <Card
          role="tabpanel"
          aria-label={open?.label}
          overflow="visible"
          className={`relative z-10 flex-1 min-w-0 ${right ? 'order-1' : 'order-2'} ${shape ? `oui-tabbed ${right ? 'oui-tabbed-r' : 'oui-tabbed-l'}` : ''}`}
          style={shape ? {
            '--oui-x': `${shape.x}px`,
            '--oui-shape': shapeUrl(shape, right, 'fill="#000"'),
            '--oui-edge-light': shapeUrl(shape, right, 'fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="2"'),
            '--oui-edge-dark': shapeUrl(shape, right, 'fill="none" stroke="#fff" stroke-opacity="0.07" stroke-width="2"'),
          } : undefined}
          glass={glass}
          bodyClass={bodyClass}
          title={header ? (title !== undefined ? title : open?.label) : undefined}
          subtitle={header ? (title !== undefined ? subtitle : open?.subtitle) : undefined}
          icon={header ? (title !== undefined ? icon : open?.icon) : undefined}
          actions={header ? actions : undefined}
        >
          {children}
        </Card>
      </div>
    </div>
  );
};

export default SideTabs;
