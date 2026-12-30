// A long press on a touch screen: the menu comes before the half second at
// which an iPhone marks text or drags the row, the lifted finger clicks
// nothing, a scroll or a short tap opens none, and no text can be marked.
//   node test/hold.test.mjs        (CHROME_PATH to choose the browser)
import * as esbuild from 'esbuild';
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!executablePath) { console.error('No Chrome found. Set CHROME_PATH.'); process.exit(1); }
const dir = resolve('test/.out');
mkdirSync(dir, { recursive: true });
await esbuild.build({
  stdin: { resolveDir: resolve('.'), loader: 'jsx', contents: `
    import { h, Fragment, render } from 'preact';
    import { useContextMenu } from './src/components/ContextMenu.jsx';
    window.clicks = [];
    const App = () => {
      const { onLongPress, contextMenu } = useContextMenu();
      return <div>
        <div id="row" onClick={() => window.clicks.push('row')} {...onLongPress([{ label: 'Rename', action: () => window.clicks.push('rename') }])}>A row with some text <input id="field" value="text" /></div>
        <div id="none" onClick={() => window.clicks.push('none')} {...onLongPress(() => [])}>Nothing to offer</div>{contextMenu}</div>;
    };
    render(<App />, document.body);` },
  bundle: true, outfile: join(dir, 'hold.js'), format: 'iife', jsxFactory: 'h', jsxFragment: 'Fragment', alias: { react: 'preact/compat', 'react-dom': 'preact/compat' },
});
await esbuild.build({ entryPoints: ['src/css/controls.css'], outfile: join(dir, 'hold.css'), logLevel: 'error' });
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
} finally { await browser.close(); }
if (failed) { console.error(`${failed} failed`); process.exit(1); }
console.log('all passed');
