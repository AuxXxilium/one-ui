import { useState, useRef } from 'preact/hooks';
import { useVisiblePoll } from './useVisiblePoll.js';

// Whether a newer build of the app has been installed than the one this page
// runs, and a way onto it. From Arc Control; the Arc apps all have it.
//
//   export const { useNewBuild, reloadApp } = newBuildOf('arc-vmm');
//
// The bundle's name carries a hash of its contents (<name>.<hash>.js), so
// index.html as the server has it now names the installed build; the page
// names its own. A window left open through an update went on running the old
// code against the new CGIs, and pages were missing or broken until the whole
// DSM page was force-reloaded.
//
// index.html is a static file: no CGI, no privileged shell on the NAS, and
// not in the app's request queue. Read at open, then every five minutes while
// the page is visible, and at once on coming back to it.
//
// The read at open replaces the page straight away: nothing has been done on
// it yet, and an old index.html the browser held on to is exactly what it
// finds. The marker in the URL keeps that to once, should the server's answer
// somehow not settle it. Later it only says so (stale), for a reload when the
// user chooses - a form half filled in is not to be thrown away.
export const newBuildOf = (app) => {
  // "<app>." and not "<app>": a second window's bundle, or a page's, is
  // <app>-<what>.<hash>.js.
  const NAME = new RegExp(`^${app}\\.[0-9a-f]{6,}\\.js$`);
  const BUNDLE = new RegExp(`src="(?:[^"]*\\/)?(${app}\\.[0-9a-f]{6,}\\.js)"`);

  // The bundle this page runs; empty in a development build, whose name has no
  // hash and which this leaves alone.
  const runningBundle = () => {
    const el = document.querySelector(`script[src*="${app}."]`);
    const name = ((el && el.getAttribute('src')) || '').split('?')[0].split('/').pop();
    return NAME.test(name) ? name : '';
  };

  // The page again, from the server, on the page it was showing.
  const reloadApp = (tab, auto = false) => {
    const q = new URLSearchParams({ v: String(Date.now()) });
    if (tab) q.set('tab', tab);
    if (auto) q.set('fresh', '1');
    window.location.replace(`index.html?${q}`);
  };

  // For a page whose file cannot be had (lazyPage's failed): the app was
  // updated and its old files are gone. Once a minute at most, for a file that
  // stays gone.
  const reloadForFile = (tab) => {
    const last = Number(new URLSearchParams(window.location.search).get('v')) || 0;
    if (Date.now() - last > 60000) reloadApp(tab, true);
  };

  const useNewBuild = (tab) => {
    const [stale, setStale] = useState(false);
    const first = useRef(true);
    const tabRef = useRef(tab);
    tabRef.current = tab;

    const check = async () => {
      const mine = runningBundle();
      const atOpen = first.current;
      first.current = false;
      if (!mine) return;
      try {
        const r = await fetch(`index.html?v=${Date.now()}`, { cache: 'no-store' });
        if (!r.ok) return;
        const m = (await r.text()).match(BUNDLE);
        if (!m || m[1] === mine) return;
        const reloaded = new URLSearchParams(window.location.search).has('fresh');
        if (atOpen && !reloaded) reloadApp(tabRef.current, true);
        else setStale(true);
      } catch (e) {
        // The NAS out of reach, or mid-update: asked again next time.
      }
    };

    useVisiblePoll(check, 300000, !stale);
    return stale;
  };

  return { useNewBuild, reloadApp, reloadForFile };
};
