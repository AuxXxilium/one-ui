import { h } from 'preact';
import { useRef } from 'preact/hooks';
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
// their own beside the box, 2.25rem wide (2.75rem large), and the box is at least as tall as
// its tabs, so none hangs below it. A tucked tab sits partly behind the box;
// the pointer slides it out to the column's edge and a small label names it,
// over the box's own edge; the open one stays out, in the box's colour.
// With no room beside the box - a phone, a narrow window of the desktop -
// the tabs become a Segmented row above it.
const SideTabs = ({
  tabs = [], value, onChange, side = 'right', size = 'sm', title, subtitle, icon, actions, header = true,
  glass = false, bodyClass, className = '', label = 'Views', children,
}) => {
  const rail = useRef(null);
  const right = side !== 'left';
  const large = size === 'lg';
  const open = tabs.find((t) => t.id === value) || tabs[0];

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
    // 3rem wide, pulled 0.75rem under the box, so 2.25rem of it shows. No
    // z-index of its own: the tabs paint under the box (z-10), and a tab's
    // label (z-30) over it.
    <div
      ref={rail}
      role="tablist"
      aria-label={label}
      aria-orientation="vertical"
      onKeyDown={onKey}
      className={`hidden sm:flex flex-col gap-1.5 ${large ? 'w-14' : 'w-12'} pb-3 ${header ? 'pt-[4.25rem]' : 'pt-3'} ${right ? '-ml-3 order-2' : '-mr-3 order-1'}`}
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
            // Slid by `left`, not a transform: a transform would make the tab
            // a stacking context and trap its label under the box.
            // Large: 0.75rem behind the box, the rest a column with the icon
            // over the name, written down the tab; as tall as its name.
            className={`group/tab relative shrink-0 flex transition-[left,background-color,color] duration-200 ease-out focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-40 disabled:cursor-not-allowed ${
              large
                ? `w-14 flex-col items-center gap-2 py-3 ${right ? 'rounded-r-xl pl-3' : 'rounded-l-xl pr-3'}`
                : `w-12 h-9 items-center ${right ? 'rounded-r-xl pl-[1.375rem] justify-start' : 'rounded-l-xl pr-[1.375rem] justify-end'}`
            } ${
              on
                ? 'panel left-0 text-blue-600 dark:text-blue-400'
                : `${right ? '-left-1.5' : 'left-1.5'} enabled:hover:left-0 focus-visible:left-0 bg-black/[0.06] dark:bg-white/[0.07] text-gray-500 dark:text-gray-400 enabled:hover:bg-black/10 dark:enabled:hover:bg-white/[0.12] enabled:hover:text-gray-800 dark:enabled:hover:text-gray-100`
            }`}
          >
            <Icon icon={t.icon || 'layers'} size={16} className="shrink-0" />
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
      <div className="relative isolate flex items-stretch">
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
