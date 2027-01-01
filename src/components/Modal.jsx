import { h, Fragment, createContext } from 'preact';
import { useContext, useEffect, useRef, useState } from 'preact/hooks';
import { createPortal } from 'preact/compat';
import Button, { IconOnly } from './Button';
import { Icon } from '../icons';
import { t } from '../i18n';

const SUCCESS_AUTO_CLOSE_MS = 2000;

const SIZES = {
  sm: 'max-w-md',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
  // For a dialog that SHOWS something - a log, a console - rather than asks
  // for something: nearly the whole window.
  full: 'max-w-[min(96vw,110rem)]',
};

// The dialogs open now, the newest last: Escape closes only the one on top,
// and the page behind them is held still until the last one closes. Counted,
// because dialogs nest: an inner one closing must not set the page free.
const stack = [];

// Holds the page still; returns the release. An app whose page scrolls
// otherwise than in <body> hands in its own (setPageLock).
let lockPage = () => {
  const before = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  return () => { document.body.style.overflow = before; };
};
export const setPageLock = (fn) => { lockPage = fn; };

// Where dialogs are drawn: in <body>, whatever opened them. A card is a
// stacking context of its own (.panel under glass), and so is anything with a
// blur or a transform: a dialog drawn inside one lay under the next card. Only
// an app that lives in a shadow root, whose styles end there, hands in another
// place (setDialogHome), or null for where the dialog is written.
let home = () => document.body;
export const setDialogHome = (fn) => { home = fn; };
// The place for the dialogs inside one part of the app, before setDialogHome's:
// an element, or null for where they are written. For a dialog drawn in the
// browser's top layer (<dialog>, showModal()): in <body> it would lie under
// that layer and take no click.
export const DialogPlace = createContext(undefined);
let locks = 0;
let release = null;
const holdPage = () => {
  if (!locks) release = lockPage();
  locks += 1;
  return () => {
    locks -= 1;
    if (!locks && release) { release(); release = null; }
  };
};

// Where Escape is not the dialog's: a console or terminal takes it for the
// guest, a field marked data-own-escape for itself.
const OWN_ESCAPE = 'canvas, .xterm, [contenteditable="true"], [data-own-escape]';

