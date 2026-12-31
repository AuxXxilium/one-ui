// The languages: the rules (plurals, placeholders, contexts, texts of a
// server), DSM's codes, the tool that finds and wraps texts, and the
// components in headless Chrome in every language, with the choice in the
// appearance menu.
//   node test/i18n.test.mjs        (CHROME_PATH to choose the browser)
import * as esbuild from 'esbuild';
import puppeteer from 'puppeteer-core';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { LANG_CODES, matcher, pluralCategory, translate, translatePlural } from '../src/i18n/core.js';
import { fromDsm } from '../src/i18n/dsm.js';
import { findTexts, readKeys, wrap } from '../bin/i18n-lib.mjs';

let failed = 0;
const ok = (good, what, got) => { console.log(`${good ? 'ok  ' : 'FAIL'} ${what}${good || got === undefined ? '' : `: ${JSON.stringify(got)}`}`); if (!good) failed += 1; };
const same = (a, b, what) => ok(JSON.stringify(a) === JSON.stringify(b), what, a);

// ---- the rules
const de = { Save: 'Speichern', 'verb|Open': 'Öffnen', '{n} of {total}': '{n} von {total}' };
same(translate(de, 'Save'), 'Speichern', 'a text in the catalog');
same(translate(de, 'Not there'), 'Not there', 'one that is not: English');
same([translate(de, 'verb|Open'), translate({}, 'verb|Open'), translate({}, 'A|B')], ['Öffnen', 'Open', 'A|B'], 'a context is not shown');
same(translate(de, '{n} of {total}', { n: 2, total: 5 }), '2 von 5', 'placeholders');
same(translate(de, '{n} of {total}', { n: 2 }), '2 von {total}', 'one without a value is seen');
same([0, 1, 2, 5, 11, 21, 22, 1.5].map((n) => pluralCategory('ru', n)), ['many', 'one', 'few', 'many', 'many', 'one', 'few', 'other'], 'Russian: four forms');
same([0, 1, 2].map((n) => pluralCategory('fr', n)), ['one', 'one', 'other'], 'French: 0 is one');
same([0, 1, 2].map((n) => pluralCategory('tr', n)), ['other', 'other', 'other'], 'Turkish: one form');
const ru = { '{n} file': '{n} файл', '{n} files': '{n} файла', 'few|{n} files': '{n} файла', 'many|{n} files': '{n} файлов' };
same([1, 3, 7, 21].map((n) => translatePlural(ru, 'ru', n, '{n} file', '{n} files')), ['1 файл', '3 файла', '7 файлов', '21 файл'], 'Russian counts');
same(translatePlural({ 'many|{n} files wait': '{n} ждут' }, 'ru', 21, 'One file waits', '{n} files wait'), '21 ждут', 'a singular without the number is only for 1');
same(translatePlural({ '{n} files': '{n} dosya' }, 'tr', 1, '{n} file', '{n} files'), '1 dosya', 'Turkish: 1 too takes the one form');
const find = matcher(['{file} is not there.', '{file} is not there, or you may not open it.', 'Unknown action.']);
same(find('video/a.mkv is not there, or you may not open it.'), { key: '{file} is not there, or you may not open it.', vars: { file: 'video/a.mkv' } }, 'a text of the server: the fullest template');
same([find('Unknown action.').key, find('Unknown action. No.')], ['Unknown action.', null], 'the whole text or not at all');
same(['enu', 'ger', 'fre', 'spn', 'rus', 'trk', 'jpn', 'cht', 'def', ''].map(fromDsm), ['en', 'de', 'fr', 'es', 'ru', 'tr', 'en', 'en', '', ''], 'DSM\'s codes; one we have not is English');

