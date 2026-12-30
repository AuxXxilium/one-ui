// The language DSM shows this user, for startLang({ detect: dsmLang }).
//
// DSM's desktop holds it resolved: the user's own choice, or for "Same as the
// browser" the one DSM found. An app of DSM's stands in a frame of that
// window and may read it.
import { langOf } from './core.js';

// DSM's codes; the ones we have no texts for (jpn, krn, chs ...) are English.
const CODES = { enu: 'en', ger: 'de', fre: 'fr', spn: 'es', rus: 'ru', trk: 'tr' };
export const fromDsm = (code) => {
  const c = String(code || '').toLowerCase();
  if (!c || c === 'def') return '';
  return CODES[c] || (/^[a-z]{3}$/.test(c) ? 'en' : langOf(c) || 'en');
};

const KEPT = 'arcDsmLang';

export const dsmLang = () => {
  for (const w of [window.parent, window.top, window.opener, window]) {
    try {
      const l = w && fromDsm((w.SYNO && w.SYNO.SDS && w.SYNO.SDS.Session && w.SYNO.SDS.Session.lang)
        || (typeof w._S === 'function' && w._S('lang')));
      if (l) {
        try { localStorage.setItem(KEPT, l); } catch (e) { /* not kept */ }
        return l;
      }
    } catch (e) { /* a window of another origin */ }
  }
  // The page on its own, by its address: the one it had in DSM last.
  try { return langOf(localStorage.getItem(KEPT)); } catch (e) { return ''; }
};
export default dsmLang;
