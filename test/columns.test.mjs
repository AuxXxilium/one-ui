// Checks the columns layout (src/columns.jsx, src/columns.css) in headless
// Chrome: three columns wide, the sections as glyphs alone on a tablet, one
// column at a time when narrow with Back and the back button, light and dark.
//   npm test                       (CHROME_PATH to choose the browser)
//   SHOTS=<dir> npm test           (and keep screenshots there)
import * as esbuild from 'esbuild';
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const pw = join(homedir(), '.cache/ms-playwright');
const pwChrome = existsSync(pw) ? readdirSync(pw).filter((d) => /^chromium-\d+$/.test(d))
  .map((d) => join(pw, d, 'chrome-linux64/chrome')).find((p) => existsSync(p)) : null;
const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  pwChrome,
];
const executablePath = candidates.find((p) => p && existsSync(p));
if (!executablePath) { console.error('No Chrome found. Set CHROME_PATH.'); process.exit(1); }

const dir = resolve('test/.out');
mkdirSync(dir, { recursive: true });
await esbuild.build({
  entryPoints: ['test/columns-fixture.jsx'], bundle: true, outfile: join(dir, 'fixture.js'), format: 'iife',
  jsx: 'transform', jsxFactory: 'h', jsxFragment: 'Fragment', target: ['es2020'], logLevel: 'warning',
  loader: { '.js': 'jsx' },
});
writeFileSync(join(dir, 'index.html'), `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${pathToFileURL(resolve('src/columns.css')).href}">
<style>body{margin:0;font-family:system-ui,sans-serif;background:#f4f4f5}.dark body{background:#18181b;color:#fff}.dark #card{background:#27272a!important}</style>
</head><body><div id="app"></div><script src="fixture.js"></script></body></html>`);
const url = (qs) => `${pathToFileURL(join(dir, 'index.html')).href}?${qs}`;
const shots = process.env.SHOTS ? resolve(process.env.SHOTS) : '';
if (shots) mkdirSync(shots, { recursive: true });

