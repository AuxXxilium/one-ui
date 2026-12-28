// Checks the page builder's cards, pictures, data and dialogs
// (demo/src/builder/parts.jsx) through the whole chain, in headless Chrome:
// each element from the palette onto the canvas and into the file, a page's
// markup imported again, what the file does on its own (tabs, dialogs, steps,
// copying, covered values, menus, values from a server), the page templates
// at three widths, the five languages, and a design of the builder before
// these elements, which must open and be written exactly as it was.
//   npm run build && npm test     (CHROME_PATH to choose the browser)
//   SHOTS=<dir> npm test          (and keep screenshots there)
import puppeteer from 'puppeteer-core';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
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
const errors = [];
const watch = (page, where) => {
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${where}: ${m.text()}`); });
};

// The elements, by what the palette calls them.
const PARTS = {
  statecard: 'State', sectioncard: 'Section', tabcard: 'Tabbed card', sidetabs: 'Side tabs', fold: 'Fold', things: 'Things', wired: 'Wired tiles', volume: 'Volume',
  empty: 'Empty page', dialog: 'Dialog', stepdialog: 'Step dialog', review: 'Overview list',
  drives: 'Drives', raidrow: 'Drive layout', board: 'Mainboard', waymap: 'Way map', path: 'Path', apps: 'App tiles', machine: 'Machine', graphics: 'Graphics card',
  fans: 'Fans', thermos: 'Thermometers', drawing: 'Drawing',
  figures: 'Figures', facts: 'Facts', facttile: 'Fact tile', usage: 'Usage', shares: 'Shares', capacity: 'Capacity bar', cores: 'Core bars', spark: 'Trend line',
  levels: 'Speed marks', timeline: 'Timeline', canlist: 'Can and cannot', files: 'File list', copyfield: 'Copy field', secret: 'Covered value',
  choicecards: 'Choice cards', switchtile: 'Switch tile', menu: '“…” menu', bell: 'Bell',
};

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const server = createServer((req, res) => {
  const say = (body, code = 200) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  if (req.url === '/') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(readFileSync(join(dir, 'live.html'))); return; }
  if (req.url === '/api/status') { say({ state: 'error', title: 'A drive has failed', finding: 'Disk 2 does not answer', so: 'Put in a new one.', cpu: 96 }); return; }
  if (req.url === '/api/host') { say({ net: { ipv4: '192.0.2.77' }, up: 1234 }); return; }
  if (req.url === '/api/volume') { say({ used: 91, free: '1.4 TB free' }); return; }
  if (req.url === '/api/users') {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => { server.got = [...(server.got || []), JSON.parse(body)]; say(server.got.length === 1 ? { message: 'That name is taken.' } : {}, server.got.length === 1 ? 409 : 200); });
    return;
  }
  res.writeHead(204); res.end();
});
await new Promise((r) => { server.listen(0, '127.0.0.1', r); });

try {
  const page = await browser.newPage();
  watch(page, 'builder');
  await page.setViewport({ width: 1920, height: 1080 });
  const url = `${pathToFileURL(resolve('demo/index.html')).href}?page=builder&seed=7`;
  // The builder, opened with a project.
  const open = async (project) => {
    await page.bringToFront();
    await page.goto(url);
    await page.evaluate((p) => { localStorage.clear(); if (p) localStorage.setItem('oneui_builder', p); }, project ? JSON.stringify(project) : '');
    await page.goto(url);
    await page.waitForSelector('iframe');
    await wait(500);
  };
  const frame = async () => (await page.$('iframe')).contentFrame();
  const press = async (text, scope = 'body', starts = false) => {
    const done = await page.evaluate((t, s, st) => {
      const b = [...document.querySelectorAll(`${s} button`)].find((x) => (st ? x.textContent.trim().startsWith(t) : x.textContent.trim() === t));
      if (b) b.click();
      return !!b;
    }, text, scope, starts);
    await wait(120);
    return done;
  };
  const shut = async () => { await page.click('[role="dialog"] button[aria-label="Close"]'); await wait(120); };
  // What Code shows: the whole file, or the page's markup alone.
  const code = async (only) => {
    await press('Code');
    if (only) await press('Only “', '[role="dialog"]', true);
    const t = await page.$eval('[role="dialog"] pre', (e) => e.textContent);
    await shut();
    return t;
  };
  const take = async (text) => {
    await press('Import');
    await page.$eval('#import-text', (e, t) => { e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }, text);
    await wait(80);
    await press('Import', '[role="dialog"]');
    await wait(400);
    return page.evaluate(() => (document.querySelector('[role="dialog"]') || document.body).innerText);
  };
  const bodyOf = (text) => { const i = text.indexOf('<body', text.lastIndexOf('</head>')); return text.slice(i, text.indexOf('<script', i)).trim(); };

  // ---- a design made before these elements
  await open(null);
  const oldText = readFileSync('test/fixtures/old-design.json', 'utf8');
  const oldBody = readFileSync('test/fixtures/old-design.body.html', 'utf8').replace(/\r\n/g, '\n').trim();
  await take(oldText);
  let html = await code();
  ok(bodyOf(html) === oldBody, 'an old design, imported: its pages are written exactly as before');
  ok(!html.includes('watchParts') && !html.includes('.oui-part') && !html.includes('data-oui-props'), 'an old design carries nothing of the new elements');
  await open(JSON.parse(oldText));
  ok(bodyOf(await code()) === oldBody, 'an old design kept in the browser: the same');

  // ---- every element from the palette, onto the canvas
  const blank = { v: 2, name: 'Elements', accent: 'blue', top: 'look', mark: 'tile', pages: [{ title: 'Elements', icon: 'apps', blocks: [] }] };
  await open(blank);
  for (const [type, label] of Object.entries(PARTS)) {
    await page.evaluate((l) => [...document.querySelectorAll('button[draggable]')].find((x) => x.textContent.trim() === l).click(), label);
    await wait(60);
    const on = await (await frame()).$eval(`[data-slot="@root"] > [data-type="${type}"]`, (e) => ({ picked: e.classList.contains('is-picked'), h: e.getBoundingClientRect().height, inPage: e.parentElement.dataset.slot === '@root' })).catch(() => null);
    ok(on && on.picked && on.h > 10 && on.inPage, `${label}: on the canvas, picked`);
    // Nothing picked, so the next one goes to the end of the page.
    await page.keyboard.press('Escape');
    await wait(40);
  }
  let f = await frame();
  ok(await f.$eval('[data-type="waymap"] svg', (e) => e.querySelectorAll('path').length > 2), 'canvas: the way map has its lines');
  ok(await f.$eval('[data-board-lines]', (e) => e.querySelectorAll('g').length > 4), 'canvas: the mainboard has its lines');
  // Tabs and steps on the canvas.
  await f.$eval('[data-type="stepdialog"]', (e) => e.scrollIntoView());
  await (await f.$$('[data-type="stepdialog"] [data-tab-for]'))[2].click();
  await wait(200);
  f = await frame();
  ok(await f.$eval('[data-type="stepdialog"]', (e) => !e.querySelector('[data-step-back]').hidden && !e.querySelector('[type="submit"]').hidden && e.querySelector('[data-step-next]').hidden
    && [...e.querySelectorAll('[data-type="step"]')].map((s) => s.hidden).join() === 'true,true,false'), 'canvas: a step pressed is shown, with the buttons it has');
  await (await f.$$('[data-type="tabcard"] [data-tab-for]'))[1].click();
  await wait(200);
  ok(await (await frame()).$eval('[data-type="tabcard"]', (e) => [...e.querySelectorAll('[data-type="tab"]')].map((s) => s.hidden).join() === 'true,false'), 'canvas: a tab of a tabbed card shows its own');
  // Its settings.
  await (await frame()).$eval('[data-type="statecard"] h2', (e) => { e.scrollIntoView(); e.click(); });
  await wait(200);
  const typed = await page.evaluate(() => {
    const i = [...document.querySelectorAll('input')].find((x) => x.value === 'Everything is running');
    if (!i) return false;
    i.value = 'All is well'; i.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  });
  await wait(200);
  ok(typed && await (await frame()).$eval('[data-type="statecard"] h2', (e) => e.textContent === 'All is well'), 'inspector: a setting changed shows on the canvas');
  if (shots) await page.screenshot({ path: join(shots, 'elements-canvas.png') });

  // ---- the page's markup, out and in again
  await page.keyboard.press('Escape');
  html = await code();
  writeFileSync(join(dir, 'parts-export.html'), html);
  // Ids are made anew by an import; what is left must be the same.
  const plain = (m) => { const ids = new Map(); return m.replace(/\bb[0-9a-z]{7}\b/g, (x) => { if (!ids.has(x)) ids.set(x, `#${ids.size}`); return ids.get(x); }).replace(/data-page="[^"]*"/, ''); };
  const markup = await code(true);
  await open({ ...blank, pages: [{ title: 'Other', icon: 'file', blocks: [] }] });
  const said = await take(markup);
  ok(!/kept as boxes/.test(said), 'a page’s markup imported: every element known');
  const back = await code(true);
  const [a, b] = [plain(markup), plain(back)];
  ok(a === b, 'a page’s markup imported and written again: the same');
  if (a !== b) { const i = [...a].findIndex((c, n) => c !== b[n]); console.log(`     at ${i}: …${a.slice(i - 80, i + 120)}…\n     and:  …${b.slice(i - 80, i + 120)}…`); }

  // ---- the file on its own
  const file = await browser.newPage();
  watch(file, 'the file');
  await file.setViewport({ width: 1920, height: 1080 });
  await file.goto(pathToFileURL(join(dir, 'parts-export.html')).href);
  await wait(400);
  ok(await file.$$eval('[data-oui-part]', (l) => new Set(l.map((e) => e.dataset.ouiPart)).size) >= Object.keys(PARTS).length, 'the file has every element');
  ok(await file.$eval('[data-way-links] > svg', (e) => e.querySelectorAll('path').length > 2), 'file: the way map has its lines');
  ok(await file.$$eval('dialog', (l) => l.length === 2 && l.every((d) => !d.open)), 'file: the dialogs are closed');
  const click = async (sel, i = 0) => { await file.evaluate((s, n) => { const e = document.querySelectorAll(s)[n]; e.scrollIntoView({ block: 'center' }); }, sel, i); await (await file.$$(sel))[i].click(); await wait(120); };
  await click('[data-oui-part="tabcard"] [role="tab"]', 1);
  ok(await file.$eval('[data-oui-part="tabcard"]', (e) => [...e.querySelectorAll('[role="tabpanel"]')].map((x) => x.hidden).join() === 'true,false'), 'file: tabs of a tabbed card');
  await file.keyboard.press('ArrowLeft');
  ok(await file.$eval('[data-oui-part="tabcard"] [role="tab"]', (e) => e.getAttribute('aria-selected') === 'true' && e === document.activeElement), 'file: and with the arrow keys');
  await click('[data-secret] button');
  ok(await file.$eval('[data-secret]', (e) => e.textContent.includes('EXAMPLE-0001')), 'file: a covered value is shown on asking');
  await click('[data-secret] button');
  ok(await file.$eval('[data-secret]', (e) => !e.textContent.includes('EXAMPLE-0001')), 'file: and covered again');
  await click('[data-oui-part="copyfield"] button[data-copy]');
  ok(await file.$eval('[data-oui-part="copyfield"]', (e) => /Copied|Ctrl/.test(e.textContent)), 'file: copying says so');
  await click('.oui-bell > summary');
  ok(await file.$eval('.oui-bell', (e) => e.open && !e.querySelector('[data-new]')), 'file: the bell opened has nothing new any more');
  await click('.oui-more > summary');
  ok(await file.$$eval('.oui-bell, .oui-more', (l) => l.map((x) => x.open).sort().join() === 'false,true'), 'file: one menu open at a time');
  await click('.oui-more [role="menuitem"]');
  ok(await file.$eval('.oui-more', (e) => !e.open) && await file.$eval('.oui-toasts', (e) => e.textContent.includes('Renamed.')), 'file: an entry does its work and closes the menu');

  // ---- the templates: at three widths, light and dark, their dialogs
  await open(null);
  const names = ['Overview', 'Storage', 'Network', 'Settings', 'List'];
  for (const n of names) {
    await press('Page');
    ok(await page.evaluate((t) => { const x = [...document.querySelectorAll('[role="dialog"] button[aria-pressed]')].find((e) => e.querySelector('.font-medium').textContent.trim() === t); if (x) x.click(); return !!x; }, n), `template: ${n}`);
    await press('Add the page', '[role="dialog"]');
    await wait(150);
  }
  if (shots) await page.screenshot({ path: join(shots, 'templates-canvas.png') });
  await open(null);
  writeFileSync(join(dir, 'templates-export.html'), await code());
  const t = await browser.newPage();
  watch(t, 'the templates');
  for (const [w, h] of [[1920, 1080], [1280, 800], [390, 844]]) {
    await t.setViewport({ width: w, height: h });
    await t.goto('about:blank');
    await t.goto(pathToFileURL(join(dir, 'templates-export.html')).href);
    for (const dark of [true, false]) {
      await t.evaluate((d) => document.documentElement.classList.toggle('dark', d), dark);
      for (const slug of await t.$$eval('[data-page]', (l) => l.map((e) => e.dataset.page))) {
        await t.evaluate((s) => { location.hash = s; }, slug);
        await wait(150);
        const wide = await t.evaluate(() => [...document.querySelectorAll('[data-page]:not([hidden]) *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && e.checkVisibility() && !e.closest('.oui-table-wrap')).length);
        ok(!wide, `${slug} at ${w}, ${dark ? 'dark' : 'light'}: nothing runs out of the page`);
        if (shots) await t.screenshot({ path: join(shots, `${slug}-${w}-${dark ? 'dark' : 'light'}.png`) });
      }
    }
    // The new volume, step by step.
    await t.evaluate(() => { location.hash = 'storage'; document.documentElement.classList.add('dark'); });
    await wait(150);
    await t.click('[data-page="storage"] [data-open-dialog="new-volume"]');
    await wait(150);
    const at = () => t.$eval('dialog[open]', (d) => [...d.querySelectorAll('[role="tab"]')].findIndex((x) => x.getAttribute('aria-selected') === 'true'));
    await t.click('dialog[open] [data-step-next]');
    ok(await at() === 0, `steps at ${w}: the first asks for a name before it goes on`);
    await t.type('dialog[open] input[name="volume"]', 'archive');
    await t.keyboard.press('Enter');
    await wait(100);
    ok(await at() === 1, `steps at ${w}: Enter goes on, it does not send`);
    if (shots) await t.screenshot({ path: join(shots, `step-dialog-${w}.png`) });
    await t.click('dialog[open] [data-step-next]');
    await wait(100);
    ok(await t.$eval('dialog[open]', (d) => d.innerText.includes('archive') && d.innerText.includes('One')), `steps at ${w}: the last shows what was entered`);
    if (shots) await t.screenshot({ path: join(shots, `step-review-${w}.png`) });
    await t.click('dialog[open] [data-step-to="1"]');
    await wait(100);
    ok(await at() === 0, `steps at ${w}: a pencil goes back to its step`);
    await t.click('dialog[open] [data-step-next]');
    await t.click('dialog[open] [data-step-next]');
    await t.click('dialog[open] button[type="submit"]');
    await wait(200);
    ok(await t.$('dialog[open]') === null && await t.$eval('.oui-toasts', (e) => e.textContent.includes('being created')), `steps at ${w}: sent, it closes and says so`);
    await t.click('[data-page="storage"] [data-open-dialog="edit-volume"]');
    await wait(150);
    if (shots) await t.screenshot({ path: join(shots, `dialog-${w}.png`) });
    ok(await t.$eval('dialog[open]', (d) => { const r = d.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && [...d.querySelectorAll('button[type="submit"]')].length === 1; }), `dialog at ${w}: on the screen, one button at the bottom`);
    await t.click('dialog[open] [data-dialog-close]');
    ok(await t.$('dialog[open]') === null, `dialog at ${w}: the X closes it`);
  }

  // ---- values from a server
  await open({
    ...blank,
    pages: [{
      title: 'Live', icon: 'main', blocks: [
        { type: 'statecard', props: { source: '/api/status', rings: 'CPU | 12 | | cpu' } },
        { type: 'facts', props: { source: '/api/host', items: 'IPv4 | … | | net.ipv4\nUptime | … | | up' } },
        { type: 'volume', props: { source: '/api/volume' } },
        { type: 'button', props: { label: 'New', action: 'dialog', dialog: 'new' } },
        { type: 'dialog', props: { name: 'new', url: '/api/users', title: 'New' }, slots: { body: [{ type: 'input', props: { label: 'Name', name: 'name' } }] } },
      ],
    }],
  });
  writeFileSync(join(dir, 'live.html'), await code());
  const l = await browser.newPage();
  l.on('pageerror', (e) => errors.push(`live: ${e.message}`));
  await l.setViewport({ width: 1280, height: 900 });
  await l.goto(`http://127.0.0.1:${server.address().port}/`);
  await wait(600);
  ok(await l.$eval('[data-oui-part="statecard"]', (e) => e.dataset.ouiState === 'error' && e.innerText.includes('A drive has failed') && e.innerText.includes('Disk 2 does not answer') && e.innerText.includes('96%')
    && [...e.querySelectorAll('[data-look]')].filter((x) => !x.hidden).map((x) => x.dataset.look).join() === 'error'), 'server: the state, its words, its glyph and its ring');
  ok(await l.$eval('[data-oui-part="facts"]', (e) => e.innerText.includes('192.0.2.77')), 'server: facts by their fields');
  ok(await l.$eval('[data-oui-part="volume"]', (e) => e.innerText.includes('91%') && e.innerText.includes('1.4 TB free') && !!e.querySelector('.text-amber-500')), 'server: how full a volume is');
  await l.click('[data-open-dialog]');
  await l.type('dialog[open] input[name="name"]', 'sam');
  await l.click('dialog[open] button[type="submit"]');
  await wait(300);
  ok(await l.$eval('dialog[open]', (d) => d.innerText.includes('That name is taken.')).catch(() => false), 'server: a dialog it refuses stays open and says why');
  await l.click('dialog[open] button[type="submit"]');
  await wait(300);
  ok(await l.$('dialog[open]') === null && server.got.length === 2 && server.got[1].name === 'sam', 'server: one it takes is closed');

  // ---- the frame's words in the five languages
  const WORDS = { en: ['Close', 'Next', 'Show', 'Copy'], de: ['Schließen', 'Weiter', 'Anzeigen', 'Kopieren'], fr: ['Fermer', 'Suivant', 'Afficher', 'Copier'], es: ['Cerrar', 'Siguiente', 'Mostrar', 'Copiar'], ru: ['Закрыть', 'Далее', 'Показать', 'Копировать'] };
  for (const [lang, [close, next, show, copy]] of Object.entries(WORDS)) {
    await open({ ...blank, lang, pages: [{ title: 'Words', icon: 'main', blocks: [{ type: 'stepdialog', slots: { body: [{ type: 'step' }, { type: 'step' }] } }, { type: 'secret' }, { type: 'copyfield' }] }] });
    const doc = await code();
    ok([`aria-label="${close}"`, `${next}<`, `title="${show}"`, copy].every((x) => doc.includes(x)), `the frame’s words: ${lang}`);
  }
  ok(errors.length === 0, `no errors${errors.length ? `: ${errors.slice(0, 5).join('; ')}` : ''}`);
} finally {
  await browser.close();
  server.close();
}
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
