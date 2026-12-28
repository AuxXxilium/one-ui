// Takes the screenshots in docs/renders from the demo in this folder, with headless
// Chrome or Edge.
//   npm run render      (builds first)
//
// The browser is found automatically; set CHROME_PATH to override.
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];
const executablePath = candidates.find((p) => p && existsSync(p));
if (!executablePath) {
  console.error('No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.');
  process.exit(1);
}

const OUT = 'docs/renders';
mkdirSync(OUT, { recursive: true });
// The layout and the wallpaper are remembered between pictures like the rest
// of the look, so every picture says which it wants: classic on the wash
// unless it names another.
const url = (file, query) => {
  const look = ['layout=classic', 'wallpaper=wash'].filter((kv) => !query.includes(`${kv.split('=')[0]}=`)).join('&');
  return `${pathToFileURL(resolve('demo', file)).href}?seed=42&${look}&${query}`;
};

// The bottom-right corner, where the host widget sits, with the cards behind it.
const CORNER = { x: 880, y: 400, width: 560, height: 500 };

// name, file, query, options. widget=0 leaves the host widget out of the
// pictures that are not about it: its button would sit over the content in the
// corner of every page.
const SHOTS = [
  ['overview-light', 'index.html', 'page=overview&dark=0&accent=blue&glass=0&widget=0'],
  ['overview-dark', 'index.html', 'page=overview&dark=1&accent=blue&glass=0&widget=0'],
  ['overview-glass-light', 'index.html', 'page=overview&dark=0&accent=blue&glass=1&widget=0'],
  ['overview-glass-dark', 'index.html', 'page=overview&dark=1&accent=amber&glass=1&widget=0'],
  ['components-amber', 'index.html', 'page=components&dark=0&accent=amber&glass=0&widget=0'],
  ['side-tabs-dark', 'index.html', 'page=components&dark=1&accent=blue&glass=1&widget=0'],
  ['forms-dark-green', 'index.html', 'page=forms&dark=1&accent=green&glass=0&widget=0'],
  ['time-picker', 'index.html', 'page=forms&dark=0&accent=blue&glass=1&widget=0&open=time', { tall: false }],
  ['time-picker-phone', 'index.html', 'page=forms&dark=1&accent=amber&glass=0&widget=0&open=time', { width: 390, height: 844, scale: 2, tall: false }],
  ['tables-graphite', 'index.html', 'page=tables&dark=0&accent=graphite&glass=0&widget=0'],
  ['pictures-dark', 'index.html', 'page=pictures&dark=1&accent=blue&glass=0&widget=0'],
  ['figures-light', 'index.html', 'page=figures&dark=0&accent=blue&glass=0&widget=0'],
  ['dialog-confirm', 'index.html', 'page=dialogs&dark=0&accent=red&glass=0&modal=confirm&widget=0', { tall: false }],
  ['dialogs-dark', 'index.html', 'page=dialogs&dark=1&accent=blue&glass=1&widget=0'],
  ['appearance-menu', 'index.html', 'page=about&dark=0&accent=blue&glass=1&widget=0&account=0', { tall: false, menu: true }],
  ['menus-glass-light', 'index.html', 'page=menus&dark=0&accent=green&glass=1&menu=1&widget=0', { tall: false }],
  ['menus-glass-dark', 'index.html', 'page=menus&dark=1&accent=amber&glass=1&menu=1&widget=0', { tall: false }],
  ['context-menu-glass-light', 'index.html', 'page=menus&dark=0&accent=red&glass=1&ctx=1&widget=0', { tall: false }],
  ['context-menu-dark', 'index.html', 'page=menus&dark=1&accent=graphite&glass=0&ctx=1&widget=0', { tall: false }],
  ['submenu-glass-dark', 'index.html', 'page=menus&dark=1&accent=blue&glass=1&menu=1&sub=1&widget=0', { tall: false }],
  ['row-menu-light', 'index.html', 'page=tables&dark=0&accent=green&glass=0&widget=0&rowmenu=1', { tall: false }],
  ['toast-glass-light', 'index.html', 'page=dialogs&dark=0&accent=blue&glass=1&toast=1&widget=0', { tall: false, wait: 300 }],
  ['toast-dark', 'index.html', 'page=dialogs&dark=1&accent=amber&glass=0&toast=1&widget=0', { tall: false, wait: 300 }],
  ['dialog-list', 'index.html', 'page=dialogs&dark=0&accent=blue&glass=0&modal=list&widget=0', { tall: false }],
  ['page-help', 'index.html', 'page=overview&dark=0&accent=red&glass=0&help=1&widget=0', { tall: false }],
  ['lightbox', 'index.html', 'page=tables&dark=0&accent=blue&glass=0&media=image&widget=0', { tall: false }],
  ['music-player', 'index.html', 'page=tables&dark=1&accent=blue&glass=1&media=audio&widget=0', { tall: false }],
  ['desktop-light', 'index.html', 'page=overview&dark=0&accent=blue&glass=0&layout=desktop&windows=tables,overview&widget=0', { tall: false, wait: 300 }],
  ['desktop-glass-dark', 'index.html', 'page=overview&dark=1&accent=green&glass=1&layout=desktop&wallpaper=aurora&windows=forms,components&widget=0', { tall: false, wait: 300 }],
  ['desktop-mountains', 'index.html', 'page=overview&dark=0&accent=red&glass=1&layout=desktop&wallpaper=mountains&windows=x&widget=0', { tall: false, wait: 300 }],
  ['desktop-launcher', 'index.html', 'page=overview&dark=1&accent=blue&glass=1&layout=desktop&wallpaper=waves&windows=x&open=launcher&widget=0', { tall: false, wait: 300 }],
  ['wallpaper-classic', 'index.html', 'page=overview&dark=1&accent=amber&glass=1&wallpaper=dusk&widget=0', { tall: false }],
  ['wallpaper-picker', 'index.html', 'page=about&dark=0&accent=blue&glass=1&wallpaper=waves&widget=0&open=look', { tall: false }],
  ['restart', 'index.html', 'page=dialogs&dark=0&accent=blue&glass=1&restart=restart&widget=0', { tall: false }],
  ['widget-solid-light', 'index.html', 'page=overview&dark=0&accent=blue&glass=0&widget=1', { tall: false, clip: CORNER }],
  ['widget-solid-dark', 'index.html', 'page=overview&dark=1&accent=blue&glass=0&widget=1', { tall: false, clip: CORNER }],
  ['widget-glass-light', 'index.html', 'page=overview&dark=0&accent=blue&glass=1&widget=1', { tall: false, clip: CORNER }],
  ['widget-glass-dark', 'index.html', 'page=overview&dark=1&accent=amber&glass=1&widget=1', { tall: false, clip: CORNER }],
  ['icons', 'index.html', 'page=icons&dark=0&accent=blue&glass=0&widget=0'],
  ['about-dark', 'index.html', 'page=about&dark=1&accent=red&glass=0&widget=0'],
  ['account-menu', 'index.html', 'page=about&dark=0&accent=blue&glass=1&widget=0&open=account', { tall: false }],
  ['account-menu-dark', 'index.html', 'page=about&dark=1&accent=amber&glass=0&widget=0&open=account', { tall: false }],
  ['account-appearance', 'index.html', 'page=about&dark=1&accent=blue&glass=1&widget=0&open=look', { tall: false }],
  ['phone', 'index.html', 'page=overview&dark=0&accent=blue&glass=0&widget=0', { width: 390, height: 844, scale: 2, tall: true }],
  ['phone-menu', 'index.html', 'page=overview&dark=1&accent=blue&glass=1&widget=0&open=pages', { width: 390, height: 844, scale: 2, tall: false }],
  ['plain-light', 'plain.html', 'x=1', { plain: { dark: false, glass: false, accent: 'blue' } }],
  // The page builder, and the file it makes, opened with its Preview button
  // and seen at the size and in the look given.
  ['builder', 'index.html', 'page=builder&dark=0&accent=blue&glass=0', { tall: false, wait: 300 }],
  ['builder-app-dark-glass', 'index.html', 'page=builder&dark=0&accent=blue&glass=0', { app: { dark: true, glass: true, accent: 'amber' } }],
  ['builder-app-phone', 'index.html', 'page=builder&dark=0&accent=blue&glass=0', { app: { dark: false, glass: false, accent: 'blue', width: 390, height: 844, scale: 2 } }],
  ['plain-dark-glass', 'plain.html', 'x=1', { plain: { dark: true, glass: true, accent: 'amber' } }],
];

