// Checks the page builder's column blocks (demo/src/builder) in headless
// Chrome: each is added from the palette and drawn on the canvas, the two
// column templates are added as pages, the canvas lays a shell out for the
// phone, and the file the builder writes (Code ▸ The whole app, one file)
// works on its own at 1700, 900 and 393 px wide: three columns, the
// sections as glyphs alone, one column at a time with the back buttons and
// Back, the rows' views, the filter, rings, the status corner and the action
// row, with no errors.
//   npm run build && npm test     (CHROME_PATH to choose the browser)
//   SHOTS=<dir> npm test          (and keep screenshots there)
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const pw = join(homedir(), '.cache/ms-playwright');
const pwChrome = existsSync(pw) ? readdirSync(pw).filter((d) => /^chromium-\d+$/.test(d))
  .map((d) => join(pw, d, 'chrome-linux64/chrome')).find((p) => existsSync(p)) : null;
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  pwChrome,
].find((p) => p && existsSync(p));
if (!executablePath) { console.error('No Chrome found. Set CHROME_PATH.'); process.exit(1); }

const dir = resolve('test/.out');
mkdirSync(dir, { recursive: true });
const shots = process.env.SHOTS ? resolve(process.env.SHOTS) : '';
if (shots) mkdirSync(shots, { recursive: true });

