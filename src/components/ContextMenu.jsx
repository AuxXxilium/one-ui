import { h, Fragment } from 'preact';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../icons';
import { t as inLang } from '../i18n';

// A right-click menu, from Arc VMM, and the "..." button that opens the same
// list, from Firevisor.
//
//   const [menu, setMenu] = useState(null);
//   <div onContextMenu={(e) => { e.preventDefault(); setMenu({ x: e.clientX, y: e.clientY, title, items }); }}>
//   <ContextMenu menu={menu} onClose={() => setMenu(null)} />
//
//   <MenuButton items={items} />        the same items behind a "..." button
//
// or, for a list of rows, one menu for all of them (useContextMenu):
//
//   const { onContextMenu, onLongPress, contextMenu } = useContextMenu();
//   <tr onContextMenu={onContextMenu(() => itemsOf(row))} {...onLongPress(() => itemsOf(row))}>
//   {contextMenu}
//
// menu is {x, y, title?, items} while open and null otherwise. Each item is
//
//   { label, onClick, icon?, danger?, disabled?, title?, checked?, stay? }
//   { label, icon?, items: [...] }      a second menu, opened beside it
//   'separator'                         a rule between groups
//
// A falsy item is left out, so a caller can write `canEdit && {...}` inline.
// checked (true or false) makes the entry a tick-box entry: a tick in the
// icon column while it is on. Picking an entry closes the menu first, so a
// dialog the action opens is not drawn under it - except with stay: true, for
// a list to tick several of.
//
// It closes on a click or right-click anywhere else, on Escape, and when the
// page scrolls, resizes or loses focus: a menu left floating where the content
// has moved away from points at the wrong thing. Up and Down move between the
// items, Right opens a second menu and Left goes back, as a desktop menu does.
// Opened with the pointer no entry is marked until an arrow key is pressed;
// opened from the keyboard the first one is. On Escape the focus goes back to
// where it was.
//
// Fixed at the pointer, on its other side where it would run past the right or
// the bottom edge - placed before the browser paints, so it never shows for a
// frame in the wrong spot. A .panel .panel-menu, so under glass it is the
// clearer glass of a menu. Menus fit their entries, between 11rem and 18rem (a
// second menu 22rem: its entries can name what they act on), rather than cut
// a long one short.

const TOP_BAR = 64;
const PANEL = 'rounded-xl panel panel-menu shadow-xl p-1';
const WIDTH = 'min-w-44 w-max max-w-72';
const SUB_WIDTH = 'min-w-44 w-max max-w-[22rem]';

const rowClass = (item, open) => `w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors focus:outline-hidden disabled:cursor-not-allowed ${
  item.disabled
    ? 'text-gray-400 dark:text-gray-600'
    : item.danger
      ? 'text-red-600 dark:text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 dark:hover:bg-red-500/15 dark:focus:bg-red-500/15'
      : 'text-gray-700 dark:text-gray-200 hover:bg-black/5 focus:bg-black/5 dark:hover:bg-white/10 dark:focus:bg-white/10'
} ${open ? 'bg-black/5 dark:bg-white/10' : ''}`;

// In a menu where any entry has an icon or a tick the column is kept for all
// of them, so the labels line up. A ticked entry shows the tick there.
const hasGlyphs = (items) => (items || []).some((i) => i && (i.icon || i.checked !== undefined));
const Glyph = ({ item, column }) => (column ? (
  <span className="w-4 h-4 shrink-0 flex items-center justify-center">
    {item.checked ? <Icon icon="check" size={16} /> : item.icon && <Icon icon={item.icon} size={16} />}
  </span>
) : null);

// The menuitems of the menu `el` itself, not of a second menu open inside it.
const ownItems = (el) => [...el.querySelectorAll('[role="menuitem"]:not([disabled]), [role="menuitemcheckbox"]:not([disabled])')]
  .filter((b) => b.closest('[role="menu"]') === el);

// Up, Down, Right and Left within one menu.
const onMenuKey = (e, onBack) => {
  const menu = e.currentTarget;
  if (e.key === 'ArrowLeft' && onBack) {
    e.preventDefault();
    e.stopPropagation();
    onBack();
    return;
  }
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  e.stopPropagation();
  const items = ownItems(menu);
  if (!items.length) return;
  const at = items.indexOf(document.activeElement);
  const next = e.key === 'ArrowDown'
    ? items[(at + 1) % items.length]
    : items[(at - 1 + items.length) % items.length];
  next.focus();
};

