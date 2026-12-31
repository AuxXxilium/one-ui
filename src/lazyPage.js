import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';

// A page of the app in a file of its own, so opening the app does not wait
// for the pages behind it.
//
//   const DisksTab = lazyPage(() => import('./tabs/DisksTab'), options);
//   preloadPages([DisksTab, ...]);
//
// Used like the component itself. While its file is on the way it shows
// `waiting` (with words in it a function, () => <Loading message={t('...')} />:
// this is called while the app loads, before there is a language); once loaded it draws at once, on every later visit in the first
// render. `failed` is called when the file cannot be had: after an update of
// the app its old files are gone, and a reload is the way on. Where nothing
// reloads, it is asked for again every five seconds: a NAS out of reach for a
// moment does not leave the page waiting.
export const lazyPage = (load, { waiting = null, failed } = {}) => {
  let Page = null;
  let pending = null;
  const preload = () => {
    if (!pending) {
      pending = load().then((m) => { Page = m.default || m; }, (e) => { pending = null; throw e; });
    }
    return pending;
  };
  const Lazy = (props) => {
    const [, redraw] = useState(0);
    useEffect(() => {
      if (Page) return undefined;
      let on = true;
      let again = null;
      const get = () => preload().then(() => { if (on) redraw(1); }, (e) => {
        if (!on) return;
        if (failed) failed(e);
        again = setTimeout(get, 5000);
      });
      get();
      return () => { on = false; clearTimeout(again); };
    }, []);
    if (Page) return h(Page, props);
    return typeof waiting === 'function' ? waiting() : waiting;
  };
  Lazy.preload = preload;
  return Lazy;
};

// The pages' files, one after the other once the app is up and the browser
// has nothing better to do: a page then opens without a wait, and one opened
// after an update still has the files of the build it belongs to.
export const preloadPages = (pages) => {
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));
  const next = (i) => {
    if (i >= pages.length) return;
    idle(() => pages[i].preload().then(() => next(i + 1), () => {}));
  };
  const start = () => setTimeout(() => next(0), 1000);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
};