let failed = 0;
const ok = (cond, what) => { console.log(`${cond ? 'ok  ' : 'FAIL'} ${what}`); if (!cond) failed += 1; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const NEW = { colshell: 'Column shell', colgroup: 'Grouped list', colpane: 'Column view', machines: 'Machine list', icontile: 'Icon tile', detail: 'Detail view', statuscard: 'Status card' };

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const errors = [];
const watch = (page, where) => {
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${where}: ${m.text()}`); });
};
try {
  // ---- the builder
  const page = await browser.newPage();
  watch(page, 'builder');
  await page.setViewport({ width: 1600, height: 1000 });
  const builderUrl = `${pathToFileURL(resolve('demo/index.html')).href}?page=builder&seed=7`;
  await page.goto(builderUrl);
  await page.evaluate(() => localStorage.clear());
  await page.goto(builderUrl);
  await page.waitForSelector('iframe');
  await wait(400);
  const frame = async () => (await page.$('iframe')).contentFrame();
  const clickButton = async (text, scope = 'body') => {
    const done = await page.evaluate((t, s) => {
      const b = [...document.querySelectorAll(`${s} button`)].find((x) => x.textContent.trim() === t);
      if (b) b.click();
      return !!b;
    }, text, scope);
    await wait(150);
    return done;
  };
  const palette = (label) => page.evaluate((l) => {
    const b = [...document.querySelectorAll('button[draggable]')].find((x) => x.textContent.trim() === l);
    if (b) b.click();
    return !!b;
  }, label);
  const pickOnCanvas = async (sel) => { await (await frame()).click(sel); await wait(150); };

  ok(await palette(NEW.colshell), 'palette: Column shell');
  await wait(200);
  ok(await palette(NEW.colgroup), 'palette: Grouped list (into the sections)');
  await wait(200);
  await pickOnCanvas('[data-type="colshell"] .oui-cols-main');
  ok(await palette(NEW.colpane), 'palette: Column view (into the list)');
  await wait(200);
  ok(await palette(NEW.machines), 'palette: Machine list (into the view)');
  await wait(200);
  await pickOnCanvas('[data-type="colshell"] .oui-cols-main');
  for (const t of ['icontile', 'detail', 'statuscard']) {
    ok(await palette(NEW[t]), `palette: ${NEW[t]}`);
    await wait(200);
  }
  const f = await frame();
  for (const [t, label] of Object.entries(NEW)) {
    ok(await f.$(`[data-type="${t}"]`) !== null, `canvas draws the ${label}`);
  }
  ok(await f.$eval('[data-type="colgroup"]', (e) => !!e.closest('.oui-cols-side')), 'the grouped list sits in the sections');
  ok(await f.$eval('[data-type="machines"]', (e) => !!e.closest('[data-type="colpane"]')), 'the machine list sits in the column view');
  ok((await f.$$('[data-type="machines"] .oui-mini-ring')).length === 4, 'canvas: rings for the two running machines');
  ok(await f.$eval('[data-type="colgroup"] .oui-col-row.is-selected', (e) => getComputedStyle(e).boxShadow === 'none' && getComputedStyle(e.querySelector('.oui-glyph-tile')).backgroundColor.startsWith('rgb(')), 'canvas: the marked row has no bar, its tile filled in its hue');

  // The two templates, as pages.
  for (const tpl of ['Settings in three columns', 'Machine list']) {
    ok(await clickButton('Page'), `new page (${tpl})`);
    const picked = await page.evaluate((t) => {
      const b = [...document.querySelectorAll('[role="dialog"] button')].find((x) => x.textContent.trim().startsWith(t));
      if (b) b.click();
      return !!b;
    }, tpl);
    ok(picked, `template: ${tpl}`);
    await wait(100);
    ok(await clickButton('Add the page', '[role="dialog"]'), `added: ${tpl}`);
    await wait(400);
  }
  const f2 = await frame();
  ok(await f2.$eval('.oui-cols', (e) => e.dataset.narrow === '0' && e.dataset.view === 'all'), 'canvas, desktop: all columns');
  ok((await f2.$$('[data-type="detail"]')).length === 4, 'canvas: the machine template has four detail views');
  await clickButton('Phone');
  await wait(400);
  const f3 = await frame();
  ok(await f3.$eval('.oui-cols', (e) => e.dataset.narrow === '1' && e.dataset.view === 'list'), 'canvas, phone: the list alone');
  await f3.click('[data-type="machines"] .oui-col-group:nth-of-type(2) .oui-col-row');
  await wait(300);
  ok(await (await frame()).$eval('.oui-cols', (e) => e.dataset.view === 'main'), 'canvas, phone: a row opens the content');
  if (shots) await page.screenshot({ path: join(shots, 'builder-phone.png') });
  await clickButton('Desktop');
  await wait(200);

  // The file, from Code.
  ok(await clickButton('Code'), 'Code');
  await wait(300);
  const html = await page.$eval('[role="dialog"] pre', (e) => e.textContent);
  ok(html.startsWith('<!DOCTYPE html>') && html.includes('One UI columns'), 'the file has the columns stylesheet');
  ok(html.includes('<nav class="oui-nav oui-nav-tile" aria-label') && /<body class="oui-app oui-mark-tile">/.test(html), 'the page list and the rows have the filled tile (the default)');
  writeFileSync(join(dir, 'builder-export.html'), html);
  // Each selection mark, in the file and on its rows.
  const MARKS = { tile: ['oui-nav oui-nav-tile', 'filled'], raised: ['oui-nav oui-nav-raised', 'bar'], bar: ['oui-nav', 'bar'], corner: ['oui-nav oui-nav-corner', 'corner'] };
  for (const [m, [navCls, look]] of Object.entries(MARKS)) {
    await page.click('[role="dialog"] button[aria-label="Close"]'); await wait(150);
    await (await frame()).click('.oui-titlebar');
    await wait(200);
    await page.select('#insp-mark', m);
    await wait(300);
    const row = await (await frame()).$eval('.oui-col-row.is-selected:has(.oui-glyph-tile)', (e) => {
      const cs = getComputedStyle(e); const tile = e.querySelector('.oui-glyph-tile');
      return { shadow: cs.boxShadow, tile: tile ? getComputedStyle(tile).backgroundColor : '', corner: getComputedStyle(e, '::before').content !== 'none' };
    });
    const seen = look === 'filled' ? row.shadow === 'none' && row.tile.startsWith('rgb(') && !row.corner
      : look === 'bar' ? row.shadow.includes('inset') && !row.tile.startsWith('rgb(') : row.corner && !row.tile.startsWith('rgb(');
    ok(seen, `mark ${m}: the canvas row (${look})`);
    ok(await clickButton('Code'), `Code (mark ${m})`);
    await wait(300);
    const code = await page.$eval('[role="dialog"] pre', (e) => e.textContent);
    ok(code.includes(`<nav class="${navCls}" aria-label`) && code.includes(`oui-mark-${m}">`), `mark ${m}: in the file`);
    if (m === 'raised') writeFileSync(join(dir, 'builder-export-raised.html'), code);
  }
  await page.click('[role="dialog"] button[aria-label="Close"]'); await wait(150);
  await (await frame()).click('.oui-titlebar');
  await wait(200);
  await page.select('#insp-mark', 'tile');
  await wait(200);
  ok(await clickButton('Code'), 'Code, the filled tile again');
  await wait(300);
  // The same app without its page list: a shell is then the whole width.
  await page.click('[role="dialog"] button[aria-label="Close"]'); await wait(150);
  await (await frame()).click('.oui-titlebar');
  await wait(200);
  await page.select('#insp-nav', 'never');
  await wait(200);
  ok(await clickButton('Code'), 'Code, without the page list');
  await wait(300);
  const whole = await page.$eval('[role="dialog"] pre', (e) => e.textContent);
  ok(!/<nav class="oui-nav[^"]*" aria-label/.test(whole) && whole.includes('oui-mark-tile">'), 'no page list, the rows keep the mark');
  writeFileSync(join(dir, 'builder-export-whole.html'), whole);
  await page.close();

  // ---- the file, on its own
  const app = await browser.newPage();
  watch(app, 'file');
  const fileUrl = pathToFileURL(join(dir, 'builder-export.html')).href;
  const shown = (sel) => app.$eval(sel, (e) => getComputedStyle(e).display !== 'none' && e.offsetWidth > 0).catch(() => false);
  const slugOf = (marker) => app.evaluate((m) => [...document.querySelectorAll('section[data-page]')].find((s) => s.querySelector(m)).dataset.page, marker);
  const noOverflow = () => app.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  const view = (sel) => app.$eval(sel, (e) => e.closest('.oui-cols').dataset.view);
  const wholeUrl = pathToFileURL(join(dir, 'builder-export-whole.html')).href;
  const go = async (slug, width, url = fileUrl) => {
    await app.setViewport({ width, height: 900 });
    await app.goto(`${url}#${slug}`);
    await wait(300);
  };

  await app.setViewport({ width: 1700, height: 900 });
  await app.goto(fileUrl);
  const settings = await slugOf('[data-pane="firewall"]');
  const machines = await slugOf('[data-pane="win11"]');
  const S = `section[data-page="${settings}"]`;
  const M = `section[data-page="${machines}"]`;

  // 1700: three columns.
  await go(settings, 1700);
  ok(await shown(`${S} .oui-cols-side`) && await shown(`${S} .oui-cols-list`) && await shown(`${S} .oui-cols-main`), '1700: sections, list and content side by side');
  ok(!(await app.$(`${S} .oui-cols-side.is-rail`)), '1700: sections with names');
  ok(!(await shown(`${S} .oui-back-btn`)), '1700: no back buttons');
  ok(await shown(`${S} [data-pane="general"]`) && !(await shown(`${S} [data-pane="network"]`)), '1700: the marked section’s view');
  ok(await shown(`${S} [data-pane="about"]`), '1700: the marked row’s content');
  ok(await app.$eval(`${S} .oui-cols-side .oui-col-row.is-selected`, (e) => getComputedStyle(e).boxShadow === 'none' && getComputedStyle(e.querySelector('.oui-glyph-tile')).backgroundColor.startsWith('rgb(')), '1700: the selection mark’s filled tile, no bar');
  await app.click(`${S} .oui-cols-side [data-opens="network"]`);
  ok(await shown(`${S} [data-pane="network"]`) && !(await shown(`${S} [data-pane="general"]`)), '1700: a section opens its view');
  ok(await app.$eval(`${S} .oui-cols-side [data-opens="network"]`, (e) => e.classList.contains('is-selected')), '1700: the mark moves');
  await app.click(`${S} [data-opens="firewall"]`);
  ok(await shown(`${S} [data-pane="firewall"]`) && !(await shown(`${S} [data-pane="about"]`)), '1700: a row opens its content');
  ok(await noOverflow(), '1700: nothing wider than the window');
  if (shots) await app.screenshot({ path: join(shots, 'file-1700.png') });
  await go(machines, 1700);
  ok((await app.$$(`${M} .oui-mini-ring`)).length === 4, '1700: the running machines have their rings');
  ok((await app.$$(`${M} .oui-col-row .oui-dot`)).length === 4, '1700: every machine has its dot');
  ok(await shown(`${M} .oui-col-search`), '1700: a filter above four machines');
  await app.type(`${M} [data-col-filter]`, 'win');
  ok(await app.$$eval(`${M} [role="navigation"] > .oui-col-group:nth-of-type(2) .oui-col-row`, (rs) => rs.filter((r) => r.offsetParent).length) === 1, '1700: the filter leaves one machine');
  await app.$eval(`${M} [data-col-filter]`, (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await app.click(`${M} [data-opens="db-01"]`);
  ok(await shown(`${M} [data-pane="db-01"]`), '1700: a machine opens its detail');
  ok(await app.$eval(`${M} [data-pane="db-01"] .oui-card`, (e) => e.dataset.ouiState === 'run' && getComputedStyle(e).backgroundImage === 'none' && getComputedStyle(e.querySelector('h3'), '::after').backgroundColor === 'rgb(34, 197, 94)'), '1700: its card has a green dot after the title and no tint');
  ok(await app.$eval(`${M} [data-pane="db-01"] .oui-action-row`, (e) => getComputedStyle(e).flexWrap === 'nowrap'), '1700: the actions in a row that never wraps');
  ok(await app.$eval(`${M} [data-pane="db-01"] .oui-detail-top + .oui-card`, () => true).catch(() => false), '1700: the tabs come first');
  if (shots) await app.screenshot({ path: join(shots, 'file-1700-machines.png') });

  // 900 beside the page list: the shell is narrower than 768 by itself.
  await go(settings, 900);
  ok(await app.$eval(`${S} .oui-cols`, (e) => e.dataset.narrow === '1'), '900 beside the page list: the shell goes one column at a time by its own width');
  ok(await noOverflow(), '900 beside the page list: nothing wider than the window');

  // 900, the shell the whole width: the sections as glyphs alone.
  await go(settings, 900, wholeUrl);
  ok(!!(await app.$(`${S} .oui-cols-side.is-rail`)), '900: the sections as glyphs alone');
  ok(await shown(`${S} .oui-cols-list`) && await shown(`${S} .oui-cols-main`), '900: list and content stay');
  ok(!(await shown(`${S} .oui-cols-side .oui-col-label`)), '900: no names on the glyphs');
  ok(await noOverflow(), '900: nothing wider than the window');
  if (shots) await app.screenshot({ path: join(shots, 'file-900.png') });

  // 393: one column at a time.
  await go(settings, 393);
  ok(await app.$eval(`${S} .oui-cols`, (e) => e.dataset.narrow === '1'), '393: one column at a time');
  ok(await shown(`${S} .oui-cols-side`) && !(await shown(`${S} .oui-cols-list`)), '393: the sections first');
  await app.click(`${S} .oui-cols-side [data-opens="network"]`);
  ok(await view(`${S} .oui-cols-side`) === 'list' && await shown(`${S} [data-pane="network"]`), '393: a section opens its list');
  ok(await app.$eval(`${S} .oui-cols-list .oui-back-btn`, (e) => e.textContent.trim() === 'Settings'), '393: the back button names the sections');
  await app.click(`${S} [data-opens="adapters"]`);
  ok(await view(`${S} .oui-cols-side`) === 'main' && await shown(`${S} [data-pane="adapters"]`), '393: a row opens its content');
  ok(await app.$eval(`${S} .oui-cols-main .oui-back-btn`, (e) => e.textContent.trim() === 'Network'), '393: the back button names the section');
  if (shots) await app.screenshot({ path: join(shots, 'file-393-content.png') });
  await app.goBack();
  await wait(200);
  ok(await view(`${S} .oui-cols-side`) === 'list', "393: the browser's Back goes up a level");
  await app.click(`${S} .oui-cols-list .oui-back-btn`);
  await wait(200);
  ok(await view(`${S} .oui-cols-side`) === 'side', '393: the back button goes up a level');
  ok(await noOverflow(), '393: nothing wider than the window');
  await go(machines, 393);
  ok(await view(`${M} .oui-cols-list`) === 'list', '393, two columns: the list first');
  await app.click(`${M} [data-opens="win11"]`);
  ok(await view(`${M} .oui-cols-list`) === 'main' && await shown(`${M} [data-pane="win11"]`), '393: a machine opens its detail');
  ok(await app.$eval(`${M} [data-pane="win11"] .oui-action-row`, (e) => e.scrollWidth >= e.clientWidth && getComputedStyle(e).flexWrap === 'nowrap'), '393: the actions stay one row');
  ok(await noOverflow(), '393: nothing wider than the window');
  if (shots) await app.screenshot({ path: join(shots, 'file-393-machine.png') });

  ok(errors.length === 0, `no errors${errors.length ? `: ${errors.join('; ')}` : ''}`);
} finally {
  await browser.close();
}
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('all passed');
