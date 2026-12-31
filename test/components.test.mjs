// Checks the controls (buttons that are their glyph alone, dialogs over
// dialogs, menus, switches, toasts) and the desktop with a list inside its
// windows, in headless Chrome.
//   npm test                       (CHROME_PATH to choose the browser)
import { cornerIn, cornerOf } from '../src/corners.js';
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
  entryPoints: ['test/components-fixture.jsx'], bundle: true, outfile: join(dir, 'components.js'), format: 'iife',
  jsx: 'transform', jsxFactory: 'h', jsxFragment: 'Fragment', target: ['es2020'], logLevel: 'warning',
  loader: { '.js': 'jsx' },
});
writeFileSync(join(dir, 'components.html'), `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(resolve('demo/demo.css')).href}">
<link rel="stylesheet" href="${pathToFileURL(resolve('src/columns.css')).href}">
</head><body><div id="app"></div><script src="components.js"></script></body></html>`);
const url = (qs) => `${pathToFileURL(join(dir, 'components.html')).href}?${qs}`;

let failed = 0;
const ok = (cond, what) => { console.log(`${cond ? 'ok  ' : 'FAIL'} ${what}`); if (!cond) failed += 1; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({ executablePath, headless: 'new', args: ['--no-sandbox', '--allow-file-access-from-files'] });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.setViewport({ width: 1300, height: 800 });
  await page.goto(url('view=controls'));
  const text = (sel) => page.$eval(sel, (e) => e.textContent.trim());

  // PageTabs as a bar: 44 px rows on a ground that wraps, arrow keys between them.
  const bar = await page.$eval('#bar', (e) => {
    const g = e.querySelector('.oui-page-bar').getBoundingClientRect();
    const rows = [...e.querySelectorAll('[role=tab]')].map((r) => r.getBoundingClientRect());
    return { left: rows[0].left - g.left, h: rows[0].height, lines: new Set(rows.map((r) => r.top)).size, sum: g.height, over: rows.some((r) => r.right > g.right + 0.5), wide: g.width };
  });
  ok(bar.left === 0 && bar.h === 44 && bar.lines === 2 && bar.sum === 88 && !bar.over && bar.wide === 260, `PageTabs bar: ${JSON.stringify(bar)}`);
  await page.focus('#bar [role=tab]');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  ok(await page.$eval('#bar [aria-selected=true]', (e) => e.textContent) === 'Two', 'PageTabs bar: the right arrow goes to the next tab');
  const count = (sel) => page.$$eval(sel, (e) => e.length);

  // Buttons
  ok(await text('#b-refresh') === '' && await page.$eval('#b-refresh', (e) => e.title === 'Neu laden' && e.getAttribute('aria-label') === 'Neu laden'), 'IconOnly rule: a plain action in the app\'s language shows its glyph, named');
  ok(await text('#b-check') !== '' && await text('#b-save') !== '', 'IconOnly rule: other names and other glyphs keep their words');
  ok(await text('#b-keep') === 'Neu laden', 'keepLabel keeps the words');
  ok(await text('#b-plain') === 'Refresh', 'without the rule every button keeps its words');
  ok(await page.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); return r('#b-square').height === r('#b-plain').height && r('#b-square').width === 32 && r('#b-refresh').width === 32 && r('#b-refresh').height === r('#b-plain').height; }), 'a glyph alone has one shape, as tall as a button with words');

  // Switches
  await page.click('#lab');
  ok(await text('#on') === 'true', 'a switch in a label is toggled by the label');
  await page.click('input[aria-label="switch"]');
  ok(await text('#on') === 'false', 'ToggleSwitch hands over the new value');
  ok(await page.$eval('#steps .oui-slider-input', (e) => e.getBoundingClientRect().height) === 54, 'StepSlider follows --oui-field-h');
  ok(await page.$eval('#card', (e) => !e.querySelector('p') && e.querySelector('.oui-card-head').textContent.includes('3 up')), 'a Chips subtitle is taken as the card\'s pills');

  // Menus
  await page.click('#clip button');
  ok(await page.$eval('[role="menu"]', (e) => getComputedStyle(e).position === 'fixed' && e.getAttribute('aria-label') === 'Mehr' && document.activeElement === e), 'the "..." menu is fixed to the window; opened with the pointer no entry is marked');
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown');
  ok(await page.evaluate(() => document.activeElement.textContent) === 'Two', 'arrow keys move in it');
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowRight'); await wait(50);
  ok(await page.evaluate(() => document.activeElement.textContent) === 'Deep', 'Right opens the second menu');
  await page.keyboard.press('Enter'); await wait(50);
  ok(await page.evaluate(() => window.LOG.join()) === 'deep' && await count('[role="menu"]') === 0, 'Enter picks and closes');
  await page.focus('#clip button'); await page.keyboard.press('Enter'); await wait(50);
  ok(await page.evaluate(() => document.activeElement.textContent) === 'One', 'opened from the keyboard the first entry is marked');
  await page.keyboard.press('Escape'); await wait(50);
  ok(await page.evaluate(() => document.activeElement.title) === 'Mehr', 'Escape gives the focus back');
  await page.click('#row', { button: 'right' });
  ok(await page.$eval('[role="menu"]', (e) => e.getAttribute('aria-label')) === 'Aktionen', 'useContextMenu opens the same items, its label the app\'s');
  await page.keyboard.press('Escape');
  const vp = page.viewportSize ? page.viewportSize() : page.viewport();
  const setVp = (v) => (page.setViewportSize ? page.setViewportSize(v) : page.setViewport(v));
  const rowY = await page.$eval('#row', (e) => e.getBoundingClientRect().bottom);
  await setVp({ width: vp.width, height: Math.ceil(rowY) + 12 });
  await page.click('#row', { button: 'right' });
  ok(await page.$eval('[role="menu"]', (e) => { const r = e.getBoundingClientRect(); return r.top >= 8 && r.bottom <= window.innerHeight; }), 'near the lower edge the menu stays whole in the window');
  await page.keyboard.press('Escape'); await setVp(vp);

  // Dialogs
  await page.click('#open'); await wait(50);
  ok(await page.$$eval('[data-modal] button', (e) => e.map((b) => b.textContent.trim() || b.getAttribute('aria-label')).join()) === 'Zu,Neu laden,Abbrechen,Los', 'a dialog\'s words are the app\'s');
  await page.click('#in'); await wait(50);
  await page.keyboard.press('Escape'); await wait(50);
  ok(await count('[data-modal]') === 1 && await page.evaluate(() => document.body.style.overflow) === 'hidden', 'Escape closes the dialog on top only; the page stays held');
  const los = () => page.evaluate(() => [...document.querySelectorAll('[data-modal] button')].find((b) => b.textContent.includes('Los')).click());
  await los(); await los();
  ok(await page.evaluate(() => window.LOG.filter((x) => x === 'confirm').length) === 1, 'confirm cannot be pressed twice while it is under way');
  await page.keyboard.press('Escape');
  ok(await count('[data-modal]') === 1, 'nor does Escape close it then');
  await page.evaluate(() => window.settle()); await wait(50);
  await page.keyboard.press('Escape'); await wait(50);
  ok(await count('[data-modal]') === 0 && await page.evaluate(() => document.body.style.overflow) !== 'hidden', 'closed, the page scrolls again');
  await page.click('#form'); await wait(50);
  ok(await page.$$eval('[data-modal] button', (e) => { const [x, s] = e.map((b) => b.getBoundingClientRect()); return e.length === 2 && e[0].getAttribute('aria-label') === 'Zu' && e[1].textContent.trim() === 'Sichern' && s.top >= x.bottom; }), 'a form: the x at the top, its save button alone at the bottom');
  await page.click('[data-modal] button:not([aria-label])'); await wait(50);
  ok(await count('[data-modal]') === 0 && await page.evaluate(() => window.LOG.includes('saved')), 'a form saves and closes');
  await page.click('#pick button'); await wait(50);
  await page.click('#pick [role=menuitemcheckbox]'); await wait(50);
  ok(await count('#pick [role=menu]') === 1 && (await text('#pick button')).trim() === '1 of 2' && await page.$eval('#pick [role=menuitemcheckbox]', (e) => e.getAttribute('aria-checked')) === 'false', 'a list to tick stays open, its button counts');
  await page.keyboard.press('Escape'); await wait(50);

  // A folded group
  ok(await count('#folded') === 0 && (await text('#fold')).includes('1 update') && await count('#forced') === 1, 'Fold: closed at first with its badges in sight, open when it has to be');
  await page.click('#fold button'); await wait(30);
  ok(await count('#folded') === 1 && await page.evaluate(() => { try { return localStorage.getItem('t-fold'); } catch (e) { return '1'; } }) === '1', 'Fold: opens, and stays so in this browser');

  // Toasts
  await page.click('#toast'); await wait(300);
  ok(await page.$eval('[role="status"]', (e) => e.matches(':popover-open') && e.getBoundingClientRect().top < 20 && e.querySelectorAll('button').length === 2), 'toasts at the top, in the top layer');

  // Pages in files of their own
  await page.goto(url('view=pages'));
  ok(await count('#waiting') === 1 && await count('#here') === 0, 'lazyPage: waiting shows while the file is on the way');
  await wait(150);
  ok(await text('#here') === 'page 1' && await count('#waiting') === 0, 'lazyPage: then the page, with its props');
  await page.click('#other');
  ok(await text('#here') === 'page 2' && await page.evaluate(() => window.LOG.filter((x) => x === 'load').length) === 1, 'lazyPage: a later visit draws at once, without loading again');
  ok(await page.evaluate(() => window.LOG.includes('failed gone')), 'lazyPage: a file that is gone is reported');

  // The board
  await page.goto(url('view=board')); await wait(150);
  const side = (id, n) => page.$$eval(`${id} > div > div:nth-child(${n}) .oui-board-item`, (e) => e.map((x) => x.firstElementChild.textContent).join());
  ok(await side('#few', 1) === 'Chip,Stick,Stick,eth0' && await side('#few', 3) === 'DDR5', 'BoardView: devices by their side, a nameless one by which it is');
  ok(await page.$$eval('#few > div > div:nth-child(1) > div:first-child .oui-board-item span span', (e) => e.length) === 1, 'BoardView: empty pills are left out');
  ok(await side('#many', 1) === 'Chip,Stick,Stick,Stick,+3,eth0' && await side('#many', 3) === 'DDR5,Stick,Stick,Stick', 'BoardView: long lists end in a number, NVMe goes right when the left is full');
  ok(await count('#narrow .oui-board-item') === 0 && await count('#narrow svg') === 1, 'BoardView: the drawing alone where it is narrow');
  ok(await page.evaluate(() => { const box = document.querySelector('#tall > div'); const pic = box.children[1].getBoundingClientRect(); const all = [...box.querySelectorAll('.oui-board-item')].map((e) => e.getBoundingClientRect()); const rows = [...box.children].filter((e) => e.tagName === 'DIV' && e !== box.children[1]).map((e) => [...e.children].reduce((n, g) => n + g.getBoundingClientRect().height + 12, 8)); const h = Math.max(...all.map((r) => r.bottom)) - Math.min(...all.map((r) => r.top)); return h <= Math.max(pic.height, ...rows) + 1 && h < 400; }), 'BoardView: in a tall box the names stay by the board');
  // The way to the internet and the drives: unknown is never green, a line can differ from its point.
  const way = (id) => page.$$eval(`${id} li`, (e) => e.map((x) => (x.dataset.point ? `${x.dataset.point}:${x.dataset.state}` : `-${x.querySelector('span span, span').className.match(/bg-(green|red|amber|gray)/)?.[1] || x.querySelector('span span')?.className.match(/bg-(green|red|amber|gray)/)?.[1]}`)).join(' '));
  ok(await way('#path') === 'net:unknown -gray router:ok -red me:error', `PathLine large: ${await way('#path')}`);
  ok(await count('#path li button') === 1 && await page.$eval('#path [data-line=error]', (e) => e.innerText.trim()) === '2.5 Gb/s', 'PathLine large: a point can be a button, the note is under its line');
  const listed = await page.$$eval('#phone .oui-board-list li', (e) => e.map((x) => x.innerText.replace(/\s+/g, ' ').trim()));
  ok(listed.length === 5 && listed[0] === 'Chip 40 °C' && await count('#phone .oui-board-item') === 0, `BoardView list: the devices stand under the drawing where it is narrow (${listed.join(' | ')})`);
  ok(await count('#few .oui-board-list') === 0, 'BoardView: no list where the names stand beside it');
  ok(await page.$eval('#state section', (e) => e.className.includes('oui-state-warn') && e.querySelector('h2').textContent === 'Runs' && e.innerText.includes('Not usable')), 'StateCard: the tint carries the finding, the title stays calm');
  ok(await page.$eval('#statering section', (e) => !e.className.includes('oui-state')), 'StateCard: no tint where all is well');
  ok(await page.$eval('#state [data-ring=disk]', (e) => e.tagName) === 'BUTTON' && await page.$eval('#state [data-ring=cpu]', (e) => e.tagName) === 'DIV', 'StateCard: a ring with a press is a button');
  ok(await page.$$eval('#statering [data-ring] .relative', (l) => l.map((e) => e.textContent.trim()).join()) === '72%,—,0%', 'StateCard: a ring without a value shows its share, a dash without a reading');
  ok(await page.$eval('#section section', (e) => e.getAttribute('aria-label') === 'Network' && e.innerText.includes('Connected')), 'SectionCard: named by its title, the state beside it');
  ok(await page.$eval('#section section', (e) => { e.dataset.ouiState = 'warn'; const c = getComputedStyle(e).backgroundImage; e.dataset.ouiState = 'ok'; const n = getComputedStyle(e).backgroundImage; delete e.dataset.ouiState; return /^linear-gradient/.test(c) && /0\.09/.test(c) && n === 'none'; }), 'data-oui-state: a tint for warn, nothing for ok');
  ok(await page.$$eval('#dots [data-dot]', (l) => l.map((e) => `${e.dataset.dot} ${e.getAttribute('aria-label')} ${e.offsetWidth}`).join()) === 'run Running 8,stop Off 8,busy Starting 8,warn Warning 8,error Error 8,warn Warning 8,run Running 8', 'StateDot: 8 px and a name; a card in warning has it beside its title');
  ok(await page.$eval('#dots section', (e) => e.dataset.ouiState === 'warn') && await page.$$eval('#dots section', (l) => l[1].dataset.ouiState === undefined), 'SectionCard: the tint for a warning, none for a thing that runs');
  ok(await page.$eval('#facts', (e) => e.querySelectorAll('dt').length === 2 && e.innerText.includes('half')), 'Facts: an empty value is left out with its label');
  ok(await page.$eval('#spark', (e) => e.querySelectorAll('g').length === 1), 'Spark: a line needs two readings');
  ok(await page.$$eval('#fans svg', (l) => l.map((e) => e.dataset.turning).join()) === 'yes,no,no', 'FanPicture: turns only with revolutions');
  ok(await page.$$eval('#thermo svg', (l) => l.map((e) => `${e.dataset.state} ${e.querySelectorAll('circle').length}`).join()) === 'ok 1,error 1,unknown 0', 'ThermoPicture: no filling without a reading');
  ok(await page.$$eval('#map path[data-link]', (l) => l.length) === 5, 'WayMap: a line per link whose two points are there');
  ok(await page.$$eval('#map, #mapphone', (l) => l.every((e) => e.scrollWidth <= e.clientWidth)) && await page.$$eval('#mapphone [data-point]', (l) => { const r = l.map((e) => e.getBoundingClientRect()); return r.every((a, i) => r.every((b, j) => i === j || a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1)); }), 'WayMap: fits a phone, no point over another');
  ok(await page.$$eval('#map, #mapphone', (l) => l.every((e) => { const r = (id) => e.querySelector(`[data-point="${id}"] [data-glyph]`).getBoundingClientRect(); const s = e.querySelector('svg:has(path[data-link])').getBoundingClientRect(); return ['home>lan', 'lan>a', 'nat>c'].every((k) => { const n = e.querySelector(`path[data-link="${k}"]`).getAttribute('d').match(/-?[\d.]+/g).map(Number); const [f, t] = k.split('>'); return Math.abs(s.left + n[6] - r(t).left) < 1 && Math.abs(s.top + n[7] - r(t).top - r(t).height / 2) < 1 && s.left + n[0] >= r(f).right - 1; }); })), 'WayMap: the lines touch the pictures');
  { const S = () => page.$eval('#secrets', (e) => e.innerText); ok(!/02:00|ABC123/.test(await S()), 'Secret: covered by itself'); await page.click('#secrets dl button'); await page.click('#secrets [data-secret] > div button'); ok(/02:00[^]*ABC123/.test(await S()), 'Secret: shown by its switch'); }
  ok(await page.$eval('#chipsrow', (e) => !!e.querySelector('h3 + div [data-chips=row]') && e.querySelector('[data-chips]').getBoundingClientRect().top < e.querySelector('h3').getBoundingClientRect().bottom) && await page.$eval('#chipstext', (e) => /10 Cores · 16 Threads/.test(e.querySelector('[data-chips=text]').textContent)), 'SectionCard: chips in the title row, as text where it is too narrow');
  { const m = await page.evaluate(() => ['waymid', 'waymid2', 'waymid3'].map((id) => { const e = document.getElementById(id); const c = e.getBoundingClientRect(); const g = (p) => e.querySelector(`[data-point="${p}"] [data-glyph]`).getBoundingClientRect(); const words = Math.max(...[...e.querySelectorAll('[data-point=gpu] [data-words], [data-point=net] [data-words]')].map((x) => x.getBoundingClientRect().right)); const app = g('app'); return { off: app.left + app.width / 2 - c.left - c.width / 2, left: g('chat').left - c.left, right: c.right - words, line: Math.abs(g('chat').left - g('api').left) + Math.abs(g('gpu').left - g('net').left), over: e.scrollWidth - e.clientWidth }; }));
    ok(m.every((x) => x.line < 0.1 && x.over <= 0), `WayMap: the pictures of a column on one line, nothing sideways: ${JSON.stringify(m)}`);
    ok(m.slice(0, 2).every((x) => Math.abs(x.off) < 1) && Math.abs(m[0].left - m[0].right) < 2, 'WayMap: the middle column in the middle of the card, both sides equally far'); }
  { const n = await page.$$eval('#waylong [data-name]', (l) => l.map((e) => ({ whole: [...e.querySelectorAll('[data-part]')].every((s) => s.getClientRects().length === 1 && s.getBoundingClientRect().height < 24), cut: [...e.querySelectorAll('[data-part]')].some((s) => s.scrollWidth > s.clientWidth), title: e.title, name: e.dataset.name, text: e.textContent })));
    ok(n.every((x) => x.whole && x.text === x.name), 'WayMap: no name broken inside a word');
    ok(n.every((x) => x.title === (x.cut ? x.name : '')) && n.find((x) => x.name.startsWith('Donau')).cut && !n.find((x) => x.name === 'Home Assistant').cut, `WayMap: a word too long ends in "...", the whole name its tooltip: ${JSON.stringify(n.map((x) => [x.name, x.cut]))}`); }
  await page.click('#map [data-point=a] button'); ok(await page.evaluate(() => window.LOG.includes('way')), 'WayMap: a point can be a button');
  ok(await page.$eval('#shares', (e) => { const b = e.querySelector('[role=img]').getBoundingClientRect().width; const w = [...e.querySelectorAll('[data-share]')].map((x) => x.getBoundingClientRect().width / b); return w.length === 2 && Math.abs(w[0] - 8 / 48) < 0.01 && e.querySelectorAll('li').length === 4; }), 'Shares: each part its share of the whole, all in the legend');
  ok(await page.$eval('#usage', (e) => { const r = (x) => x.getBoundingClientRect(); const b = e.querySelector('[role=img]'); const p = [...e.querySelectorAll('[data-part]')]; const rows = [b, ...e.querySelectorAll('dl')].map(r); const gaps = [rows[1].top - rows[0].bottom, rows[2].top - rows[1].bottom]; return p.length === 2 && Math.abs(r(p[1]).width / r(b).width - 26 / 64) < 0.01 && Math.abs(gaps[0] - gaps[1]) < 2 && gaps[0] > 24; }), 'UsageFigures: the parts of the bar, all spread evenly over the height');
  ok(await page.$$eval('#machines [data-machine]', (l) => l.map((e) => e.dataset.machine).join()) === 'run,off,pause,error,busy,run', 'MachinePicture: a picture for each state');
  await page.click('#look [role=switch]'); ok(await page.evaluate(() => window.LOG.includes('mail false')), 'SwitchTile: the switch says what it is to be');
  ok(await page.$$eval('#look [data-can]', (l) => l.map((e) => e.dataset.can).join()) === 'yes,no,unknown', 'CanList: not known is not no');
  if (process.env.SHOT) for (const id of ['map', 'mapphone', 'waymid', 'waymid2', 'waymid3', 'waylong', 'shares', 'machines', 'look']) await (await page.$(`#${id}`)).screenshot({ path: `${process.env.SHOT}/${id}.png` });
  ok(await page.$$eval('#named [data-core]', (l) => l.map((e) => [e.previousElementSibling.textContent, e.nextElementSibling.textContent].join(' ')).join()) === '0 40%,1 40%,2 40%,3 40%', 'CoreBars: a name over each bar, its figure under it');
  ok(await page.$eval('#largefigs dl', (e) => { const [a, b] = [...e.children].map((x) => x.querySelector('dd')); const [x, y] = [...e.querySelectorAll('dt')].map((d) => d.getBoundingClientRect().top); return parseFloat(getComputedStyle(a).fontSize) > parseFloat(getComputedStyle(b).fontSize) && Math.abs(x - y) < 1; }), 'Figures: large ones first, the words of all on one line');
  ok(await page.$eval('#manyfacts dl', (e) => new Set([...e.children].map((x) => Math.round(x.getBoundingClientRect().left))).size === 3), 'Facts: least puts as many columns as fit');
  ok(['ok', 'run', 'unknown', '', 'warning', 'error', 'busy', 'stop'].map((x) => cornerIn(x) || '-').join() === '-,-,-,-,warn,error,-,-', 'cornerIn: only what is wrong');
  ok([['ok', 'run'], ['ok', 'stop'], ['stop', 'stop'], ['ok', 'warn', 'error'], ['ok', 'busy'], ['ok', 'unknown'], ['warning', 'unknown'], ['ok', ''], ['', ''], []].map((x) => cornerOf(x) || '-').join() === '-,-,-,error,-,-,warn,-,-,-', 'cornerOf: the worst of what is wrong');
  ok(await page.$eval('#subwrap dl', (e) => { const [a, b] = [...e.children]; const top = (x) => x.getBoundingClientRect().top; const line = e.querySelector('.oui-figure-pill'); const seen = line.querySelector('span').getBoundingClientRect().top < line.getBoundingClientRect().bottom; return !seen && /cores 22 W/.test(a.title) && a.querySelector('dt').getBoundingClientRect().height === b.querySelector('dt').getBoundingClientRect().height && b.querySelector('span').getBoundingClientRect().top < b.querySelector('.oui-figure-pill').getBoundingClientRect().bottom && top(a) < top(b); }), 'Figures: a pill without room beside its word is in the tooltip, one with room is shown');
  ok(await page.$eval('#cores', (e) => e.scrollWidth <= e.clientWidth && e.querySelectorAll('[data-core]').length === 41 && /off/.test(e.querySelector('[data-core="40"]').title)), 'CoreBars: every thread, in rows that fit');
  // What each case comes to: beside each other or not, rows, and that the bars
  // fill their share to its right edge, all equally tall and none a sliver.
  const cores = await page.$$eval('[data-cores]', (l) => Object.fromEntries(l.map((e) => {
    const all = [...e.querySelectorAll('[data-core]')].map((b) => b.getBoundingClientRect());
    const kinds = [...e.querySelectorAll('[data-kind]')].map((k) => [k.getBoundingClientRect(), [...k.querySelectorAll('[data-core]')].map((b) => b.getBoundingClientRect())]);
    const filled = kinds.every(([k, bars]) => Math.abs(Math.max(...bars.map((b) => b.right)) - k.right) < 1);
    const even = new Set(kinds.map(([k]) => Math.round(k.width))).size === 1 && new Set(all.map((b) => Math.round(b.height))).size === 1;
    const inside = Math.max(...all.map((b) => b.right)) <= e.getBoundingClientRect().right + 0.5;
    return [e.dataset.cores, [e.querySelector('.oui-cores').dataset.beside, ...kinds.map(([, bars]) => new Set(bars.map((b) => Math.round(b.top))).size), filled && even && inside && Math.min(...all.map((b) => b.width)) >= 11.9 ? 'fills' : 'GAPS'].join(' ')];
  })));
  const want = { '804-12-4': 'true 1 1', '326-12-4': 'false 1 1', '804-16-16': 'true 1 1', '326-16-16': 'false 1 1', '804-4': 'false 1', '326-4': 'false 1', '804-64': 'false 2', '326-64': 'false 4', '804-128': 'false 4', '326-128': 'false 8', '804-12-8-2': 'true 1 1 1', '326-12-8-2': 'false 1 1 1' };
  ok(Object.keys(want).every((k) => cores[k] === `${want[k]} fills`), `CoreBars: kinds beside each other where they fit, no empty space: ${JSON.stringify(cores)}`);
  const figs = await page.$$eval('[data-figures]', (l) => l.map((e) => `${e.dataset.figures} ${e.querySelector('.oui-cores').dataset.beside} ${[...e.querySelectorAll('.oui-core-figure')].every((x) => x.scrollWidth <= x.clientWidth)}`).join());
  ok(figs === '804-12-4 true true,326-12-4 false true,804-16-16 true true,326-64 false true,804-128 false true', `CoreBars: a figure under each bar, none cut off: ${figs}`);
  ok(await page.$eval('#figures', (e) => e.querySelectorAll('dt').length === 2 && Math.abs(e.querySelector('dl').lastElementChild.getBoundingClientRect().right - e.getBoundingClientRect().right) < 1), 'Figures: share the width, one without a value is left out');
  ok(await page.$eval('#statephone section', (e) => e.scrollWidth <= e.clientWidth && [...e.querySelectorAll('[data-ring]')].every((r) => r.getBoundingClientRect().right <= e.getBoundingClientRect().right)), 'StateCard: four rings fit on a phone');
  ok(await count('#time li') === 2 && await count('#time li button') === 1 && await page.$eval('#time', (e) => e.innerText.includes('Nothing new')), 'Timeline: an empty entry is skipped, an empty list says so');
  ok(await count('#apps button') === 1 && await page.$$eval('#apps [data-state] .absolute', (e) => e.length) === 2, 'AppTile: a mark only where the state is known');
  ok(await way('#pathsmall') === 'a:ok -amber b:warning', 'PathLine: the small one as before');
  ok(await page.$$eval('#drives > span', (e) => e.map((x) => x.querySelectorAll(':scope > span').length).join()) === '0,0,1,0', 'DrivePicture: a mark only where something is wrong or under way');
  // Tiles in full rows: how many in each, and whether every row ends at the edge.
  const rows = (id) => page.$eval(`${id} > div`, (e) => { const by = {}; [...e.children].forEach((c) => { const r = c.getBoundingClientRect(); (by[Math.round(r.top)] = by[Math.round(r.top)] || []).push(r.right); }); const end = e.getBoundingClientRect().right; return Object.values(by).map((r) => r.length + (Math.abs(end - Math.max(...r)) < 1.5 ? '' : '!')).join(); });
  ok(await rows('#rows5') === '3,2' && await rows('#rows9') === '3,3,3' && await rows('#rows3') === '1,1,1' && await rows('#rows7') === '1,2,2,2' && await rows('#rows1') === '1', 'TileRows: every row is full, none with one tile under a longer one');
  // The bell counts what is new and concerns the person; a look clears it, also for the next visit.
  ok(await text('#bell [data-new]') === '2', 'NoticeBell: a new error and an update count; routine and what is long past do not');
  await page.click('#bell button'); await wait(80);
  ok(await count('#bell li') === 4 && await count('#bell [data-new]') === 0 && await page.evaluate(() => window.LOG.includes('bell') && JSON.parse(localStorage.getItem('t-bell')).ids.join() === 'up'), 'NoticeBell: open, all are listed and seen');
  await page.click('#bell li button'); await wait(50);
  ok(await count('#bell [role=dialog]') === 0 && await page.evaluate(() => window.LOG.includes('went')), 'NoticeBell: an entry leads to its page and closes the list');
  // In a list the line starts where the head's lower edge is straight, not at its round corner.
  ok(await page.$eval('#wired2w300', (e) => { const h = e.querySelector('[data-head]'); const l = [...e.querySelectorAll('span[aria-hidden].absolute')].map((x) => x.getBoundingClientRect()).find((x) => x.width < 3); return l.left >= h.getBoundingClientRect().left + parseFloat(getComputedStyle(h).borderBottomLeftRadius); }), 'WiredTiles: the line meets the head beside its round corner');
  // Every tile is reached by a line that starts at the head, and no line leaves the box.
  const wired = await page.$$eval('[id^=wired]', (l) => l.map((e) => {
    const box = e.getBoundingClientRect(); const R = (x) => x.getBoundingClientRect(); const near = (a, b) => a.left <= b.right + 1 && b.left <= a.right + 1 && a.top <= b.bottom + 1 && b.top <= a.bottom + 1;
    const lines = [...e.querySelectorAll('span[aria-hidden].absolute')].map(R); const on = new Set(); let grew = true; const head = R(e.querySelector('[data-head]'));
    while (grew) { grew = false; lines.forEach((x, i) => { if (!on.has(i) && (near(x, head) || [...on].some((j) => near(x, lines[j])))) { on.add(i); grew = true; } }); }
    const joined = [...e.querySelectorAll('[data-wired] > div')].every((c) => [...on].some((i) => near(lines[i], R(c))));
    const tiles = [...e.querySelectorAll('[data-wired]')].map(R); const ends = lines.every((x) => x.height >= 3 || x.right <= Math.max(...tiles.map((c) => c.left)) + 2);
    return `${e.id.slice(5)}:${[...e.querySelectorAll('[data-column]')].map((x) => x.dataset.column).join('+')} ${on.size === lines.length && joined && ends && lines.every((x) => x.left >= box.left - 1 && x.right <= box.right + 1)}`;
  }).join());
  ok(wired === '5w700:3+2 true,2w700:1+1 true,2w300:2 true,1w700:1+0 true,0w700: true', `WiredTiles: a line from the head to every tile, none past the last: ${wired}`);
  ok(await count('#many svg path[opacity]') === 5, 'BoardView: a line for each place in use');
  await page.click('#few button.oui-board-item'); ok(await page.evaluate(() => window.LOG.includes('port')), 'BoardView: a device can be pressed');
  ok(await page.evaluate(() => JSON.stringify(window.SHORT)) === '{"cpu":"Core i5-14400","gpu":"RTX 4070","nic":["Intel X550T","Realtek USB LAN","Realtek drv","Mellanox ConnectX-4 Lx","VMware VMXNET3","VirtIO Network"]}', 'short names');

  // Devices by name
  const names = () => page.$$eval('#names p', (e) => e.map((x) => x.innerText.replace(/\s+/g, ' ').trim()).join());
  ok(await names() === 'Fast SSD,Fast SSD,Big HDD,Big HDD,vda', 'DeviceName: the product alone, also with two of a kind, the system\'s name where there is no other');
  await page.focus('#names p:first-child .oui-device');
  ok(await names() === 'Fast SSD nvme0,Fast SSD,Big HDD,Big HDD,vda' && await page.$eval('#names .oui-device', (e) => e.title) === 'Fast SSD · nvme0n1', 'DeviceName: focused, it shows the system\'s name');

  // A fact's pill
  const fact = await page.$$eval('#fact > div > *', (all) => all.map((e) => {
    const box = (x) => x && x.getBoundingClientRect(), pill = e.querySelector('.oui-pill'), cap = e.querySelector('.oui-fact-cap'), name = [...e.querySelectorAll('span')].find((x) => x.classList.contains('font-semibold'));
    const p = box(pill), n = box(name), c = box(cap), t = box(e);
    return { tag: e.tagName, text: e.innerText.replace(/\s+/g, ' ').trim(), top: Math.round(n.top - t.top), right: p && Math.abs(t.right - 12 - p.right) < 1.5, inLine: p && c && p.top < c.bottom && p.bottom > c.top, own: p && c && p.top >= c.bottom - 1, above: p && p.bottom <= n.top + 2,
      under: p && p.top >= n.bottom, short: cap && cap.scrollWidth > cap.clientWidth, cut: pill && [pill, ...pill.querySelectorAll('span')].some((x) => x.scrollWidth > x.clientWidth + 1) };
  }));
  ok(fact[0].tag === 'BUTTON' && fact[0].text === 'Processor 10 cores 16 threads Core i5' && fact[0].inLine && fact[0].right && fact[0].above && !fact[0].short, 'FactTile: the pill stands at the right of the caption');
  ok(fact[1].text === 'Samsung SSD 990 PRO NVMe 1.8 TB' && fact[1].under && !fact[1].cut, 'FactTile: without a caption it stands behind the name, under it in a narrow tile');
  ok(fact[2].text === 'Board Plain', 'FactTile: without pills as before');
  ok(fact[3].short && fact[3].inLine && fact[3].right && !fact[3].cut, 'FactTile: a long caption is shortened, not the pill');
  ok(fact[4].own && fact[4].right && !fact[4].cut && !fact[4].short, 'FactTile: no room for both, the pill has a line of its own, at the right');
  ok(fact[5].top === fact[0].top, 'FactTile: no details, the name at the same height');
  ok(await page.$eval('#fact .oui-pill', (e) => !e.querySelector('[title]')), 'FactTile: the tile\'s tooltip shows over its pill');

  // Steps, choice cards, the capacity bar
  await page.goto(url('view=steps')); await wait(100);
  const now = () => page.$eval('[aria-current=step]', (e) => e.textContent.replace(/^\d/, ''));
  const key = async (k) => { await page.keyboard.press(k); await wait(40); };
  ok(await page.evaluate(() => document.activeElement.id) === 'name', 'StepDialog: opens on its first field');
  await key('Enter');
  ok(await now() === 'Name & Dateisystem' && await text('[data-modal] [role=alert]') === 'Ein Name fehlt.', 'StepDialog: Enter does not pass an incomplete step, it says what is missing');
  await page.type('#name', 'daten');
  await page.focus('[data-choice=ext4] input'); await key('ArrowRight');
  ok(await page.$eval('[data-choice=xfs] input', (e) => e.type === 'radio' && e.checked && document.activeElement === e), 'ChoiceCard: real radio buttons, the arrow keys choose');
  ok(await page.$eval('[data-choice=xfs]', (e) => e.textContent.includes('teuer')) && !(await page.$eval('[data-choice=ext4]', (e) => e.textContent.includes('teuer'))), 'ChoiceCard: for and against only on the chosen one');
  ok(await page.$$eval('[data-choice]', (e) => new Set(e.map((x) => x.getBoundingClientRect().top)).size) === 1, 'ChoiceGroup: four cards side by side where there is room');
  ok(await page.$eval('[data-choice=ext4]', (e) => { const m = [...e.querySelectorAll('[data-level]')]; return m[0].textContent === '+' && m[1].textContent === '−−' && m[1].getAttribute('aria-label') === 'Schreiben: langsam' && m[1].title === 'Schreiben: langsam' && m[0].offsetWidth === m[1].offsetWidth && e.querySelector('input').getAttribute('aria-labelledby') !== null; }), 'Levels: signs of one width, the word for everyone else');
  await key('Enter');
  ok(await now() === 'Laufwerke & Schutz' && await page.evaluate(() => document.activeElement.getAttribute('role')) === 'group', 'StepDialog: Enter on a card goes on, the step takes the focus');
  ok(await page.$eval('[data-choice=r6]', (e) => { const i = e.querySelector('input'); return i.disabled && document.getElementById(i.getAttribute('aria-describedby')).textContent === 'Mindestens 4 Laufwerke'; }), 'ChoiceCard: what cannot be chosen stays, with the reason');
  ok(await page.$$eval('[data-part]', (e) => e.map((x) => `${x.dataset.part} ${Math.round(parseFloat(x.style.width))}`).join()) === 'use 67,safe 33', 'CapacityBar: parts by their share, none for nothing');
  ok(await page.$eval('[data-choice=lin] svg', (e) => e.dataset.how === 'chain' && e.querySelectorAll('g').length === 3 && /\+ 7/.test(e.textContent)), 'DriveRow: many drives are shortened, the rest counted');
  const share = (id) => page.$$eval(`[data-choice=${id}] svg [data-block]`, (l) => [l.length, l.filter((b) => b.dataset.block === 'safe').length].join());
  ok(await share('r5') === '12,4' && await share('r6') === '16,8' && await share('r0') === '16,0', 'DriveRow: one block of protection in a row for RAID 5, two for RAID 6, none for RAID 0');
  await page.click('[data-choice=b]'); ok(await text('#many') === 'a,b', 'ChoiceGroup multiple: checkboxes');
  await page.click('[data-modal] nav button'); await wait(40);
  ok(await now() === 'Name & Dateisystem' && await page.$eval('#name', (e) => e.value) === 'daten', 'StepDialog: a step done can be pressed to go back');
  await page.evaluate(() => document.querySelectorAll('[data-modal] nav button')[0].click()); await wait(40);
  ok(await now() === 'Laufwerke & Schutz', 'StepDialog: and forward again as far as one has been');
  await key('Enter'); await page.focus('#area'); await key('Enter');
  ok(await now() === 'Optionen', 'StepDialog: Enter in a text area stays there');
  await page.evaluate(() => [...document.querySelectorAll('[data-modal] button')].find((b) => b.textContent.includes('Weiter')).click()); await wait(40);
  await key('Enter'); await key('Enter');
  ok(await now() === 'Prüfen' && !(await page.evaluate(() => (window.LOG || []).includes('finish'))), 'StepDialog: Enter never presses a button that erases');
  const fin = () => page.evaluate(() => [...document.querySelectorAll('[data-modal] button')].find((b) => b.textContent.includes('Löschen')).click());
  await fin(); await wait(30); await fin(); await key('Escape');
  ok(await page.evaluate(() => window.LOG.filter((x) => x === 'finish').length === 1 && !window.LOG.includes('close')), 'StepDialog: finished once, not closed while it works');
  await page.evaluate(() => window.settle()); await wait(40);
  await page.click('[data-modal] dl button'); await wait(40);
  ok(await now() === 'Name & Dateisystem', 'ReviewList: its button leads to the step');
  await key('Escape'); ok(await count('[data-modal]') === 0, 'StepDialog: Escape closes it');
  await page.goto(url('view=steps&safe=1')); await wait(100);
  await page.type('#name', 'x'); for (let i = 0; i < 4; i += 1) await key('Enter');
  ok(await page.evaluate(() => (window.LOG || []).join()) === 'finish', 'StepDialog: four times Enter creates what erases nothing');
  ok(await page.$$eval('#path [data-point]', (e) => e.map((x) => `${x.dataset.point}:${x.dataset.state}`).join()) === 'a:ok,b:error,c:unknown' && await page.$eval('#path', (e) => e.scrollWidth <= 320), 'PathLine: a state for each point');
  ok(await page.$$eval('#tiles button', (l) => l.length === 4 && new Set(l.map((b) => b.getBoundingClientRect().top)).size === 1 && !/bg-green/.test(l[2].innerHTML)), 'DriveTile: four in a row on a phone, no tick for a drive nobody has asked');
  ok(await page.$$eval('#draw svg', (e) => e.every((x) => x.getAttribute('aria-hidden') === 'true' && [...x.querySelectorAll('*')].every((n) => { const b = n.getBBox(); return b.x >= -0.5 && b.y >= -0.5 && b.x + b.width <= 84.5 && b.y + b.height <= 52.5; }))), 'Drawing: none runs over its edge');
  await page.goto(url('view=steps&back=1')); await wait(100);
  await page.evaluate(() => [...document.querySelectorAll('[data-modal] button')].find((b) => b.textContent.includes('Zurück')).click()); await wait(30);
  ok(await page.evaluate(() => (window.LOG || []).join()) === 'back' && await count('[data-modal]') === 1, 'StepDialog onBack: the first step goes back, not away');
  ok(await page.$$eval('[data-modal] nav li:not(:last-child) span span', (l) => l.every((x) => !/[a-z]/i.test(x.textContent) || x.offsetWidth <= 1)), 'StepDialog brief: numbers alone in the line, the names read out');
  await page.goto(url('view=steps&end=1')); await wait(100); await key('Enter');
  ok(await count('[aria-current=step]') === 0 && await page.$$eval('[data-modal] nav button', (l) => l.length) === 0 && !(await page.evaluate(() => (window.LOG || []).includes('finish'))), 'StepDialog finished: every step ticked, only its own buttons');
  await page.setViewport({ width: 375, height: 760 });
  await page.goto(url('view=steps')); await wait(100);
  ok(await page.evaluate(() => { const m = document.querySelector('[data-modal]'); const h = m.querySelector('h2').getBoundingClientRect(); const x = m.querySelector('[aria-label="Schließen"]').getBoundingClientRect(); const n = m.querySelector('nav'); const v = [...n.querySelectorAll('li')].filter((l) => l.offsetWidth).map((l) => l.textContent); return x.top < h.bottom && x.right <= 375 && v.join() === '1Name & Dateisystem,1 von 4' && n.getBoundingClientRect().top >= h.bottom && m.scrollWidth <= 375; }), 'StepDialog: on a phone the current step and "1 of 4", the close button beside the title');
  await page.setViewport({ width: 1300, height: 800 });

  // Cards that use the height of the one beside them
  await page.goto(url('view=fill')); await page.waitForSelector('#filllist [data-last]'); await wait(150);
  const fill = () => page.evaluate(() => {
    const seen = [...document.querySelectorAll('#filllist [data-item]')].filter((e) => e.offsetHeight);
    return [document.getElementById('fill').offsetHeight, document.getElementById('filllist').dataset.shown, seen.length, seen.findIndex((e) => e.dataset.last !== undefined) + 1,
      document.querySelector('#fillbox [data-extra]').dataset.extra, [...document.querySelectorAll('[data-way]')].filter((e) => getComputedStyle(e).visibility !== 'hidden').map((e) => e.dataset.way).join()].join(' ');
  });
  const filled = async (h, c) => { await page.evaluate((a, b) => window.FILL(a, b), h, c); await wait(120); return fill(); };
  const a = await fill();
  ok(a === '300 11/12 11 11 100 200', `FillList, FillBox, FillPick: as much as the height holds, no higher for it: ${a}`);
  const b = await filled(150, 12);
  ok(await page.$eval('#fillturn [data-extra]', (e) => e.dataset.extra) === '0', 'FillBox: what goes back and forth settles on the smaller one');
  ok(b === '150 5/12 5 5 100 80', `less height: fewer, a row begun is finished: ${b}`);
  const c = await filled(0, 12);
  ok(c === '88 3/12 3 3 36 80', `no height: what is needed: ${c}`);
  const d = await filled(300, 12);
  ok(d === a, `and back to the same: ${d}`);
  ok(await filled(300, 3) === '300 3/3 3 3 100 200' && await page.$eval('#filllist [data-item]', (e) => e.offsetHeight) === 54, 'all shown: the rows grow, up to a limit');

  // A file browser
  await page.goto(url('view=files')); await page.waitForSelector('[data-row]');
  const files = () => page.$$eval('[data-row]', (l) => l.map((r) => r.textContent.match(/^(z|a\.qcow2|b\.iso)/)[0]).join());
  ok(await files() === 'z,a.qcow2,b.iso', `FileView: folders first, then by name: ${await files()}`);
  const saidOf = () => page.evaluate(() => (window.LOG || []).join());
  await page.click('[data-row]:nth-child(1)'); ok(await saidOf() === 'open z', 'a click opens a folder');
  await page.click('[data-row]:nth-child(2)'); await page.keyboard.down('Control'); await page.click('[data-row]:nth-child(3)'); await page.keyboard.up('Control'); await wait(50);
  ok(await page.$eval('[role=toolbar]', (e) => e.textContent.startsWith('2 marked') && e.textContent.includes('Delete')), 'what nothing opens is marked, Ctrl adds one, the bar has their actions');
  await page.keyboard.press('Delete'); ok((await saidOf()).endsWith('delete a.qcow2+b.iso'), 'the Delete key is for all the marked ones');
  await page.click('[data-row]:nth-child(1)', { button: 'right' }); await wait(50);
  ok(await page.$eval('[role=menu]', (e) => e.textContent === 'zDelete'), 'a right-click on another row is for that one');
  await page.keyboard.press('Escape');
  await page.click('[aria-label="Tiles"]'); await wait(50); ok(await page.$eval('[data-row]:nth-child(3)', (e) => e.offsetHeight > 100 && e.textContent.includes('Used by Windows')), 'as tiles, with who uses it');
  await page.click('[aria-label="List"]');
  ok(await page.$eval('nav [aria-current]', (e) => e.textContent) === 'Discstwo', 'PlaceList: the closest place is marked');
  await page.click('[aria-label="Show the folders in Volume"]'); await wait(50);
  ok(await page.$$eval('nav button', (l) => l.some((b) => b.textContent === 'sub')), 'its folders open below it');
  await page.click('nav [aria-label="Another folder"]'); ok((await saidOf()).endsWith('add'), 'and the plus adds one');
  await page.goto(url('view=files&w=360px')); await page.waitForSelector('[data-row]');
  ok(await page.evaluate(() => !document.querySelector('nav').offsetHeight && [...document.querySelectorAll('[role=group] button')].filter((b) => b.offsetHeight).length >= 3 && document.querySelector('[data-row]:nth-child(3)').textContent.includes('Used by Windows') && document.querySelector('[data-row]').closest('.\\@container').scrollWidth <= 361), 'narrow: the places as a row, who uses a file under its name');

  // Desktop
  await page.goto(url('view=desktop')); await wait(100);
  const W = '[data-win="sys"]';
  const size = () => page.$eval(`${W} .oui-wcols`, (e) => `${e.dataset.size} ${e.dataset.list} ${e.dataset.view}`);
  ok(await size() === 'wide 1 all', 'a page\'s list stands inside its window');
  ok(await page.$eval('[data-win="plain"] .oui-wcols', (e) => e.dataset.list === '0' && getComputedStyle(e.querySelector('.oui-wcol')).display === 'none'), 'a page without a list has the window to itself');
  ok(await page.$eval(`${W} .oui-wcol .oui-col-group`, (e) => getComputedStyle(e).backgroundColor) === 'rgba(0, 0, 0, 0)', 'its rows are on the window\'s ground');
  await page.click(`${W} .oui-wcol .oui-col-row:nth-child(2)`); await wait(50);
  ok(await text(`${W} .shown`) === 'b' && await text(`${W} .is-selected`) === 'Second', 'a row picked there switches the page');
  // drag the right edge: narrower, one level at a time
  const box = await page.$eval(W, (e) => { const r = e.getBoundingClientRect(); return { x: r.right - 2, y: r.top + 200 }; });
  const drag = async (dx) => { await page.mouse.move(box.x, box.y); await page.mouse.down(); await page.mouse.move(box.x + dx, box.y, { steps: 6 }); await page.mouse.up(); await wait(100); box.x += dx; };
  await drag(-200); ok(await size() === 'rail 1 all', 'narrower: the glyphs alone');
  await drag(-220); ok(await size() === 'drill 1 list', 'narrow: one level at a time');
  await page.click(`${W} .oui-wcol .oui-col-row`); await wait(50);
  ok(await size() === 'drill 1 main' && await text(`${W} .oui-back-btn`) === 'System', 'a row opens the page, its back button names the window');
  await page.click(`${W} .oui-back-btn`); await wait(400);
  ok(await size() === 'drill 1 list', 'and back');
  ok(await page.evaluate(() => window.STORED.own === 'kept' && window.STORED.wins.find((w) => w.id === 'sys').w === 480), 'the app\'s own store gets the new size and keeps what else it holds');
  await page.click(`${W} > header`, { button: 'right', offset: { x: 150, y: 10 } }); await wait(50);
  ok(await page.$$eval('[role="menuitem"]', (e) => e.map((b) => b.textContent).join().includes('Stop System')), 'the app\'s own entries in a window\'s menu');
  await page.keyboard.press('Escape');
  await page.evaluate(() => window.PUSH({ names: { plain: 'Renamed' } })); await wait(50);
  ok(await page.evaluate(() => document.body.textContent.includes('Renamed')), 'a change from elsewhere arrives');
  await page.click('header button[aria-haspopup]'); await wait(50);
  ok(await page.evaluate(() => document.querySelector('.oui-bar').textContent.includes('Rechner')), 'the launcher names a section in the app\'s language');
  await page.keyboard.press('Escape');
  await page.click('.oui-bar .tabular-nums'); await wait(50);
  ok(await page.evaluate(() => { const g = document.querySelector('.oui-bar .grid-cols-7'); return g && g.firstElementChild.textContent.startsWith('Mo') && g.querySelectorAll('button').length >= 28; }), 'the clock\'s month starts on Monday, its days can be picked');
  ok(await count('#notice') === 1 && errors.length === 0, `no page errors${errors.length ? `: ${errors.join('; ')}` : ''}`);
} finally {
  await browser.close();
}
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('all passed');