// ---- the tool
const src = `import { h } from 'preact';
const TABS = [{ id: 'main', label: 'Overview' }];
const App = ({ n, name, list, on }) => (
  <div className="flex items-center" title="Your NAS">
    <p>It runs on <b>{name}</b> since today.</p>
    <span>{\`\${list.length} files wait\`}</span>
    <button onClick={() => toast('Saved for good')} aria-label={on ? 'Turn off' : 'Turn on'}>Save</button>
    <i>{\`\${name} \${on ? 'is on' : 'is off'}\`}</i>
  </div>
);
`;
const w = wrap(src);
ok(w.code.includes("label: tk('Overview')"), 'wrap: built at load, only marked');
ok(w.code.includes("title={t('Your NAS')}") && w.code.includes('className="flex items-center"') && w.code.includes("id: 'main'"), 'wrap: an attribute; classes and ids stay');
ok(w.code.includes("{withNodes(t('It runs on {b} since today.'), { b: <b>{name}</b> })}"), 'wrap: a sentence with an element in it is one text', w.code);
ok(w.code.includes("tn(list.length, '{n} file wait', '{n} files wait')") && w.done.some((x) => /plural guessed/.test(x.note)), 'wrap: a count is a plural, and said to be a guess');
ok(w.code.includes("toast(t('Saved for good'))") && w.code.includes("on ? t('Turn off') : t('Turn on')") && w.code.includes(">{t('Save')}<"), 'wrap: toasts, choices, text');
ok(w.open.length === 2 && /choice inside/.test(w.open[0].why), 'wrap: what a person must do is said', w.open);
ok(w.code.includes("import { t, tk, tn, withNodes } from 'one-ui/i18n';"), 'wrap: the import');
same(findTexts(w.code).found.filter((x) => x.sure).length, 2, 'and only that is found after it');
const k = readKeys("import { t } from 'one-ui/i18n'; const f = (t) => t; if (t('A b') === x) t(`a ${b}`); function g() { t(c ? 'One' : 'Two'); }");
same([k.keys.map((x) => x.key), k.problems.length], [['A b', 'One', 'Two'], 5], 'the checker: keys of a choice; t hidden, text compared, ${} inside t(), t() at load twice');
const chk = spawnSync(process.execPath, ['bin/i18n.mjs', 'check'], { encoding: 'utf8' });
ok(chk.status === 0, 'One UI\'s own words are all there', chk.stdout);