// A dialog over the page.
//
//   title       a string or anything to render
//   size        sm, md, lg, xl, or full (a log, a console)
//   footer      what sits in the bottom bar: your own buttons. Left out there
//               is none: the x closes, and no second button says the same
//   onConfirm   a question ("Delete this file?"): Cancel and the confirm
//               button below it, with confirmIcon - a check unless you name
//               the action's own (trash for Delete, power for Shut down...)
//   saves       the dialog is a form: its confirm button ("Save", "Create")
//               stands alone at the bottom, and the x is the Cancel
//               onConfirm may return a promise: the button waits until it settles, and
//               a second click before then does nothing
//   confirmDisabled   the button off, for a form still incomplete
//   headerExtra controls of the dialog as a whole, before the close button
//   headerBelow on a phone headerExtra takes a line of its own under the
//               title, and the close button stays beside the title; the
//               buttons below stay in sight however tall they are
//   hideClose   no x, for a header that has a Cancel of its own
//   iconSize    the glyphs' in the buttons below, in px (14)
//   scrollBody  false for content that manages its own height
//   still       no fading in, where it takes the place of another dialog
//   type        "success" is a small self-closing confirmation instead.
//   confirmLabel, cancelLabel, closeLabel, successLabel   its words, for an
//               app in another language
//
// Escape and a click on the backdrop close it (not while its confirm is under
// way, nor while a menu is open over it); the page behind stops scrolling
// while it is open. On a phone it takes the whole screen, its content
// scrolling between the header and the footer. Buttons in it keep their
// words (IconOnly).
const Modal = ({
  isOpen, onClose, title, children, message, size = 'md',
  footer, showFooter = true, saves = false, onConfirm, confirmLabel = t('Confirm'), confirmVariant = 'primary', confirmIcon = 'check',
  confirmDisabled = false, headerExtra, headerBelow = false, hideClose = false, scrollBody = true, still = false, type,
  iconSize, cancelLabel = t('Cancel'), closeLabel = t('Close'), successLabel = t('Success'),
}) => {
  const place = useContext(DialogPlace);
  const isSuccess = type === 'success';
  const inFlight = useRef(false);
  const [pending, setPending] = useState(false);
  // The latest onClose, for the key handler bound once per opening.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return undefined;
    const me = {};
    stack.push(me);
    const letGo = holdPage();
    const onKey = (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented || stack[stack.length - 1] !== me || inFlight.current) return;
      const at = (e.composedPath && e.composedPath()[0]) || e.target;
      if (at && at.closest && at.closest(OWN_ESCAPE)) return;
      if ([...document.querySelectorAll('[role="menu"]')].some((m) => m.getClientRects().length > 0)) return;
      e.preventDefault();
      if (closeRef.current) closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      stack.splice(stack.indexOf(me), 1);
      letGo();
      inFlight.current = false;
      setPending(false);
    };
  }, [isOpen]);

  // A success dialog announces the result and closes itself.
  useEffect(() => {
    if (!isOpen || !isSuccess || !onClose) return undefined;
    const timer = setTimeout(onClose, SUCCESS_AUTO_CLOSE_MS);
    return () => clearTimeout(timer);
  }, [isOpen, isSuccess, onClose]);

  const confirm = (e) => {
    if (inFlight.current || confirmDisabled || !onConfirm) return;
    let result;
    inFlight.current = true;
    try {
      result = onConfirm(e);
    } catch (err) {
      inFlight.current = false;
      throw err;
    }
    if (result && typeof result.then === 'function') {
      setPending(true);
      const done = () => { inFlight.current = false; setPending(false); };
      // Settled either way; a rejection stays the caller's.
      Promise.resolve(result).finally(done);
    } else {
      inFlight.current = false;
    }
  };

  if (!isOpen) return null;

  const confirmButton = (
    <Button onClick={confirm} variant={confirmVariant} icon={confirmIcon} iconSize={iconSize} disabled={pending || confirmDisabled}>{confirmLabel}</Button>
  );
  const defaultFooter = onConfirm ? (
    <Fragment>
      {(!saves || hideClose) && <Button onClick={onClose} variant="secondary" icon="close" iconSize={iconSize}>{cancelLabel}</Button>}
      {confirmButton}
    </Fragment>
  ) : hideClose && (
    <Button onClick={onClose} variant="secondary" icon="close" iconSize={iconSize}>{closeLabel}</Button>
  );
  const footerContent = footer === false || !showFooter ? null : footer || defaultFooter;

  const box = isSuccess ? (
    <div className="relative panel panel-dialog rounded-2xl shadow-2xl max-w-sm w-full p-5 m-3 text-center" onClick={(e) => e.stopPropagation()}>
      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400">
        <Icon icon="check" size={24} />
      </div>
      <h2 className="mt-3 text-base font-semibold text-gray-900 dark:text-white">{title || successLabel}</h2>
      {(message || children) && <div className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">{message || children}</div>}
    </div>
  ) : (
    <div
      className={`relative panel panel-dialog flex flex-col max-sm:h-dvh max-sm:rounded-none sm:rounded-2xl shadow-2xl ${SIZES[size] || SIZES.md} max-sm:max-w-none w-full ${headerBelow ? 'sm:max-h-[calc(100dvh-1.5rem)]' : ''}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* The same scale as a Card header, so a dialog does not arrive
          noticeably larger than the page that opened it. The title keeps its
          line; the controls beside it wrap. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2.5 shrink-0">
        <h2 className={`text-base font-semibold text-gray-900 dark:text-white ${headerExtra ? (headerBelow ? 'min-w-0 max-sm:flex-1 sm:shrink-0 sm:whitespace-nowrap' : 'shrink-0 whitespace-nowrap') : 'min-w-0 flex-1'}`}>{title}</h2>
        {headerExtra && <div className={`flex flex-wrap items-center justify-end gap-x-3 gap-y-2 ml-auto min-w-0 ${headerBelow ? 'max-sm:order-last max-sm:w-full' : ''}`}>{headerExtra}</div>}
        {!hideClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-1 -mr-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label={closeLabel}
          >
            <Icon icon="close" size={20} />
          </button>
        )}
      </div>

      {/* The body scrolls on its own - unless what it holds already has a
          list that scrolls (a file picker, search results): then the body
          grows to fit and only the list scrolls, rather than one scrollbar
          beside another. As tall as the window allows. */}
      <div className={scrollBody
        ? `${headerBelow ? 'min-h-0 ' : ''}` + 'px-4 py-3 max-h-[calc(100dvh-8rem)] max-sm:max-h-none max-sm:flex-1 max-sm:min-h-0 overflow-y-auto has-[.overflow-y-auto]:max-h-none has-[.overflow-y-auto]:overflow-visible has-[.overflow-auto]:max-h-none has-[.overflow-auto]:overflow-visible'
        : 'px-4 py-3 max-sm:flex-1 max-sm:min-h-0 max-sm:overflow-y-auto'}
      >
        {children || (message && <p className="text-sm text-gray-700 dark:text-gray-300">{message}</p>)}
      </div>

      {footerContent && (
        <div className="flex justify-end gap-2 px-4 py-2.5 shrink-0 sm:rounded-b-2xl bg-black/[0.04] dark:bg-white/[0.04]">
          {footerContent}
        </div>
      )}
    </div>
  );

  const dialog = (
    // data-modal lets a page's right-click menu tell a click inside a dialog
    // from one on the page behind it.
    <IconOnly.Provider value={false}>
      <div
        className={`fixed inset-0 m-0! z-50 overflow-y-auto scrollbar-thin ${still ? '' : 'animate-[oui-fade-in_0.18s_ease-out_backwards] motion-reduce:animate-none'}`}
        role="dialog"
        aria-modal="true"
        aria-label={typeof title === 'string' ? title : undefined}
        data-modal
      >
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={onClose} />
        {/* min-h-full, not min-h-screen: the scroller above is already the
            viewport, and a child a full screen tall plus this padding always
            overflowed it. */}
        <div className={`flex min-h-full items-center justify-center box-border ${isSuccess ? 'p-3' : 'p-0 sm:p-3'}`}>
          {box}
        </div>
      </div>
    </IconOnly.Provider>
  );
  const at = place !== undefined ? place : home && home();
  return at ? createPortal(dialog, at) : dialog;
};

export default Modal;
