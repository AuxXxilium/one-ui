import { h } from 'preact';
import { Icon } from '../icons';
import { toneClass } from '../theme';
import { GlyphTile, onListKeys } from '../columns';

// The views of one sidebar entry - Monitoring's System, Resources, Network -
// across the top of the page, sharing its width. The selected view on white
// with the accent line along its foot, the others on the band's tint. Where
// they do not all fit in one row (many tabs, or a page beside a sidebar),
// they go on in a second row: every name stays whole, and nothing scrolls.
//
// items: [{ id, label, icon?, count? }]
//
// `bar` (owner, 2026-12-23) draws them as the bar a short list is over its
// page (GroupedList's `bar`): the rows of a list side by side, on a ground as
// wide as the boxes under it and no taller than the rows, the open one with
// the mark of the menu's look the person chose (One UI, Corner, Simple; `tone`
// the page's group). Left and right go between them. It needs columns.css.
//   items   also glyph (an element for the icon), hue, title, disabled
//   ground  'panel' (default) as the boxes of a page, 'inset' a tint, inside a
//           dialog or a card
const BarTabs = ({ items, value, onChange, tone, ground = 'panel', label }) => (
  <div className={`oui-page-bar ${ground === 'panel' ? 'panel rounded-2xl' : 'is-inset'}`}>
    <div role="tablist" aria-label={label} onKeyDown={onListKeys} className={`oui-col-bar oui-col-group ${toneClass(tone)}`}>
      {items.map((t) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            data-oui-row
            aria-selected={on}
            title={t.title}
            disabled={t.disabled}
            onClick={() => onChange(t.id)}
            className={`oui-col-row ${on ? 'is-selected' : ''} ${t.hue ? `oui-hue-${t.hue}` : ''}`}
          >
            {(t.icon || t.glyph) && <GlyphTile icon={t.icon}>{t.glyph}</GlyphTile>}
            <span className="oui-col-text">
              <span className="oui-col-label">{t.label}</span>
            </span>
            {t.count != null && <span className="oui-col-status">{t.count}</span>}
          </button>
        );
      })}
    </div>
  </div>
);

const PageTabs = ({ bar = false, items, value, onChange, ...rest }) => (bar ? (
  <BarTabs items={items} value={value} onChange={onChange} {...rest} />
) : (
  <div
    role="tablist"
    className="flex flex-wrap gap-px overflow-hidden rounded-2xl bg-gray-200/50 dark:bg-gray-900/30"
  >
    {items.map((t) => {
      const on = t.id === value;
      return (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={on}
          onClick={() => onChange(t.id)}
          className={`relative flex-1 basis-auto px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${on
            ? 'bg-white dark:bg-gray-800 text-blue-700 dark:text-blue-300'
            : 'text-gray-600 dark:text-gray-300 hover:bg-white/60 dark:hover:bg-white/5'}`}
        >
          {t.icon && <Icon icon={t.icon} size={16} className="shrink-0" />}
          <span>{t.label}</span>
          {t.count != null && <span className="text-xs text-gray-400 tabular-nums">{t.count}</span>}
          {on && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-500 dark:bg-blue-400" aria-hidden="true" />}
        </button>
      );
    })}
  </div>
));

export default PageTabs;