// An entry that opens a second menu beside it, on hover, on a click and on
// Right. It flips to the left when there is no room on the right, and upward
// when it would run off the bottom.
const SubMenu = ({ item, onPick, column }) => {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState({ left: false, up: false });
  const row = useRef(null);
  const sub = useRef(null);
  const timer = useRef(null);
  const show = (focus) => {
    clearTimeout(timer.current);
    if (!open && row.current) {
      const r = row.current.getBoundingClientRect();
      const n = item.items.filter(Boolean).length;
      setSide({ left: r.right + 360 > window.innerWidth, up: r.top + n * 34 + 16 > window.innerHeight });
    }
    setOpen(focus ? 'focus' : true);
  };
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 180); };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (open !== 'focus' || !sub.current) return;
    const first = ownItems(sub.current)[0];
    if (first) first.focus();
  }, [open]);
  const back = () => {
    setOpen(false);
    row.current?.querySelector('button')?.focus();
  };

  return (
    <div ref={row} className="relative" onMouseEnter={() => show(false)} onMouseLeave={hide}>
      <button
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={!!open}
        disabled={item.disabled}
        title={item.title}
        className={rowClass(item, open)}
        onClick={() => (open ? setOpen(false) : show(true))}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); show(true); } }}
      >
        <Glyph item={item} column={column} />
        <span className="truncate flex-1">{item.label}</span>
        <Icon icon="chevronRight" size={14} className="shrink-0 opacity-60" />
      </button>
      {open && !item.disabled && (
        <div
          ref={sub}
          role="menu"
          aria-label={item.label}
          className={`absolute z-10 ${SUB_WIDTH} ${PANEL} ${side.left ? 'right-full mr-1' : 'left-full ml-1'} ${side.up ? 'bottom-0' : '-top-1'}`}
          onKeyDown={(e) => onMenuKey(e, back)}
        >
          <MenuItems items={item.items} onPick={onPick} />
        </div>
      )}
    </div>
  );
};

const MenuItems = ({ items, onPick, column = hasGlyphs(items) }) => (
  <Fragment>
    {items.filter(Boolean).map((item, i) => {
      if (item === 'separator') {
        return <div key={`sep${i}`} role="separator" className="my-1 mx-1 h-px bg-black/10 dark:bg-white/10" />;
      }
      if (item.items) return <SubMenu key={item.label} item={item} onPick={onPick} column={column} />;
      const tick = item.checked !== undefined;
      return (
        <button
          key={item.label}
          type="button"
          role={tick ? 'menuitemcheckbox' : 'menuitem'}
          aria-checked={tick ? !!item.checked : undefined}
          disabled={item.disabled}
          title={item.title}
          className={rowClass(item)}
          onClick={() => {
            if (!item.stay) onPick();
            if (item.onClick) item.onClick();
          }}
        >
          <Glyph item={item} column={column} />
          <span className="truncate">{item.label}</span>
        </button>
      );
    })}
  </Fragment>
);

// Closing on a click elsewhere and on Escape, for both forms. Capture, so a
// control that stops the event on its way up still closes the menu when it is
// pressed.
const useCloseOutside = (open, ref, onClose, alsoOnMove) => {
  useEffect(() => {
    if (!open) return undefined;
    // Not for the menu's own list scrolling.
    const close = (e) => { if (!(ref.current && e.target instanceof Node && ref.current.contains(e.target))) onClose(); };
    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      onClose();
    };
    document.addEventListener('pointerdown', onPointer, true);
    document.addEventListener('keydown', onKey);
    if (alsoOnMove) {
      document.addEventListener('scroll', close, true);
      window.addEventListener('resize', close);
      window.addEventListener('blur', close);
    }
    return () => {
      document.removeEventListener('pointerdown', onPointer, true);
      document.removeEventListener('keydown', onKey);
      if (alsoOnMove) {
        document.removeEventListener('scroll', close, true);
        window.removeEventListener('resize', close);
        window.removeEventListener('blur', close);
      }
    };
  }, [open]);
};

// Whether the key or the pointer was used last: a menu opened with the
// keyboard marks its first entry, one opened with the pointer none.
let byKey = false;
if (typeof document !== 'undefined') {
  document.addEventListener('keydown', () => { byKey = true; }, true);
  document.addEventListener('pointerdown', () => { byKey = false; }, true);
}
const takeFocus = (el) => {
  const first = byKey && ownItems(el)[0];
  (first || el).focus({ preventScroll: true });
};
// Remembers where the focus was, and gives it back unless something else has
// taken it since (a dialog the entry opened).
const useFocusBack = (open, ref) => {
  const from = useRef(null);
  useLayoutEffect(() => {
    if (!open) return undefined;
    from.current = document.activeElement;
    return () => {
      const at = document.activeElement;
      const to = from.current;
      if ((!at || at === document.body || (ref.current && ref.current.contains(at))) && to && to.isConnected && to.focus) to.focus({ preventScroll: true });
    };
  }, [open]);
};

