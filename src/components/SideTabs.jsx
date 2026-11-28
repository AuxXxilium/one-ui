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
    // The column beside the box. No z-index of its own, so a tab's label
    // (z-30) paints over the box (z-10). Its top is the title bar's height,
    // or 1.5rem without one; its bottom padding keeps the last tab and its
    // curve clear of the box's rounded bottom corner.
    <div
      ref={rail}
      role="tablist"
      aria-label={label}
      aria-orientation="vertical"
      onKeyDown={onKey}
      className={`hidden sm:flex flex-col gap-2.5 ${large ? 'w-11' : 'w-9'} pb-6 ${titled ? '' : 'pt-6'} ${right ? 'items-start order-2' : 'items-end order-1'}`}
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
      <div ref={box} className="relative isolate flex items-stretch">
        {tabList}
        <Card
          role="tabpanel"
          aria-label={open?.label}
          className={`relative z-10 flex-1 min-w-0 ${right ? 'order-1' : 'order-2'}`}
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
