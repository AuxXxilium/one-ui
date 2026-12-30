// The accent colour and light/dark mode, and the presets the accent can be
// set to.
//
// Every accent-coloured class is a Tailwind `blue-*` utility, and one-ui.css
// points that whole scale at CSS variables. Applying a theme is therefore only
// setting those variables: no class names change and nothing re-renders.
//
// Each preset carries a full 50-950 scale rather than one colour with the rest
// derived from it; shades generated from a single hue give muddy midtones.
// Shades are "R G B" triples rather than hex so CSS can add an alpha to them:
// rgb(var(--accent-200) / 0.22).
//
// No Preact in this file, so a plain page can use it too: plain/entry.js
// builds it into one-ui-plain.js. The hook for Preact apps is useTheme.js.

import { tk } from './i18n/tk';

export const DEFAULT_ACCENT = 'blue';

// The five colours every app offers, with the same scales, so they can all
// be set to look alike.
//
// `on` is the text colour on a solid accent surface (a primary button, a
// page's icon tile): white, but near-black on amber and the pastel green,
// where white reads at under 3:1. `swatch` is the shade the menu's dot is
// drawn in - 600, the buttons', except amber's 500, which reads as amber
// where its 600 reads as orange.
const DARK_ON = '26 26 26';

export const ACCENT_PRESETS = [
  {
    id: 'red',
    label: tk('Red'),
    shades: {
      50: '254 242 242', 100: '254 226 226', 200: '254 202 202', 300: '252 165 165', 400: '248 113 113',
      500: '232 68 68', 600: '209 43 43', 700: '176 32 32', 800: '146 28 28', 900: '122 28 28', 950: '69 10 10',
    },
  },
  {
    id: 'blue',
    label: tk('Blue'),
    shades: {
      50: '239 246 255', 100: '219 234 254', 200: '191 219 254', 300: '147 197 253', 400: '96 165 250',
      500: '59 130 246', 600: '37 99 235', 700: '29 78 216', 800: '30 64 175', 900: '30 58 138', 950: '23 37 84',
    },
  },
  {
    id: 'amber',
    label: tk('Amber'),
    on: DARK_ON,
    swatch: 500,
    shades: {
      50: '255 251 235', 100: '254 243 199', 200: '253 230 138', 300: '253 224 138', 400: '252 211 77',
      500: '251 191 36', 600: '245 158 11', 700: '217 119 6', 800: '120 53 15', 900: '69 26 3', 950: '50 19 2',
    },
  },
  {
    id: 'graphite',
    label: tk('Graphite'),
    shades: {
      50: '248 250 252', 100: '241 245 249', 200: '226 232 240', 300: '203 213 225', 400: '148 163 184',
      500: '100 116 139', 600: '71 85 105', 700: '51 65 85', 800: '30 41 59', 900: '15 23 42', 950: '2 6 23',
    },
  },
  // Soft at 400-600, where buttons and the dot are, and dark from 700 down,
  // so the light theme's 700 labels still read on white (5:1).
  {
    id: 'green',
    label: tk('Pastel Green'),
    on: DARK_ON,
    shades: {
      50: '240 253 244', 100: '220 252 231', 200: '193 241 211', 300: '160 228 186', 400: '134 214 164',
      500: '110 199 145', 600: '88 180 125', 700: '46 125 80', 800: '32 96 61', 900: '22 70 45', 950: '12 40 26',
    },
  },
];

// Presets an earlier build of one of the apps offered, onto the nearest one
// still here, so a stored choice does not silently fall back to the default.
const RETIRED = {
  orange: 'amber',
  slate: 'graphite',
  rose: 'red',
  fuchsia: 'red',
  emerald: 'green',
  lime: 'green',
  cyan: 'blue',
  violet: 'blue',
};

const findPreset = (id) => ACCENT_PRESETS.find((p) => p.id === id);

// The dot's colour in the appearance menu.
export const swatchOf = (preset) => `rgb(${preset.shades[preset.swatch || 600]})`;