//   label   what a screen reader calls the menu when it has no title
const ContextMenu = ({ menu, onClose, label = inLang('Actions') }) => {
  const ref = useRef(null);
  useFocusBack(!!menu, ref);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!menu || !el) return;
    const w = el.offsetWidth;
    const hgt = el.offsetHeight;
    const x = menu.x + w + 8 > window.innerWidth ? Math.max(8, menu.x - w) : menu.x;
    // No room below: it opens upwards, unless that would push its first entries
    // under the app's own bar at the top - then it only moves up as far as it must.
    const up = menu.y - hgt;
    const y = menu.y + hgt + 8 <= window.innerHeight ? menu.y : up >= TOP_BAR ? up : Math.max(8, window.innerHeight - hgt - 8);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    takeFocus(el);
  }, [menu]);

  useCloseOutside(!!menu, ref, onClose, true);

  if (!menu) return null;

  return (
    <div
      ref={ref}
      role="menu"
      tabIndex={-1}
      aria-label={menu.title || label}
      className={`fixed z-50 focus:outline-hidden ${WIDTH} ${PANEL}`}
      style={{ left: `${menu.x}px`, top: `${menu.y}px` }}
      // Stopped as well as cancelled: the page behind opens its own menu on a
      // right-click, and would replace this one with it.
      onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onKeyDown={(e) => onMenuKey(e)}
    >
      {menu.title && (
        <div className="px-2.5 pt-1.5 pb-1 text-xs font-medium text-gray-500 dark:text-gray-400 truncate">
          {menu.title}
        </div>
      )}
      <MenuItems items={menu.items} onPick={onClose} />
    </div>
  );
};

// A long press on a touch screen, for whatever opens a menu of its own: spread
// holdProps(open) on the element that has onContextMenu={open}. open is called
// with what a right-click would have given it (clientX/Y, currentTarget,
// target), and returns false when it opened nothing: the tap then stays a tap.
// It comes at 420 ms: at half a second an iPhone marks the text under the
// finger or drags the row, and takes the touch away from the page. data-hold
// (css/hold.css) keeps both off. The finger lifting after the menu opened does
// not also click.
//
// One finger presses one thing at a time, so there is one press: it lasts
// across a re-render of the row, which makes these handlers anew.
const press = { timer: null, x: 0, y: 0, fired: false };
const cancelPress = () => { clearTimeout(press.timer); press.timer = null; };
// Fields have their own long press, and a dialog or menu drawn inside the row
// is not the row.
const OWN_PRESS = 'textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]), [role="menu"], [data-modal]';

export const holdProps = (open) => ({
  'data-hold': '',
  onTouchStart: (e) => {
    // A thing inside another with a menu: the inner one's press counts.
    if (e.holdTaken) return;
    e.holdTaken = true;
    cancelPress();
    press.fired = false;
    if (e.touches.length !== 1) return;
    const { currentTarget, target } = e;
    const own = target.closest && target.closest(OWN_PRESS);
    if (own && currentTarget.contains(own)) return;
    press.x = e.touches[0].clientX;
    press.y = e.touches[0].clientY;
    press.timer = setTimeout(() => {
      press.timer = null;
      if (!currentTarget.isConnected) return;
      press.fired = open({ type: 'contextmenu', clientX: press.x, clientY: press.y, currentTarget, target, preventDefault() {}, stopPropagation() {} }) !== false;
      if (!press.fired) return; // nothing to offer: the tap stays a tap
      const marked = window.getSelection && window.getSelection();
      if (marked) marked.removeAllRanges();
      if (navigator.vibrate) { try { navigator.vibrate(10); } catch (x) { /* none */ } }
    }, 420);
  },
  onTouchMove: (e) => {
    if (press.timer && (Math.abs(e.touches[0].clientX - press.x) > 10 || Math.abs(e.touches[0].clientY - press.y) > 10)) cancelPress();
  },
  onTouchEnd: (e) => { cancelPress(); if (press.fired) { press.fired = false; if (e.cancelable) e.preventDefault(); } },
  onTouchCancel: cancelPress,
});