// ---- in the browser
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
if (!executablePath) { console.error('No Chrome found. Set CHROME_PATH.'); process.exit(1); }
const dir = resolve('test/.out/i18n');
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
await esbuild.build({
  stdin: { resolveDir: resolve('.'), loader: 'jsx', contents: `
    import { h, Fragment, render } from 'preact';
    import { AppearanceMenu, SettingsMenu, Button, IconOnly, MenuButton, Modal, NoticeBell, TimePicker, isPlainAction, useTheme } from './src/index.js';
    import { startLang, useLang, withPart, t, tn, formatWhen, formatNumber, formatPercent, locale, serverTexts } from './src/i18n/index.js';
    import { own } from './src/i18n/own.js';
    import { dsmLang } from './src/i18n/dsm.js';
    import { lazyPage } from './src/lazyPage.js';
    const app = { de: { Hello: 'Hallo', 'No {x}.': 'Kein {x}.' }, tr: { Hello: 'Merhaba' } };
    window.asked = [];
    const load = async (lang, part) => { window.asked.push(lang + '/' + part); if (window.slow) await new Promise((r) => setTimeout(r, window.slow)); if (window.fails > 0) { window.fails -= 1; throw new Error('no answer'); } return part === 'help' ? { Long: 'Lang' } : app[lang] || {}; };
    window.i = { t, tn, formatWhen, formatNumber, formatPercent, locale, withPart, said: serverTexts(['No {x}.', 'Second.']) };
    const App = () => {
      window.drawn = (window.drawn || 0) + 1;
      const lang = useLang();
      const theme = useTheme({});
      return <IconOnly.Provider value={isPlainAction}><div>
        <h1>{t('Hello')}</h1>{location.search.includes('gear') ? <div style="position:absolute;right:4px;top:4px"><SettingsMenu {...theme} onMore={() => { window.more = (window.more || 0) + 1; }} /></div> : <AppearanceMenu {...theme} />}{window.Late && <window.Late />}<NoticeBell items={[]} /><MenuButton items={[{ label: 'x' }]} />
        <Button icon="trash" id="del">{t('Delete')}</Button><Button icon="search" id="find">{t('Search')}</Button><TimePicker value="" onChange={() => {}} />
        {location.search.includes('modal') && <Modal isOpen onClose={() => {}} title="x" onConfirm={() => {}}>{lang}</Modal>}
      </div></IconOnly.Provider>;
    };
    if (location.search.includes('slow')) window.slow = 700;
    if (location.search.includes('fails')) window.fails = 2;
    if (location.search.includes('late')) window.Late = lazyPage(() => new Promise((r) => { window.come = () => r(() => <i>{t('Hello')}</i>); }), { waiting: () => <i>{t('Hello')}</i> });
    window.ready = (location.search.includes('plain') ? Promise.resolve('none') : startLang({ load, own, detect: dsmLang })).then((l) => { window.first = l; render(<App />, document.getElementById('app')); });` },
  bundle: true, splitting: true, outdir: dir, entryNames: 'app', format: 'esm', jsxFactory: 'h', jsxFragment: 'Fragment', alias: { react: 'preact/compat', 'react-dom': 'preact/compat' },
});
writeFileSync(join(dir, 'app.html'), '<!doctype html><html lang="en"><meta charset="utf-8"><body><div id="app"></div><script type="module" src="app.js"></script>');
// DSM's window, with the app in its frame.
writeFileSync(join(dir, 'dsm.html'), '<!doctype html><script>window.SYNO={SDS:{Session:{lang:new URLSearchParams(location.search).get("l")}}}</script><iframe src="app.html" style="width:900px;height:700px"></iframe>');
const server = createServer((q, s) => {
  const f = join(dir, new URL(q.url, 'http://x').pathname);
  if (!existsSync(f)) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' }); s.end(readFileSync(f));
});
await new Promise((r) => { server.listen(0, '127.0.0.1', r); });
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
try {
  const open = async (path, langs = 'en-US') => {
    const ctx = await browser.createBrowserContext(), page = await ctx.newPage(), files = [];
    await page.evaluateOnNewDocument((l) => { Object.defineProperty(navigator, 'languages', { get: () => l }); Object.defineProperty(navigator, 'language', { get: () => l[0] }); }, langs.split(','));
    page.on('request', (r) => files.push(r.url().replace(base, '')));
    await page.goto(`${base}/${path}`, { waitUntil: 'networkidle0' });
    const frame = page.frames().find((f) => f.url().includes('app.html'));
    await frame.waitForSelector('h1');
    return { ctx, page, frame, files };
  };
  const look = (f) => f.evaluate(() => ({ lang: document.documentElement.lang, h: document.querySelector('h1').textContent, menu: document.querySelector('[aria-haspopup="true"][title]').title, del: document.querySelector('#del').textContent, find: document.querySelector('#find').textContent }));

  let a = await open('app.html?plain=1', 'de-DE');
  same(await look(a.frame), { lang: 'en', h: 'Hello', menu: 'Appearance', del: '', find: '' }, 'an app without languages: English, as before');
  same(await a.frame.evaluate(async () => { document.querySelector('[title="Appearance"]').click(); await new Promise((r) => setTimeout(r, 60)); return document.querySelectorAll('select').length; }), 0, 'and no choice of one');
  await a.ctx.close();

  a = await open('app.html', 'en-US,de');
  ok(!a.files.some((f) => /\/(de|fr|es|ru|tr)-/.test(f)) && (await a.frame.evaluate(() => window.asked.length)) === 0, 'English loads no catalog', a.files);
  await a.ctx.close();

  for (const [dsm, want, menu, h] of [['ger', 'de', 'Darstellung', 'Hallo'], ['trk', 'tr', 'Görünüm', 'Merhaba'], ['fre', 'fr', 'Apparence', 'Hello'], ['spn', 'es', 'Apariencia', 'Hello'], ['rus', 'ru', 'Оформление', 'Hello'], ['jpn', 'en', 'Appearance', 'Hello'], ['enu', 'en', 'Appearance', 'Hello']]) {
    const x = await open(`dsm.html?l=${dsm}`, 'fr-FR');
    const s = await look(x.frame);
    ok(s.lang === want && s.menu === menu && s.h === h && s.del === '' && s.find === '', `DSM in ${dsm}, a French browser: ${want}`, s);
    if (dsm === 'ger') {
      await x.page.goto(`${base}/app.html`, { waitUntil: 'networkidle0' });
      ok((await look(x.page.mainFrame())).lang === 'de', 'the page on its own then: as in DSM');
    }
    await x.ctx.close();
  }
  a = await open('app.html', 'de-AT,en');
  same((await look(a.frame)).lang, 'de', 'without DSM: the browser\'s');
  same(await a.frame.evaluate(() => [window.i.locale(), window.i.tn(1234.5, '{n} item', '{n} items'), window.i.said('No room.; Second.; Other'), window.i.said('Nothing')]), ['de-AT', '1\u00a0234,5 Einträge', 'Kein room.; Second.; Other', 'Nothing'], 'its numbers, and a server\'s texts');
  ok(/^Heute, \d\d:\d\d$/.test(await a.frame.evaluate(() => window.i.formatWhen(Date.now()))), 'when something happened');
  // The choice.
  const pick = async (code) => { await a.frame.evaluate((c) => { const s = document.querySelector('select'); s.value = c; s.dispatchEvent(new Event('change', { bubbles: true })); }, code); await new Promise((r) => { setTimeout(r, 300); }); };
  await a.frame.evaluate(() => document.querySelector('[title="Darstellung"]').click());
  await a.frame.waitForSelector('select');
  same(await a.frame.$$eval('select option', (l) => l.map((o) => o.textContent)), ['Automatisch', 'English', 'Deutsch', 'Français', 'Español', 'Русский', 'Türkçe'], 'the appearance menu offers them');
  await pick('tr');
  same([(await look(a.frame)).h, await a.frame.evaluate(() => [localStorage.arcLang, window.i.formatPercent(38), document.querySelector('select').value])], ['Merhaba', ['tr', '%38', 'tr']], 'Turkish chosen: at once, and kept');
  await a.page.reload({ waitUntil: 'networkidle0' });
  same((await look(a.page.mainFrame())).lang, 'tr', 'and there after a reload');
  a.frame = a.page.mainFrame();
  const other = await a.ctx.newPage();
  await other.goto(`${base}/app.html`, { waitUntil: 'networkidle0' });
  await a.frame.evaluate(() => document.querySelector('[title="Görünüm"]').click());
  await a.frame.waitForSelector('select');
  await pick('');
  same([await a.frame.evaluate(() => [document.documentElement.lang, localStorage.arcLang === undefined]), await other.evaluate(() => document.documentElement.lang)], [['de', true], 'de'], 'Automatic again, in the other window as well');
  same(await a.frame.evaluate(async () => { const before = window.i.t('Long'); await window.i.withPart('help', async () => 1)(); return [before, window.i.t('Long')]; }), ['Long', 'Lang'], 'a part of the catalogs comes with its page');
  await a.ctx.close();
  // Slow, or a request that fails: the first picture waits for its language.
  for (const q of ['slow=1', 'fails=1']) {
    a = await open(`app.html?late=1&${q}`, 'de-DE');
    same(await a.frame.evaluate(() => [window.first, document.querySelector('h1').textContent, document.querySelector('i').textContent]), ['de', 'Hallo', 'Hallo'], `${q}: German from the first picture, "loading" too`);
    // Two pages share a part, the second one asked for while it is on its way.
    if (q === 'slow=1') same(await a.frame.evaluate(async () => { const p = () => window.i.withPart('help', async () => 1)().then(() => window.i.t('Long')); return Promise.all([p(), p()]); }), ['Lang', 'Lang'], 'both pages of a shared part wait for it');
    await a.ctx.close();
  }
  // The gear.
  a = await open('app.html?gear=1', 'de-DE');
  for (const [w, h] of [[900, 700], [390, 420], [320, 300]]) {
    await a.page.setViewport({ width: w, height: h });
    await a.page.focus('[title="Einstellungen"]');
    await a.page.keyboard.press('Enter');
    await a.frame.waitForSelector('[role="dialog"]');
    const s = await a.frame.evaluate(() => { const b = document.querySelector('[role="dialog"]'), r = b.getBoundingClientRect(); return { in: r.left >= 0 && r.top >= 0 && r.right <= window.innerWidth && r.bottom <= window.innerHeight, first: b.querySelector('select, button').tagName, last: [...b.querySelectorAll('button')].pop().textContent }; });
    same(s, { in: true, first: 'SELECT', last: 'Weitere Einstellungen…' }, `the gear at ${w} x ${h}: inside the window, the language first, the app's own last`);
    await a.page.keyboard.press('Escape');
    same(await a.frame.evaluate(() => [document.querySelectorAll('[role="dialog"]').length, document.activeElement.title]), [0, 'Einstellungen'], 'Escape closes it, the focus is on the gear');
  }
  await a.page.click('[title="Einstellungen"]');
  await a.frame.evaluate(() => [...document.querySelectorAll('[role="dialog"] button')].pop().click());
  await new Promise((r) => { setTimeout(r, 60); });
  same(await a.frame.evaluate(() => [window.more, document.querySelectorAll('[role="dialog"]').length]), [1, 0], 'More settings: closes the menu and calls the app');
  await a.page.click('[title="Einstellungen"]');
  await a.page.mouse.click(5, 280);
  await new Promise((r) => { setTimeout(r, 60); });
  same(await a.frame.evaluate(() => document.querySelectorAll('[role="dialog"]').length), 0, 'a press outside closes it');
  await a.ctx.close();
  // Every language draws every word of the components.
  for (const l of LANG_CODES) {
    const x = await open('app.html?modal=1', l);
    const seen = await x.frame.evaluate(() => [...document.querySelectorAll('button, input')].map((b) => b.title || b.getAttribute('aria-label') || b.textContent).join('|'));
    ok(['Cancel', 'Close', 'Confirm', 'Appearance', 'More actions'].every((x) => seen.split('|').includes(x) === (l === 'en')), `${l}: the components' own words`, seen);
    await x.ctx.close();
  }
} finally { await browser.close(); server.close(); }
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