// Write a preset's scale onto <html> as CSS variables, or onto `root`, say
// the <html> of a frame that shows a page in a colour of its own.
//
// An unknown id falls back rather than returning early: leaving the variables
// unset would paint every accented element transparent.
export function applyAccent(id, fallback = DEFAULT_ACCENT, root = typeof document === 'undefined' ? null : document.documentElement) {
  if (!root) return;
  const preset = findPreset(id) || findPreset(fallback) || findPreset(DEFAULT_ACCENT);
  Object.keys(preset.shades).forEach((shade) => {
    root.style.setProperty(`--accent-${shade}`, preset.shades[shade]);
  });
  // Always set: going from amber to another has to take its dark text away.
  root.style.setProperty('--accent-on', preset.on || '255 255 255');
  // What protects, beside data in the accent (DriveRow, CapacityBar): green,
  // and another colour where the accent is green.
  root.style.setProperty('--accent-safe', preset.safe || '22 163 74');
  // The checkbox tick and the radio dot, in the same colour as text on the
  // accent, so they turn dark on amber like a primary button's label. A data
  // URL cannot read a CSS variable, so the SVG is built here with the colour
  // written in. one-ui.css has white fallbacks for the moment before this runs.
  const on = `rgb(${(preset.on || '255 255 255').split(' ').join(',')})`;
  const svg = (body) => `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'>${body}</svg>`)}")`;
  root.style.setProperty('--accent-check', svg(
    `<path d='M4.5 8.5l2.5 2.5 4.5-5' fill='none' stroke='${on}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/>`));
  root.style.setProperty('--accent-dot', svg(`<circle cx='8' cy='8' r='3' fill='${on}'/>`));
}

// Light or dark: the .dark class on <html>, which every `dark:` class and the
// stylesheets read.
export function applyDark(on) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', !!on);
}

// Solid or glass boxes: the .glass class on <html>, which makes every .panel
// a little see-through. See one-ui.css.
export function applyGlass(on) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('glass', !!on);
}

// The navigation's three looks, one choice for the sections, the lists and
// the desktop's windows (columns.css): 'one' (the row's group colour as a bar
// on the left, a tint and the name in it), 'corner' (a thin line round the
// upper left corner in it) and 'simple' (the grey step with the filled tile).
// data-menu on <html>; the rows have the same size in all three. An app that
// never sets it keeps the look and the sizes it had.
export const MENU_STYLES = [
  { id: 'one', label: tk('One UI') },
  { id: 'corner', label: tk('Corner') },
  { id: 'simple', label: tk('Simple') },
];
export const DEFAULT_MENU = 'one';
const menuOf = (id, fallback = DEFAULT_MENU) => (MENU_STYLES.some((m) => m.id === id) ? id : fallback);

export function applyMenu(id) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-menu', menuOf(id));
}

export function readStoredMenu(key = 'menuStyle', fallback = DEFAULT_MENU) {
  try {
    return menuOf(localStorage.getItem(key), fallback);
  } catch (e) {
    return fallback;
  }
}

// The groups' colours by name. A group's colour belongs to its id, not to its
// place: an app names it (`tone` on a group or a row), so it stays when other
// groups come and go. In this order where nothing names one.
export const TONES = ['red', 'blue', 'violet', 'green', 'pink', 'cyan', 'orange', 'yellow', 'indigo', 'lime'];
export const toneClass = (tone) => (TONES.indexOf(tone) !== -1 ? `oui-tone-${tone}` : '');

// The stored accent, checked against the presets. A value left by an older
// build is mapped onto its successor; anything else is treated as unset.
export function readStoredAccent(key = 'accentColor', fallback = DEFAULT_ACCENT) {
  try {
    let saved = localStorage.getItem(key);
    if (saved && RETIRED[saved]) saved = RETIRED[saved];
    if (saved && findPreset(saved)) return saved;
  } catch (e) {
    // Private mode, or storage disabled by policy. The default is fine.
  }
  return fallback;
}

// The stored mode. With nothing stored, the system setting decides, so a
// first visit matches the rest of the desktop.
export function readStoredDark(key = 'darkMode') {
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'true' || saved === 'false') return saved === 'true';
  } catch (e) {
    // Blocked storage: fall through to the system setting.
  }
  return typeof window !== 'undefined' && !!window.matchMedia
    && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// The stored surface: glass only when it was picked.
export function readStoredGlass(key = 'surfaceGlass') {
  try {
    return localStorage.getItem(key) === 'true';
  } catch (e) {
    return false;
  }
}

export function storeValue(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (e) {
    // Private browsing or a full quota: the choice applies for this visit only.
  }
}