// Right-click (and long press) for a list of rows: one menu for all of them.
//
//   onContextMenu(items)   a handler for a row; items an array, or a function
//                          called at the click, so a row that changed since
//                          the page was drawn offers what fits it now.
//                          Nothing to offer: the browser's own menu
//   onLongPress(items)     the same on a touch screen (holdProps): spread on
//                          the row
//   contextMenu            the menu, to be drawn once
//   closeContextMenu()
export const useContextMenu = ({ label } = {}) => {
  const [menu, setMenu] = useState(null);
  const close = useCallback(() => setMenu(null), []);
  const onContextMenu = useCallback((itemsFor) => (e) => {
    const items = typeof itemsFor === 'function' ? itemsFor() : itemsFor;
    if (!items || !items.filter(Boolean).length) return false;
    e.preventDefault();
    e.stopPropagation();
    setMenu({ x: e.clientX, y: e.clientY, items });
    return true;
  }, []);

  const onLongPress = useCallback((itemsFor) => holdProps(onContextMenu(itemsFor)), [onContextMenu]);

  return {
    onContextMenu,
    onLongPress,
    closeContextMenu: close,
    contextMenu: menu ? <ContextMenu menu={menu} onClose={close} label={label} /> : null,
  };
};

// The "..." button form of the same menu. Right-click is invisible: nothing
// on a page says it is there. This is what says the actions exist, and it
// opens the same list - build the items once and hand them to both.
//
//   items      as ContextMenu's
//   label      the button's tooltip and accessible name ("More actions")
//   icon       the glyph, "more" by default
//   text       words in the button instead of the glyph, with an arrow: a
//              drop-down ("3 of 5"), for a list to tick
//   align      'right' (default) or 'left': which edge of the button the
//              menu lines up with
//
// The menu is fixed to the window, placed against the button, so a card's
// overflow or a table that scrolls sideways does not cut it off; it opens
// upward when there is no room below and more above, and closes when the page
// scrolls, as the right-click menu does. Its button carries aria-expanded,
// which under glass lifts the card it sits in above the cards after it while
// it is open.
export const MenuButton = ({ items, label = inLang('More actions'), icon = 'more', text, align = 'right', className = '' }) => {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const menuRef = useRef(null);
  useFocusBack(open, menuRef);
  useCloseOutside(open, wrap, () => setOpen(false), true);

  useLayoutEffect(() => {
    const el = menuRef.current;
    if (!open || !el || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    const w = el.offsetWidth;
    const hgt = el.offsetHeight;
    const x = Math.max(8, Math.min(align === 'left' ? r.left : r.right - w, document.documentElement.clientWidth - w - 8));
    const below = window.innerHeight - r.bottom;
    const y = hgt + 12 > below && r.top > below ? Math.max(8, r.top - 4 - hgt) : r.bottom + 4;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.visibility = 'visible';
    takeFocus(el);
  }, [open]);

  const live = (items || []).filter(Boolean);
  if (!live.length) return null;

  return (
    <div className={`relative shrink-0 ${className}`} ref={wrap}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={label}
        aria-label={text ? `${label}: ${text}` : label}
        // The same square as a Button beside it, with a drawn ellipsis.
        className={`inline-flex items-center justify-center ${text ? 'gap-1.5 h-8 pl-2.5 pr-2 text-sm whitespace-nowrap' : 'w-8 h-8'} rounded-lg bg-gray-200/70 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`}
      >
        {text ? <Fragment>{text}<Icon icon="chevronDown" size={14} className="opacity-60" /></Fragment> : <Icon icon={icon} size={16} />}
      </button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          tabIndex={-1}
          aria-label={label}
          // Hidden until placed, so it never shows for a frame at 0,0.
          className={`fixed z-50 text-left focus:outline-hidden ${WIDTH} ${PANEL} ${live.some((i) => i.items) ? '' : 'max-h-[calc(100dvh-1rem)] overflow-y-auto scrollbar-thin'}`}
          style={{ left: '0px', top: '0px', visibility: 'hidden' }}
          onKeyDown={(e) => onMenuKey(e)}
        >
          <MenuItems items={live} onPick={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
};

// No browser right-click menu over the app, for an app that has menus of its
// own: where right-clicking means something the app opens its menu, and
// everywhere else nothing happens, rather than the browser's Back, Reload and
// View source turning up beside the app's. In an app embedded in a frame -
// DSM's windows are one - those act on the frame, and Reload drops whatever a
// dialog held.
//
// Text fields keep the browser's menu: it is how paste and spelling
// suggestions are reached. Registered on the document, after any element's own
// handler, so the app's menus have already opened by the time this cancels the
// browser's.
export const useNoBrowserMenu = (enabled = true) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const onContextMenu = (e) => {
      const t = e.target;
      if (t && t.closest && t.closest(
        'textarea, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="button"]):not([type="submit"])',
      )) return;
      e.preventDefault();
    };
    document.addEventListener('contextmenu', onContextMenu);
    return () => document.removeEventListener('contextmenu', onContextMenu);
  }, [enabled]);
};

export default ContextMenu;