let failed = 0;
const ok = (cond, what) => { console.log(`${cond ? 'ok  ' : 'FAIL'} ${what}`); if (!cond) failed += 1; };
const shown = (page, sel) => page.$eval(sel, (el) => getComputedStyle(el).display !== 'none' && el.offsetWidth > 0).catch(() => false);

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--no-sandbox', '--allow-file-access-from-files'] });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  // Wide, two columns (the app is the section).
  await page.setViewport({ width: 1400, height: 800 });
  await page.goto(url('side=0'));
  ok(await shown(page, '.oui-cols-list') && await shown(page, '.oui-cols-main'), 'wide: list and content side by side');
  ok(!(await page.$('.oui-cols-side')), 'wide, two columns: no sections column');
  ok(await page.$eval('.oui-cols-list .oui-col-title', (e) => getComputedStyle(e).display !== 'none'), 'wide, two columns: the list keeps its title');
  ok((await page.$$('.oui-dot')).length === 5, 'machine rows carry a state dot each');
  ok((await page.$$('.oui-ring')).length === 4, 'each running machine has two rings, also before its first CPU value');
  ok(await page.$$eval('.oui-ring.is-empty', (e) => e.length === 1 && e[0].getAttribute('title') === 'CPU: measuring …'), 'a CPU value not measured yet: an empty ring saying so');
  ok(await page.$eval('.oui-col-row.is-selected .oui-col-label', (e) => e.textContent) === 'All machines', '"All" selected first');
  await page.click('.oui-col-group:nth-of-type(2) .oui-col-row');
  ok(await page.$eval('#card', (e) => e.className.includes('oui-state-run')), 'a picked machine: its card has the state corner');
  ok(await page.$eval('.oui-action-row', (e) => getComputedStyle(e).flexWrap === 'nowrap'), 'actions in one row that never wraps');
  if (shots) await page.screenshot({ path: join(shots, 'wide-light.png') });

  // Three columns; a tablet: the sections as glyphs alone.
  // An app whose header names the list (ColumnsShell named): no title over it while wide.
  await page.goto(url('side=0&named=1'));
  ok(await page.$eval('.oui-cols-list', (e) => { const t = e.querySelector('.oui-col-title'); const nav = e.querySelector('[role="navigation"]'); return t.getClientRects().length === 0 && nav.getAttribute('aria-label') === 'Arc VMM'; }), 'named, wide: no title over the list, its aria-label stays');
  ok(await page.$eval('.oui-cols-list', (e) => { const f = e.querySelector('.oui-col-search').getBoundingClientRect(); const r = e.querySelector('.oui-col-row').getBoundingClientRect(); return !e.querySelector('.oui-col-head button') && Math.abs(f.width - r.width) < 2; }), 'named, wide: no action in the list, the filter as wide as the rows');
  await page.setViewport({ width: 390, height: 800 });
  await page.goto(url('side=0&named=1'));
  ok(await page.$eval('.oui-cols-list .oui-col-title', (e) => getComputedStyle(e).display !== 'none'), 'named, narrow: the list keeps its title');
  await page.setViewport({ width: 1400, height: 800 });
  await page.goto(url('side=1'));
  ok(await shown(page, '.oui-cols-side') && !(await page.$('.oui-cols-side.is-rail')), 'wide, three columns: sections with names');
  ok(await page.$eval('.oui-cols-list', (e) => { const t = e.querySelector('.oui-col-title'); const nav = e.querySelector('[role="navigation"]'); return (!t || t.getClientRects().length === 0) && (!nav || !!nav.getAttribute('aria-label')); }), 'wide, three columns: no title over the list (the section names it), its aria-label stays');
  await page.setViewport({ width: 960, height: 800 });
  await new Promise((r) => setTimeout(r, 150));
  ok(!!(await page.$('.oui-cols-side.is-rail')), 'tablet: the sections as glyphs alone');
  ok(await shown(page, '.oui-cols-list'), 'tablet: the list stays');
  ok(await page.$eval('.oui-cols-list', (e) => { const t = e.querySelector('.oui-col-title'); return !t || getComputedStyle(t).display !== 'none'; }), 'tablet: the list keeps its title beside the rail');
  if (shots) await page.screenshot({ path: join(shots, 'tablet-rail.png') });

  // Narrow: drill-down.
  await page.setViewport({ width: 390, height: 800 });
  await page.goto(url('side=0&dark=1'));
  ok(await page.$eval('.oui-cols', (e) => e.dataset.narrow) === '1', 'narrow: one column at a time');
  ok(await shown(page, '.oui-cols-list') && !(await shown(page, '.oui-cols-main')), 'narrow: the list first');
  if (shots) await page.screenshot({ path: join(shots, 'phone-list-dark.png') });
  await page.click('.oui-col-group:nth-of-type(2) .oui-col-row');
  ok(await shown(page, '.oui-cols-main') && !(await shown(page, '.oui-cols-list')), 'narrow: a row opens the content');
  ok(await page.$eval('.oui-back-btn', (e) => e.textContent.includes('Arc VMM')), 'narrow: the back button names the list');
  if (shots) await page.screenshot({ path: join(shots, 'phone-detail-dark.png') });
  await page.goBack();
  await new Promise((r) => setTimeout(r, 150));
  ok(await shown(page, '.oui-cols-list'), "narrow: the browser's Back goes up a level");
  await page.click('.oui-col-group:nth-of-type(2) .oui-col-row');
  await page.click('.oui-cols-main .oui-back-btn');
  await new Promise((r) => setTimeout(r, 150));
  ok(await shown(page, '.oui-cols-list'), 'narrow: the back button goes up a level');

  // Narrow with sections: three levels.
  await page.goto(url('side=1'));
  ok(await shown(page, '.oui-cols-side'), 'narrow, three columns: the sections first');
  await page.click('.oui-cols-side .oui-col-row');
  ok(await shown(page, '.oui-cols-list'), 'narrow: a section opens its list');

  // The menu's three looks (css/menu.css): the same rows, another mark.
  const RED = 'rgb(220, 38, 38)';
  const rects = () => page.$$eval('.oui-col-row', (l) => JSON.stringify(l.map((e) => { const r = e.getBoundingClientRect(); const x = e.querySelector('.oui-col-label').getBoundingClientRect(); return [r.x, r.y, r.width, r.height, x.x, x.y]; })));
  const css = (sel, prop, pseudo) => page.$eval(sel, (e, p, ps) => getComputedStyle(e, ps || null)[p], prop, pseudo);
  const SEL = '.oui-cols-list .oui-col-row.is-selected';
  const NOT = '.oui-cols-list .oui-col-row:not(.is-selected)';
  const CORNER = '.oui-cols-side .oui-state-edge';
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto(url('side=1&state=1'));
  ok(await css(NOT + ' .oui-glyph-tile', 'width') === '26px' && await css(SEL, 'boxShadow') === 'none', 'menu: an app that never sets it keeps its look and sizes');
  const statusWas = await page.$eval(CORNER, (e) => { const s = getComputedStyle(e, '::after'); return [s.borderTop, s.borderLeft, s.inset, s.maskImage].join('|'); });
  for (const [size, w, h] of [['wide', 1400, 40], ['rail', 960, 40], ['narrow', 390, 50]]) {
    await page.setViewport({ width: w, height: 900 });
    await page.goto(url(`side=1&state=1&menu=simple`));
    if (size === 'narrow') await page.click('.oui-cols-side .oui-col-row');
    await new Promise((r) => setTimeout(r, 300));
    const was = await rects();
    ok(await page.$$eval('.oui-cols-list .oui-col-row', (l, want) => l.filter((e) => !e.querySelector('.oui-col-sub')).every((e) => e.offsetHeight === want), h), `menu, ${size}: rows of ${h} px`);
    for (const m of ['one', 'corner', 'simple']) {
      await page.evaluate((x) => window.applyMenu(x), m);
      ok(await rects() === was, `menu, ${size}: ${m} moves no row and no name`);
    }
    if (shots) for (const m of ['one', 'corner', 'simple']) { await page.evaluate((x) => window.applyMenu(x), m); await page.screenshot({ path: join(shots, `menu-${m}-${size}.png`) }); }
  }
  for (const h of [900, 260]) {
    await page.setViewport({ width: 1400, height: h });
    await page.goto(url('side=1&menu=one'));
    ok(await page.evaluate(() => { const l = document.querySelector('.oui-cols-list'); const p = l.getBoundingClientRect(); const left = p.x + parseFloat(getComputedStyle(l, '::before').left); return [...l.querySelectorAll('.oui-col-row, .oui-col-search')].every((e) => { const r = e.getBoundingClientRect(); return Math.abs(r.x - left - 10) < 0.6 && Math.abs(p.right - r.right - 10) < 0.6; }) && Math.abs(l.querySelector('.oui-col-search').getBoundingClientRect().y - p.y - parseFloat(getComputedStyle(l, '::before').top) - 10) < 0.6; }), `menu: 10 px round the rows and the filter, left, right and top${h < 300 ? ', the list scrolling' : ''}`);
  }
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto(url('side=1&state=1&menu=one'));
  ok(await css(NOT + ':not(:has(.oui-col-sub)) .oui-glyph-tile', 'backgroundColor') === 'rgba(0, 0, 0, 0)', 'menu, One UI: no tile behind the glyph');
  ok((await css(SEL, 'boxShadow')).includes('4px 0px 0px 0px inset') && (await css(SEL, 'backgroundImage')) === 'none' && /^color\(srgb .* \/ 0\.11\)$/.test(await css(SEL, 'backgroundColor')), "menu, One UI: the bar on a faint step of the group's colour");
  ok(await css(SEL + ' .oui-col-label', 'color') === 'rgb(24, 24, 27)' && await css(SEL + ' .oui-glyph-tile', 'color') === RED, 'menu, One UI: the name stays dark, the glyph in the colour');
  await page.evaluate(() => window.applyMenu('corner'));
  ok(await css(SEL, 'borderTopColor', '::before') === RED && await css(SEL, 'borderTopWidth', '::before') === '2px', "menu, Corner: the line in the group's colour");
  ok(await css(SEL + ' .oui-col-label', 'color') === 'rgb(24, 24, 27)' && await css(SEL + ' .oui-glyph-tile', 'color') === RED, 'menu, Corner: the name stays dark, the glyph in the colour');
  await page.click(CORNER);
  for (const m of ['one', 'corner', 'simple']) {
    await page.evaluate((x) => window.applyMenu(x), m);
    ok(await page.$eval(CORNER, (e) => { const s = getComputedStyle(e, '::after'); return [s.borderTop, s.borderLeft, s.inset, s.maskImage].join('|'); }) === statusWas && await css(CORNER, 'content', '::before') === 'none', `menu, ${m}: a selected row's status corner as ever, alone`);
  }
  ok(errors.length === 0, `no page errors${errors.length ? `: ${errors.join('; ')}` : ''}`);
} finally {
  await browser.close();
}
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('all passed');
