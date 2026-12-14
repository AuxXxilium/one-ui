// The theme for plain pages, built into one-ui-plain.js (npm run build).
//
// Loaded with a plain <script> in the page's <head>, before the body paints,
// so a dark page does not flash white. It applies what the apps apply - the
// stored mode, colour and surface - from the same preset table as the
// Tailwind preset, so a preset added to src/theme.js reaches plain pages too.
//
//   <script src="one-ui-plain.js"
//           data-accent-key="accentColor" data-dark-key="darkMode"
//           data-default-accent="blue"></script>
//
// data-accent="amber" gives the page a colour of its own, over one a visitor
// picked elsewhere on the site; data-default-accent is only for a first visit.
// All the data- attributes are optional. window.OneUI lets the page change
// the look itself: OneUI.setDark(true), OneUI.setAccent('amber'),
// OneUI.setGlass(true) - confirm something: OneUI.toast('Saved.') - and ask
// first: await OneUI.confirm('Delete this?').
import {
  ACCENT_PRESETS, applyAccent, applyDark, applyGlass, readStoredAccent, readStoredDark, readStoredGlass, storeValue,
} from '../src/theme';
import { toast, dismissToast, subscribeToasts } from '../src/toast';
import { watchSliders } from './sliders';
import { watchTabs } from './tabs';
import { confirmDialog } from './dialog';

const opts = (document.currentScript && document.currentScript.dataset) || {};
const ACCENT_KEY = opts.accentKey || 'accentColor';
const DARK_KEY = opts.darkKey || 'darkMode';
const GLASS_KEY = opts.glassKey || 'surfaceGlass';
const DEFAULT = opts.defaultAccent || 'blue';
const OWN = ACCENT_PRESETS.some((p) => p.id === opts.accent) ? opts.accent : null;

// What the page itself picked through OneUI, over what is stored: where
// storage is blocked (a file opened from disk, some private windows) the
// choice still applies for as long as the page is open.
let picked = {};
const dark = () => ('dark' in picked ? picked.dark : readStoredDark(DARK_KEY));
const accent = () => ('accent' in picked ? picked.accent : OWN || readStoredAccent(ACCENT_KEY, DEFAULT));
const glass = () => ('glass' in picked ? picked.glass : readStoredGlass(GLASS_KEY));

function applyAll() {
  applyDark(dark());
  applyAccent(accent(), DEFAULT);
  applyGlass(glass());
}

applyAll();

// Follow the other windows live: the storage event fires in every OTHER
// window on the origin when a key changes, so switching the look in the main
// app repaints a page that is already open beside it.
window.addEventListener('storage', (e) => {
  if (e.key === null || e.key === DARK_KEY || e.key === ACCENT_KEY || e.key === GLASS_KEY) {
    picked = {};
    applyAll();
  }
});

// The toasts, drawn into one .oui-toasts box at the end of the body: the same
// queue the apps' Toaster draws (src/toast.js), three seconds each, a click
// dismisses one. Built on the first toast, since this script runs in the
// <head> before there is a body.
let toastBox = null;
const drawToasts = (list) => {
  if (!toastBox) {
    if (!list.length || !document.body) return;
    toastBox = document.createElement('div');
    toastBox.className = 'oui-toasts';
    toastBox.setAttribute('role', 'status');
    toastBox.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastBox);
  }
  toastBox.replaceChildren(...list.map((x) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = x.kind === 'info' ? 'oui-toast oui-toast-info' : 'oui-toast';
    b.textContent = x.message;
    b.addEventListener('click', () => dismissToast(x.id));
    return b;
  }));
};
subscribeToasts(drawToasts);

// The sliders (sliders.js): wired once the page is parsed, so a drawing the
// page builder wrote after a select is there to be taken over; ones added
// later are wired as they come.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => watchSliders(document));
else watchSliders(document);

// Page tabs (tabs.js): one listener on the document, for tabs now and later.
watchTabs(document);

window.OneUI = {
  presets: ACCENT_PRESETS,
  // OneUI.toast('Saved.') or OneUI.toast('Synced', 'info').
  toast,
  // await OneUI.confirm('Delete this?', { ok: 'Delete', danger: true }): true or false.
  confirm: confirmDialog,
  setDark(on) { picked.dark = !!on; storeValue(DARK_KEY, !!on); applyAll(); },
  setAccent(id) { picked.accent = ACCENT_PRESETS.some((p) => p.id === id) ? id : DEFAULT; storeValue(ACCENT_KEY, id); applyAll(); },
  setGlass(on) { picked.glass = !!on; storeValue(GLASS_KEY, !!on); applyAll(); },
  get dark() { return dark(); },
  get accent() { return accent(); },
  get glass() { return glass(); },
};
