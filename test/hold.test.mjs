// A long press on a touch screen: the menu comes before the half second at
// which an iPhone marks text or drags the row, the lifted finger clicks
// nothing, a scroll or a short tap opens none, and no text can be marked.
//   node test/hold.test.mjs        (CHROME_PATH to choose the browser)
import * as esbuild from 'esbuild';
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!executablePath) { console.error('No Chrome found. Set CHROME_PATH.'); process.exit(1); }
const dir = resolve('test/.out');
mkdirSync(dir, { recursive: true });
await esbuild.build({
  stdin: { resolveDir: resolve('.'), loader: 'jsx', contents: `
    import { h, Fragment, render } from 'preact';
    import { useState } from 'preact/hooks';
    import { holdProps, useContextMenu } from './src/components/ContextMenu.jsx';
    import { ThingRow } from './src/components/Look.jsx';
    import AppTile from './src/components/AppTile.jsx';
    window.clicks = [];
    window.opened = [];
    const App = () => {
      const { onLongPress, contextMenu } = useContextMenu();
      // A handler of its own, on a row that is drawn anew while it is held.
      const [n, setN] = useState(0);
      window.redraw = () => setN(n + 1);
      const own = (e) => { window.opened.push([e.type, Math.round(e.clientX), e.currentTarget.id || e.currentTarget.dataset.t, n]); e.preventDefault(); e.stopPropagation(); };
      return <div>
        <div id="own" onClick={() => window.clicks.push('own')} {...holdProps(own)}>Its own menu <div id="inner" {...holdProps(own)}>Inside it</div></div>
        <div id="closed" onClick={() => window.clicks.push('closed')} {...holdProps(() => false)}>Opens nothing</div>
        <ThingRow label="Row" onClick={() => window.clicks.push('thing')} data-t="thing" {...holdProps(own)} />
        <AppTile label="App" onClick={() => window.clicks.push('app')} data-t="app" {...holdProps(own)} />
        <div id="row" onClick={() => window.clicks.push('row')} {...onLongPress([{ label: 'Rename', action: () => window.clicks.push('rename') }])}>A row with some text <input id="field" value="text" /></div>
        <div id="none" onClick={() => window.clicks.push('none')} {...onLongPress(() => [])}>Nothing to offer</div>{contextMenu}</div>;
    };
    render(<App />, document.body);` },
  bundle: true, outfile: join(dir, 'hold.js'), format: 'iife', jsxFactory: 'h', jsxFragment: 'Fragment', alias: { react: 'preact/compat', 'react-dom': 'preact/compat' },
});
await esbuild.build({ entryPoints: ['src/css/controls.css'], bundle: true, outfile: join(dir, 'hold.css'), logLevel: 'error' });
writeFileSync(join(dir, 'hold.html'), '<!doctype html><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="hold.css"><body><script src="hold.js"></script>');

let failed = 0;
const ok = (good, what) => { console.log(`${good ? 'ok  ' : 'FAIL'} ${what}`); if (!good) failed += 1; };
const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
const browser = await puppeteer.launch({ executablePath, headless: true });
try {
  const page = await browser.newPage();
  await page.emulate({ viewport: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, userAgent: await browser.userAgent() });
  await page.goto(pathToFileURL(join(dir, 'hold.html')).href);
  const menus = () => page.$$eval('[role="menu"]', (l) => l.length);
  const at = (id) => page.$eval(id, (e) => { const r = e.getBoundingClientRect(); return [r.left + 20, r.top + 8]; });
  const press = async (id, ms, move = 0) => { const [x, y] = await at(id); await page.touchscreen.touchStart(x, y); if (move) await page.touchscreen.touchMove(x, y + move); await wait(ms); const open = await menus(); await page.touchscreen.touchEnd(); await wait(80); return open; };
  const style = (id) => page.$eval(id, (e) => getComputedStyle(e).userSelect || getComputedStyle(e).webkitUserSelect);
  ok(await style('#row') === 'none' && await style('#field') === 'text', 'text of a row cannot be marked, that of a field can');
  ok(await press('#row', 150) === 0, 'a short tap opens no menu');
  ok((await page.evaluate(() => window.clicks.join())) === 'row', 'and is a click');
  ok(await press('#row', 600, 40) === 0, 'a scroll opens none');
  await page.evaluate(() => { window.clicks = []; });
  ok(await press('#row', 480) === 1, 'the menu is open before half a second');
  ok(await menus() === 1 && (await page.evaluate(() => window.clicks.length)) === 0, 'the lifted finger clicks nothing and the menu stays');
  ok(await style('[role="menu"]') === 'none', 'nor can the menu be marked');
  await page.keyboard.press('Escape'); await wait(80);
  ok(await press('#none', 480) === 0, 'nothing to offer: no menu');
  const opened = () => page.evaluate(() => window.opened.splice(0).map((x) => x.join(' ')));
  const clicked = () => page.evaluate(() => window.clicks.splice(0).join());
  await clicked();
  await press('#own', 480);
  const [x] = await at('#own');
  ok((await opened()).join() === `contextmenu ${Math.round(x)} own 0` && await clicked() === '', 'holdProps: the handler gets the place and the element, and there is no click');
  await press('#inner', 480);
  ok((await opened()).map((s) => s.split(' ')[2]).join() === 'inner', 'a thing inside another: its own menu alone');
  await clicked();
  const [ox, oy] = await at('#own');
  await page.touchscreen.touchStart(ox, oy); await wait(100); await page.evaluate(() => window.redraw()); await wait(400); await page.touchscreen.touchEnd(); await wait(80);
  ok((await opened()).length === 1 && await clicked() === '', 'a redraw during the press changes nothing');
  await press('#own', 150);
  ok((await opened()).length === 0 && await clicked() === 'own', 'holdProps: a short tap is a click');
  await press('#closed', 480);
  ok(await clicked() === 'closed', 'a handler that returns false: the tap stays a tap');
  await press('#field', 480);
  ok(await menus() === 0, 'a field has its own long press');
  await clicked(); await opened();
  for (const t of ['thing', 'app']) {
    await press(`[data-t="${t}"]`, 480);
    ok((await opened()).map((s) => s.split(' ')[2]).join() === t && await clicked() === '', `${t === 'app' ? 'AppTile' : 'ThingRow'} takes holdProps`);
  }
  await esbuild.build({ entryPoints: ['src/columns.css'], bundle: true, outfile: join(dir, 'hold-columns.css'), logLevel: 'error' });
  ok(readFileSync(join(dir, 'hold-columns.css'), 'utf8').includes('[data-hold]'), 'columns.css brings the rule too');
} finally { await browser.close(); }
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('all passed');