const browser = await puppeteer.launch({ executablePath, headless: 'new' });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

for (const [name, file, query, opt = {}] of SHOTS) {
  const width = opt.width || 1440;
  const height = opt.height || 900;
  await page.setViewport({ width, height, deviceScaleFactor: opt.scale || 1 });

  if (opt.plain) {
    // The plain page reads its look from storage, as it would in a real app.
    await page.goto(url(file, query));
    await page.evaluate((p) => { OneUI.setDark(p.dark); OneUI.setGlass(p.glass); OneUI.setAccent(p.accent); }, opt.plain);
  } else {
    await page.goto(url(file, query));
  }
  await new Promise((r) => setTimeout(r, 400 + (opt.wait || 0)));

  if (opt.app) {
    const [made] = await Promise.all([
      new Promise((resolve) => browser.once('targetcreated', (t) => resolve(t.page()))),
      page.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Preview').click()),
    ]);
    made.on('pageerror', (e) => errors.push(e.message));
    await made.setViewport({ width: opt.app.width || 1440, height: opt.app.height || 900, deviceScaleFactor: opt.app.scale || 1 });
    await new Promise((r) => setTimeout(r, 400));
    // Preview shows the app in a sandboxed frame; the look is set in there.
    const app = await (await made.waitForSelector('iframe')).contentFrame();
    await app.waitForFunction(() => window.OneUI && document.querySelector('.oui-app'));
    await app.evaluate((p) => { OneUI.setDark(p.dark); OneUI.setGlass(p.glass); OneUI.setAccent(p.accent); }, opt.app);
    await new Promise((r) => setTimeout(r, 300));
    await made.screenshot({ path: `${OUT}/${name}.png` });
    await made.close();
    console.log(`${OUT}/${name}.png`);
    continue;
  }

  if (opt.menu) {
    await page.click('button[aria-label="Appearance"]');
    await new Promise((r) => setTimeout(r, 200));
  }

  // The app scrolls inside <main>, so a full-page shot would stop at the
  // window, and the plain page's fixed background would stop with it. Grow
  // the window to fit the page instead.
  if (opt.tall !== false) {
    const need = await page.evaluate(() => {
      const main = document.querySelector('main');
      return main ? main.scrollHeight + main.getBoundingClientRect().top : document.body.scrollHeight;
    });
    await page.setViewport({ width, height: Math.min(Math.max(height, Math.ceil(need)), 2600), deviceScaleFactor: opt.scale || 1 });
    await new Promise((r) => setTimeout(r, 200));
  }

  await page.screenshot({ path: `${OUT}/${name}.png`, ...(opt.clip ? { clip: opt.clip } : {}) });
  console.log(`${OUT}/${name}.png`);
}

await browser.close();
if (errors.length) {
  console.error('Errors in the page:\n' + errors.join('\n'));
  process.exit(1);
}
