import { h, Fragment } from 'preact';
import { useState, useEffect, useRef, useMemo } from 'preact/hooks';
import {
  Button, Segmented, Modal, Notice, Icon, TILE, ContextMenu, AppearanceMenu, Toaster, toast, copyText, inputClass, labelClass,
} from '../../../src/index';
import { BLOCKS, GROUPS, make, accepts } from './blocks';
import { documentOf, pageMarkup } from './generate';
import { migrate } from './migrate';
import { readImport, ownHtml } from './import';
import { locate, slotKeyOf, move, insert, copyOf } from './tree';
import { TEMPLATES, newPage, starterProject, menuEntry } from './templates';
import Canvas from './Canvas';
import { BlockPanel, PagePanel, AppPanel, UserPanel } from './Inspector';

// The page builder: elements dragged from the palette onto a page, set up in
// the inspector, and the whole app taken away as one HTML file that works on
// its own - the plain version of One UI, with a short script that shows the
// pages, sends the forms and reads from the server. Linking the backend is
// setting the addresses.
//
// The project is kept in the browser (localStorage), so it is still there
// next time, and in every file the builder writes, so a file can be opened
// here again.

const STORE = 'oneui_builder';
const UNDO_LIMIT = 100;

// What was kept, brought up to this builder's version (migrate.js): a
// project kept by an older one opens as it was.
const loadProject = () => {
  try {
    const p = JSON.parse(localStorage.getItem(STORE));
    if (p && Array.isArray(p.pages) && p.pages.length) return migrate(p).project;
  } catch (e) {
    // Nothing kept, or not readable: start from the sample.
  }
  return starterProject();
};

const clone = (p) => JSON.parse(JSON.stringify(p));
const fileName = (project) => `${String(project.name || 'app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'app'}.html`;

const download = (name, text, type = 'text/html') => {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};

// A new block from the palette. A form starts with a field in it, so it is
// not an empty box.
const fresh = (type) => {
  const b = make(type);
  if (type === 'form') b.slots.body = [make('input')];
  if (type === 'tabs') {
    const one = make('tab', { label: 'Overview', icon: 'main' });
    one.slots.body = [make('text', { text: 'What the first tab shows. Drop elements here; click a tab above to see its own.' })];
    b.slots.body = [one, make('tab', { label: 'Details', icon: 'list' })];
  }
  if (type === 'tabcard' || type === 'sidetabs') {
    const one = make('tab', { label: 'Overview', icon: 'main' });
    one.slots.body = [make('figures')];
    const two = make('tab', { label: 'Details', icon: 'list' });
    two.slots.body = [make('facts')];
    b.slots.body = [one, two];
  }
  if (type === 'dialog') b.slots.body = [make('input')];
  if (type === 'stepdialog') {
    const steps = ['Kind', 'Name', 'Overview'].map((label) => make('step', { label }));
    steps[0].slots.body = [make('choicecards', { label: '' })];
    steps[1].slots.body = [make('input', { label: 'Name', name: 'name', placeholder: '', required: true })];
    steps[2].slots.body = [make('review', { items: 'Kind | {network} | 1\nName | {name} | 2' })];
    b.slots.body = steps;
  }
  if (type === 'sectioncard') b.slots.body = [make('figures')];
  if (type === 'fold') b.slots.body = [make('things')];
  return b;
};

// ---------------------------------------------------------------- palette

const Palette = ({ drag, onAdd }) => (
  <div className="panel rounded-2xl p-3 space-y-3 lg:overflow-y-auto scrollbar-thin">
    <p className="text-xs text-gray-500 dark:text-gray-400">Drag onto the page, or click to add after what is picked.</p>
    {GROUPS.map((g) => (
      <div key={g}>
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">{g}</div>
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-1.5">
          {Object.entries(BLOCKS).filter(([, d]) => d.group === g).map(([type, d]) => (
            <button
              key={type}
              type="button"
              draggable
              title={d.hint || d.label}
              onDragStart={(e) => {
                drag.current = { type };
                e.dataTransfer.effectAllowed = 'copy';
                e.dataTransfer.setData('text/plain', type);
              }}
              onDragEnd={() => { drag.current = null; }}
              onClick={() => onAdd(type)}
              className={`${TILE} flex flex-col items-center gap-1 px-1 py-2 text-[11px] leading-tight text-center text-gray-700 dark:text-gray-200 cursor-grab active:cursor-grabbing hover:bg-white dark:hover:bg-gray-700/70 hover:text-blue-700 dark:hover:text-blue-300 transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500`}
            >
              <Icon icon={d.icon} size={18} />
              <span className="max-w-full truncate">{d.label}</span>
            </button>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// ---------------------------------------------------------------- dialogs

const CodeDialog = ({ open, onClose, project, pageId }) => {
  const [scope, setScope] = useState('app');
  const [inline, setInline] = useState('inline');
  const code = useMemo(
    () => (!open ? '' : scope === 'app' ? documentOf(project, { inline: inline === 'inline' })
      : scope === 'project' ? `${JSON.stringify(project, null, 2)}\n` : pageMarkup(project, pageId)),
    [open, scope, inline, project, pageId],
  );
  const page = project.pages.find((p) => p.id === pageId);
  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title="The code"
      size="xl"
      footer={(
        <Fragment>
          <Button variant="secondary" icon="copy" onClick={async () => toast((await copyText(code)) ? 'Copied.' : 'Could not copy: select the code and copy it instead.', 'info')}>Copy</Button>
          {scope === 'app' && <Button icon="download" onClick={() => download(fileName(project), code)}>Download</Button>}
          {scope === 'project' && <Button icon="download" onClick={() => download(fileName(project).replace(/\.html$/, '.json'), code, 'application/json')}>Download</Button>}
        </Fragment>
      )}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Segmented value={scope} onChange={setScope} items={[{ id: 'app', label: 'The whole app' }, { id: 'page', label: `Only “${page ? page.title : 'this page'}”` }, { id: 'project', label: 'The project (JSON)' }]} />
          {scope === 'app' && (
            <Segmented value={inline} onChange={setInline} items={[{ id: 'inline', label: 'One file' }, { id: 'linked', label: 'Linking One UI' }]} />
          )}
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {scope === 'page'
            ? 'The page’s markup alone, to paste into a page that already loads one-ui-plain.css and one-ui-plain.js. Import takes it back as a new page. The columns, cards, pictures and dialogs also need the style and script of the whole app’s file.'
            : scope === 'project'
              ? 'The project as the builder keeps it: a backup, or to hand to someone. Import opens it again, here or in a later builder.'
              : inline === 'inline'
              ? 'Everything in one file: open it in a browser or put it on any web server. The server’s address is API_BASE in the script near the end.'
              : (
                <Fragment>
                  The file loads One UI from beside it: put <code className="text-xs">one-ui-plain.css</code> and <code className="text-xs">one-ui-plain.js</code> from the{' '}
                  <a className="text-blue-600 dark:text-blue-400 hover:underline" href="https://github.com/AuxXxilium/one-ui/tree/main/plain" target="_blank" rel="noopener noreferrer">plain folder</a> next to it.
                </Fragment>
              )}
        </p>
        <pre className="max-h-[55vh] overflow-auto scrollbar-thin rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-3 text-xs leading-5 text-gray-800 dark:text-gray-200 font-mono whitespace-pre">{code}</pre>
      </div>
    </Modal>
  );
};

const NewPageDialog = ({ open, onClose, onAdd }) => {
  const [template, setTemplate] = useState('blank');
  const [title, setTitle] = useState('');
  useEffect(() => { if (open) { setTemplate('blank'); setTitle(''); } }, [open]);
  const add = () => onAdd(template, title.trim() || TEMPLATES[template].page.title);
  return (
    <Modal isOpen={open} onClose={onClose} title="A new page" size="md" onConfirm={add} confirmLabel="Add the page" confirmIcon="plus">
      <div className="space-y-4">
        <div>
          <label className={labelClass} htmlFor="new-page-title">Name</label>
          <input id="new-page-title" className={inputClass} value={title} placeholder={TEMPLATES[template].page.title} onInput={(e) => setTitle(e.currentTarget.value)} onKeyDown={(e) => { if (e.key === 'Enter') add(); }} />
        </div>
        <div>
          <div className={labelClass}>Start from</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {Object.entries(TEMPLATES).map(([id, t]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTemplate(id)}
                aria-pressed={template === id}
                className={`${TILE} flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${template === id ? 'ring-2 ring-blue-500 bg-blue-50! dark:bg-blue-900/30!' : 'hover:bg-white dark:hover:bg-gray-700/70'}`}
              >
                <Icon icon={t.icon} size={20} className={template === id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500'} />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-gray-900 dark:text-white">{t.label}</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">{t.hint}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

// Import: a file the builder wrote (any version), its project as JSON, or
// One UI markup, from a file or pasted. What is wrong with it is said in the
// dialog, so it can be fixed and tried again.
const ImportDialog = ({ open, onClose, onImport }) => {
  const [text, setText] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const picker = useRef(null);
  // Emptied as it closes, so it opens empty with nothing to wait for.
  useEffect(() => { if (!open) { setText(''); setName(''); setError(''); setOver(false); } }, [open]);
  const readFile = async (f) => {
    if (!f) return;
    setError('');
    if (f.size > 20 * 1024 * 1024) { setError(`${f.name} is too large to be a page (more than 20 MB).`); return; }
    try {
      setText(await f.text());
      setName(f.name);
    } catch (e) {
      setError(`${f.name} could not be read: ${e.message}`);
    }
  };
  const go = () => setError(onImport(text, name || 'the pasted text') || '');
  return (
    <Modal isOpen={open} onClose={onClose} title="Import" size="lg" onConfirm={go} confirmLabel="Import" confirmIcon="upload">
      <div className="space-y-3">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          A file from the page builder, from any version of it; the project as JSON (Code ▸ The project); or One UI markup, which is rebuilt into elements as far as it goes.
          It takes the place of what is here now (Ctrl+Z brings that back); the markup of pages alone is added as new pages.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" icon="file" onClick={() => picker.current.click()}>Choose a file…</Button>
          <span className="min-w-0 truncate text-sm text-gray-500 dark:text-gray-400">{name || 'or drop one on the box below'}</span>
        </div>
        <input
          ref={picker}
          type="file"
          accept=".html,.htm,.json,.txt,text/html,application/json,text/plain"
          className="hidden"
          onChange={(e) => { readFile(e.currentTarget.files[0]); e.currentTarget.value = ''; }}
        />
        <div>
          <label className={labelClass} htmlFor="import-text">Or paste the text</label>
          <textarea
            id="import-text"
            rows={12}
            spellcheck={false}
            className={`${inputClass} font-mono text-xs! leading-5 resize-y ${over ? 'ring-2! ring-blue-500!' : ''}`}
            value={text}
            placeholder={'<!DOCTYPE html>… a file from Download\n{ "pages": [ … ] } the project\n<section data-page="…">… a page’s markup'}
            onInput={(e) => { setText(e.currentTarget.value); setName(''); setError(''); }}
            onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true); } }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); setOver(false); readFile(e.dataTransfer.files[0]); } }}
          />
        </div>
        {error && <Notice tone="error">{error}</Notice>}
      </div>
    </Modal>
  );
};

const Code = ({ children }) => <code className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-900/60 text-xs">{children}</code>;

// How the file talks to a server: what to set, and what the server answers.
const HelpDialog = ({ open, onClose }) => (
  <Modal isOpen={open} onClose={onClose} title="Linking your backend" size="lg">
    <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
      <p>The file is a whole frontend: its pages, buttons and forms work as soon as it is opened. What is left is to say where your server is, here or in the file.</p>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">1. The server’s address</h4>
        <p>In <b>The app</b> (click the title bar on the canvas), set <b>Server address</b>, e.g. <Code>https://api.example.com</Code>. It is <Code>API_BASE</Code> in the file’s script; leave it empty when the page is served by the backend itself. A token or other header goes in <Code>API_HEADERS</Code> beside it.</p>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">2. What each part reads or sends</h4>
        <p>Pick a figure, fact, progress bar, text or table and fill in <b>Backend</b>. Each is read with a GET when its page is shown, and again every few seconds if you ask. The answer is JSON:</p>
        <ul className="list-disc pl-5 mt-1 space-y-1">
          <li>a figure with <Code>/api/stats</Code> and field <Code>orders.today</Code> shows <Code>{'{ "orders": { "today": 128 } }'}</Code> as 128</li>
          <li>a table takes a list of objects, <Code>{'[{ "id": "ORD-1", "status": "Paid" }]'}</Code>, each column by its field; a badge column colours words like Paid, Pending and Failed</li>
          <li>a progress bar takes 0 to 1, or a percent</li>
          <li>a <b>State</b> takes the whole head of a page, <Code>{'{ "state": "warning", "title": "One drive needs a look", "finding": "Disk 4 is warm" }'}</Code>, and each ring the field named on its line; figures, facts and a volume read their fields the same way</li>
          <li>a state (on a card, figure or fact, <b>State</b> set to From the server) takes a word: <Code>{'{ "state": "running" }'}</Code> puts a green dot after a card’s title, starting a blue one, stopped a grey one; paused has an amber tint and dot, failed a red one, anything else shows none</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">3. Forms, dialogs and buttons</h4>
        <p>A <b>Dialog</b> is a form of its own, opened by a button set to <b>Open a dialog</b> with the dialog’s name; it closes once the server has taken it. A form with <b>Send to</b> set sends its fields as JSON by their names (switches and checkboxes as true or false), and with <b>Fill from</b> set reads them first. A button can call the server, then reads the page again. An error from the server is shown on the page, in its own words: answer with <Code>{'{ "message": "…" }'}</Code> and a 4xx or 5xx status.</p>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">4. Who is signed in</h4>
        <p>Click the user menu top right and set <b>Read from</b>, e.g. <Code>/api/me</Code>, answering <Code>{'{ "name": "Sam Lee", "tag": "Admin", "subtitle": "sam@example.com" }'}</Code>. Its <b>Sign out</b> entry calls <Code>/api/logout</Code> with a POST, then goes to the address under <b>Then go to</b>, say your sign-in page.</p>
      </div>
      <p>Everything else is ordinary HTML and JavaScript in the file: each address is a <Code>data-</Code> attribute on its element, and the script explains itself.</p>
    </div>
  </Modal>
);

// ---------------------------------------------------------------- builder

// Where a block of `type` goes, next to the block `anchor`: 'inside' it (its
// first slot that takes the type), 'after' it (or after the first block
// around it whose slot takes the type), or 'auto', inside when it can be.
// With no anchor, at the end of the page.
const placeFor = (pg, type, anchor, mode = 'auto') => {
  const root = accepts(null, 'root', type) ? { key: '@root', index: null } : null;
  const at = anchor && anchor !== '@app' && locate(pg.blocks, anchor);
  if (!at) return root;
  if (mode !== 'after') {
    const def = BLOCKS[at.block.type];
    const slots = def.slots ? Object.keys(def.slots).sort((a, z) => Number(!!def.slots[a].optional) - Number(!!def.slots[z].optional)) : [];
    const inner = slots.find((s) => accepts(at.block.type, s, type));
    if (inner) return { key: `${at.block.id}:${inner}`, index: null };
    if (mode === 'inside') return null;
  }
  let w = at;
  while (w && !accepts(w.parent && w.parent.type, w.slot, type)) w = w.parent ? locate(pg.blocks, w.parent.id) : null;
  return w ? { key: slotKeyOf(w), index: w.index + 1 } : root;
};

// The elements by group, as menus: Add ▸ Layout ▸ Card.
const addMenu = (onPick, can = () => true) => GROUPS.map((g) => ({
  label: g,
  items: Object.entries(BLOCKS).filter(([type, d]) => d.group === g && can(type)).map(([type, d]) => ({
    label: d.label, icon: d.icon, onClick: () => onPick(type),
  })),
})).filter((g) => g.items.length);

// The page builder fills the window, with its own bar: the way back to the
// demo, its buttons and the appearance menu.
//
//   theme    what useTheme returns, for the appearance menu
//   onExit   back to the demo
const Builder = ({ theme, onExit }) => {
  const [project, setProject] = useState(loadProject);
  const [pageId, setPageId] = useState(() => project.pages[0].id);
  const [sel, setSel] = useState(null);
  const [device, setDevice] = useState('desktop');
  const [dialog, setDialog] = useState(null); // 'code' | 'page' | 'help' | 'import' | 'restart' | 'delete-page'
  const [report, setReport] = useState(null); // { tone, title, lines } after an import
  const [menu, setMenu] = useState(null);
  const history = useRef({ past: [], future: [], key: null, at: 0 });
  const drag = useRef(null);
  const clip = useRef(null);
  const root = useRef(null);

  const page = project.pages.find((p) => p.id === pageId) || project.pages[0];

  // Kept in the browser a moment after each change.
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(STORE, JSON.stringify(project)); } catch (e) { /* full or blocked: kept for this visit */ }
    }, 300);
    return () => clearTimeout(t);
  }, [project]);

  // A change, on a copy. Changes to the same field in quick succession are
  // one step to undo, so typing a word is not undone a letter at a time.
  const commit = (fn, key = null) => {
    const hst = history.current;
    const now = Date.now();
    if (!(key && key === hst.key && now - hst.at < 1500)) {
      hst.past.push(JSON.stringify(project));
      if (hst.past.length > UNDO_LIMIT) hst.past.shift();
    }
    hst.future = [];
    hst.key = key;
    hst.at = now;
    const next = clone(project);
    fn(next, next.pages.find((p) => p.id === page.id) || next.pages[0]);
    setProject(next);
  };

  const restore = (json) => {
    const p = JSON.parse(json);
    setProject(p);
    if (!p.pages.some((x) => x.id === pageId)) setPageId(p.pages[0].id);
    if (sel && !sel.startsWith('@') && !p.pages.some((x) => locate(x.blocks, sel))) setSel(null);
  };
  const undo = () => {
    const hst = history.current;
    if (!hst.past.length) return;
    hst.future.push(JSON.stringify(project));
    hst.key = null;
    restore(hst.past.pop());
  };
  const redo = () => {
    const hst = history.current;
    if (!hst.future.length) return;
    hst.past.push(JSON.stringify(project));
    hst.key = null;
    restore(hst.future.pop());
  };

  const where = sel && sel !== '@app' ? locate(page.blocks, sel) : null;

  // ---------------------------------------------------- blocks
  // Each takes the block it acts on; the picked one when left out.

  const put = (b, anchor, mode) => {
    let ok = false;
    if (!placeFor(page, b.type, anchor, mode)) {
      toast(b.type === 'tab' ? 'A tab goes in page tabs, a tabbed card or side tabs: pick them, or drop it on them.' : b.type === 'step' ? 'A step goes in a step dialog: pick one, or drop it on it.' : `${BLOCKS[b.type].label} can’t go there.`, 'info');
      return;
    }
    commit((next, pg) => {
      const spot = placeFor(pg, b.type, anchor, mode);
      if (spot) ok = insert(pg, b, spot.key, spot.index);
    });
    if (ok) setSel(b.id);
  };
  const addBlock = (type, anchor = sel, mode = 'auto') => put(fresh(type), anchor, mode);

  const onDrop = (what, key, index) => {
    if (what.id) {
      commit((next, pg) => move(pg, what.id, key, index));
      setSel(what.id);
    } else {
      const b = fresh(what.type);
      commit((next, pg) => insert(pg, b, key, index));
      setSel(b.id);
    }
  };

  const setProp = (k, v) => commit((next, pg) => { locate(pg.blocks, sel).block.props[k] = v; }, `${sel}:${k}`);
  // One step up or down. From the first or last place in a card or columns,
  // the step goes out: before or after what holds it, where that may go.
  const moveBy = (d, id = sel) => {
    const w = id && locate(page.blocks, id);
    if (!w) return;
    const to = w.index + d;
    if (to >= 0 && to < w.list.length) {
      commit((next, pg) => {
        const x = locate(pg.blocks, id);
        x.list.splice(x.index, 1);
        x.list.splice(to, 0, x.block);
      });
      return;
    }
    if (!w.parent) return;
    const out = locate(page.blocks, w.parent.id);
    if (!accepts(out.parent ? out.parent.type : null, out.slot, w.block.type)) return;
    commit((next, pg) => { move(pg, id, slotKeyOf(out), out.index + (d > 0 ? 1 : 0)); });
  };
  const duplicate = (id = sel) => {
    const w = id && locate(page.blocks, id);
    if (!w) return;
    const c = copyOf(w.block);
    commit((next, pg) => { const x = locate(pg.blocks, id); x.list.splice(x.index + 1, 0, c); });
    setSel(c.id);
  };
  const remove = (id = sel) => {
    const w = id && locate(page.blocks, id);
    if (!w) return;
    const after = w.list[w.index + 1] || w.list[w.index - 1] || w.parent;
    commit((next, pg) => { const x = locate(pg.blocks, id); x.list.splice(x.index, 1); });
    setSel(after ? after.id : null);
  };
  // Copy and paste within the builder, across its pages.
  const copy = (id = sel) => {
    const w = id && locate(page.blocks, id);
    if (w) clip.current = clone(w.block);
  };
  const cut = (id = sel) => { copy(id); remove(id); };
  const paste = (anchor = sel, mode = 'after') => {
    if (clip.current) put(copyOf(clip.current), anchor, mode);
  };

  // ---------------------------------------------------- pages and the app

  const setPage = (k, v) => commit((next, pg) => { pg[k] = v; }, `page:${page.id}:${k}`);
  const setApp = (k, v) => commit((next) => { next[k] = v; }, `app:${k}`);
  const setUser = (k, v) => commit((next) => { next.user[k] = v; }, `user:${k}`);
  const setEntries = (fn, key = null) => commit((next) => { fn(next.user.items); }, key);
  // A new entry, before the red ones at the foot; its id, to open it.
  const addEntry = () => {
    const e = menuEntry({ label: 'New entry', icon: 'file', page: page.id });
    setEntries((list) => {
      const red = list.findIndex((it) => it.danger);
      list.splice(red < 0 ? list.length : red, 0, e);
    });
    setSel('@user');
    return e.id;
  };
  const addPage = (template, title) => {
    const p = newPage(template, title);
    commit((next) => { next.pages.splice(next.pages.findIndex((x) => x.id === page.id) + 1, 0, p); });
    setPageId(p.id);
    setSel(null);
    setDialog(null);
  };
  const shiftPage = (d) => commit((next) => {
    const i = next.pages.findIndex((x) => x.id === page.id);
    const to = i + d;
    if (to < 0 || to >= next.pages.length) return;
    next.pages.splice(to, 0, next.pages.splice(i, 1)[0]);
  });
  const copyPage = () => {
    const p = { ...clone(page), id: `p${Math.random().toString(36).slice(2, 9)}`, title: `${page.title} (copy)` };
    p.blocks = p.blocks.map(copyOf);
    commit((next) => { next.pages.splice(next.pages.findIndex((x) => x.id === page.id) + 1, 0, p); });
    setPageId(p.id);
    setSel(null);
  };
  const deletePage = () => {
    const i = project.pages.findIndex((x) => x.id === page.id);
    const goTo = project.pages[i + 1] || project.pages[i - 1];
    commit((next) => { next.pages = next.pages.filter((x) => x.id !== page.id); });
    setPageId(goTo.id);
    setSel(null);
    setDialog(null);
    toast(`“${page.title}” was deleted. Ctrl+Z brings it back.`, 'info');
  };
  const replaceProject = (p) => {
    commit((next) => { Object.keys(next).forEach((k) => delete next[k]); Object.assign(next, p); });
    setPageId(p.pages[0].id);
    setSel(null);
  };
  const restart = () => {
    replaceProject(starterProject());
    setDialog(null);
  };

  // ---------------------------------------------------- files

  // The app in a new window, inside a sandboxed frame: its scripts run with an
  // origin of their own, so a file opened from elsewhere can't reach the
  // builder's storage or this page.
  const preview = () => {
    const w = window.open('', '_blank');
    if (!w) {
      toast('The browser blocked the preview window. Allow pop-ups for this page and try again.', 'error');
      return;
    }
    w.opener = null;
    const d = w.document;
    d.title = `${project.name || 'My app'} (preview)`;
    const style = d.createElement('style');
    style.textContent = 'html,body{margin:0;height:100%;overflow:hidden}iframe{display:block;border:0;width:100%;height:100%}';
    d.head.appendChild(style);
    const frame = d.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups');
    frame.setAttribute('title', project.name || 'My app');
    frame.srcdoc = documentOf(project);
    d.body.appendChild(frame);
  };
  const save = () => download(fileName(project), documentOf(project));
  // Import (ImportDialog): the project in what was given, brought up to
  // date, in place of this one; pages alone are added to it. Answers the
  // reason when there is nothing to import, for the dialog to show.
  const importText = (text, name) => {
    let r;
    try {
      r = readImport(text);
    } catch (e) {
      return e.message || String(e);
    }
    if (r.frame) {
      replaceProject(r.project);
    } else {
      commit((next) => { next.pages.push(...r.project.pages); });
      setPageId(r.project.pages[0].id);
      setSel(null);
    }
    setDialog(null);
    const n = r.project.pages.length;
    const pagesSaid = `${n} page${n === 1 ? '' : 's'}`;
    toast(r.frame ? `Imported ${name}: ${pagesSaid}.` : `Imported ${name}: ${pagesSaid} added.`);
    const lines = [...r.notes];
    // HTML elements go into the file as they are written: say so when an
    // import brings some, since it may come from someone else.
    const own = ownHtml(r.project);
    if (own) {
      lines.push(`It has HTML of its own in ${own === 1 ? 'one place' : `${own} places`}. The builder shows it without running anything, but Preview and the file you download run it as written: look it over (the “Your own HTML” elements) before you use it.`);
    }
    setReport(lines.length ? { tone: r.kind === 'markup' || own ? 'warning' : 'info', title: `What happened to ${name}`, lines } : null);
    return '';
  };

  // ---------------------------------------------------- the right-click menu

  // What a right-click on the canvas offers: for a block, what can be done
  // to it and next to it; for the page around the blocks, what can be added
  // to it; for the title bar and the page list, the app's own.
  const openMenu = ({ id, x, y }) => {
    const hasClip = !!clip.current;
    const clipType = hasClip && clip.current.type;
    if (id === '@user') {
      setSel('@user');
      setMenu({
        x, y, title: 'User menu',
        items: [
          { label: 'Its settings', icon: 'user', onClick: () => setSel('@user') },
          { label: 'New entry', icon: 'plus', onClick: addEntry },
          'separator',
          { label: 'The app’s settings', icon: 'settings', onClick: () => setSel('@app') },
        ],
      });
      return;
    }
    if (id === '@app') {
      setSel('@app');
      setMenu({
        x, y, title: project.name || 'The app',
        items: [
          { label: 'The app’s settings', icon: 'settings', onClick: () => setSel('@app') },
          { label: 'New page…', icon: 'plus', onClick: () => setDialog('page') },
          'separator',
          { label: 'Import…', icon: 'upload', onClick: () => setDialog('import') },
          { label: 'Code…', icon: 'file', onClick: () => setDialog('code') },
          { label: 'Preview', icon: 'external', onClick: preview },
          { label: 'Download', icon: 'download', onClick: save },
        ],
      });
      return;
    }
    const w = id && locate(page.blocks, id);
    if (!w) {
      setSel(null);
      setMenu({
        x, y, title: page.title,
        items: [
          { label: 'Add', icon: 'plus', items: addMenu((type) => addBlock(type, null)) },
          { label: 'Paste', icon: 'download', disabled: !hasClip, onClick: () => paste(null) },
          'separator',
          { label: 'New page…', icon: 'file', onClick: () => setDialog('page') },
          { label: 'Page and app settings', icon: 'settings', onClick: () => setSel(null) },
          'separator',
          { label: 'Undo', icon: 'rollback', disabled: !history.current.past.length, onClick: undo },
          { label: 'Redo', icon: 'refresh', disabled: !history.current.future.length, onClick: redo },
        ],
      });
      return;
    }
    setSel(id);
    const def = BLOCKS[w.block.type];
    const holds = !!def.slots;
    const canInside = (type) => holds && Object.keys(def.slots).some((s) => accepts(w.block.type, s, type));
    setMenu({
      x, y, title: def.label,
      items: [
        { label: 'Add after it', icon: 'plus', items: addMenu((type) => addBlock(type, id, 'after')) },
        holds && { label: 'Add inside it', icon: 'layers', items: addMenu((type) => addBlock(type, id, 'inside'), canInside) },
        'separator',
        { label: 'Cut', icon: 'swap', onClick: () => cut(id) },
        { label: 'Copy', icon: 'copy', onClick: () => copy(id) },
        { label: 'Paste after it', icon: 'download', disabled: !hasClip, onClick: () => paste(id, 'after') },
        holds && { label: 'Paste inside it', icon: 'download', disabled: !hasClip || !canInside(clipType), onClick: () => paste(id, 'inside') },
        { label: 'Duplicate', icon: 'plus', onClick: () => duplicate(id) },
        'separator',
        { label: 'Move up', icon: 'arrowUp', disabled: w.index === 0, onClick: () => moveBy(-1, id) },
        { label: 'Move down', icon: 'arrowDown', disabled: w.index === w.list.length - 1, onClick: () => moveBy(1, id) },
        w.parent && { label: `Pick the ${BLOCKS[w.parent.type].label.toLowerCase()} around it`, icon: 'chevronLeft', onClick: () => setSel(w.parent.id) },
        'separator',
        { label: 'Delete', icon: 'trash', danger: true, onClick: () => remove(id) },
      ],
    });
  };

  // ---------------------------------------------------- keys

  const keys = useRef(null);
  keys.current = (e) => {
    const t = e.target;
    if (dialog || menu || (t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'))) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
    else if (mod && k === 'y') { e.preventDefault(); redo(); }
    else if (mod && k === 'd' && where) { e.preventDefault(); duplicate(); }
    else if (mod && k === 'c' && where) { e.preventDefault(); copy(); }
    else if (mod && k === 'x' && where) { e.preventDefault(); cut(); }
    else if (mod && k === 'v' && clip.current) { e.preventDefault(); paste(); }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && where) { e.preventDefault(); remove(); }
    else if (e.altKey && e.key === 'ArrowUp' && where) { e.preventDefault(); moveBy(-1); }
    else if (e.altKey && e.key === 'ArrowDown' && where) { e.preventDefault(); moveBy(1); }
    else if (e.key === 'Escape') setSel(null);
  };
  useEffect(() => {
    const on = (e) => keys.current(e);
    document.addEventListener('keydown', on);
    return () => document.removeEventListener('keydown', on);
  }, []);

  const hst = history.current;

  return (
    <div ref={root} className="app-wash min-h-dvh lg:h-dvh flex flex-col gap-3 p-3 sm:p-4 text-gray-900 dark:text-gray-100 lg:overflow-hidden">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Button variant="ghost" icon="chevronLeft" onClick={onExit}>One UI demo</Button>
        <div className="flex items-center gap-3 min-w-0 flex-1 basis-64">
          <span className="w-10 h-10 shrink-0 rounded-xl bg-linear-to-br from-blue-400 to-blue-600 text-on-accent flex items-center justify-center shadow-md shadow-blue-500/20">
            <Icon icon="hammer" size={20} />
          </span>
          <div className="min-w-0">
            <h1 className="text-base font-semibold text-gray-900 dark:text-white leading-tight truncate">Page builder</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Drag elements onto the page, then take the code or the file</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" icon="rollback" iconOnly onClick={undo} disabled={!hst.past.length}>Undo (Ctrl+Z)</Button>
          <Button variant="secondary" icon="refresh" iconOnly onClick={redo} disabled={!hst.future.length}>Redo (Ctrl+Y)</Button>
          <Button variant="secondary" icon="upload" onClick={() => setDialog('import')}>Import</Button>
          <Button variant="secondary" icon="file" onClick={() => setDialog('code')}>Code</Button>
          <Button variant="outline" icon="external" onClick={preview}>Preview</Button>
          <Button icon="download" onClick={save}>Download</Button>
          <Button variant="secondary" icon="help" iconOnly onClick={() => setDialog('help')}>Linking your backend</Button>
          {theme && <AppearanceMenu {...theme} />}
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          value={page.id}
          onChange={(id) => { setPageId(id); setSel(null); }}
          items={project.pages.map((p) => ({ id: p.id, label: p.title || 'Untitled' }))}
        />
        <Button variant="secondary" size="xs" icon="plus" onClick={() => setDialog('page')}>Page</Button>
        <div className="flex-1" />
        <Segmented
          value={device}
          onChange={setDevice}
          items={[{ id: 'desktop', label: 'Desktop' }, { id: 'tablet', label: 'Tablet' }, { id: 'phone', label: 'Phone' }]}
        />
      </div>

      {report && (
        <Notice tone={report.tone} title={report.title} onClose={() => setReport(null)}>
          <ul className="list-disc pl-4 space-y-0.5">{report.lines.map((l) => <li key={l}>{l}</li>)}</ul>
        </Notice>
      )}

      <div className="grid gap-3 lg:flex-1 lg:min-h-0 lg:grid-cols-[12.5rem_minmax(0,1fr)_18rem]">
        <Palette drag={drag} onAdd={(type) => addBlock(type)} />
        <div className="h-[75vh] lg:h-auto min-h-0">
          <Canvas
            project={project}
            pageId={page.id}
            selected={sel}
            device={device}
            drag={drag}
            onSelect={setSel}
            onPage={(id) => { setPageId(id); setSel(null); }}
            onDrop={onDrop}
            onKey={(e) => keys.current(e)}
            onMenu={openMenu}
          />
        </div>
        <div className="space-y-3 lg:overflow-y-auto scrollbar-thin lg:pr-0.5">
          {where ? (
            <BlockPanel
              block={where.block}
              pages={project.pages}
              onProp={setProp}
              onParent={where.parent ? () => setSel(where.parent.id) : null}
              onUp={() => moveBy(-1)}
              onDown={() => moveBy(1)}
              onCopy={() => duplicate()}
              onDelete={() => remove()}
            />
          ) : sel === '@user' && project.top === 'user' ? (
            <UserPanel
              project={project}
              onUser={setUser}
              onItems={setEntries}
              onAdd={addEntry}
              onApp={() => setSel('@app')}
            />
          ) : (
            <Fragment>
              {sel !== '@app' && (
                <p className="px-1 text-xs text-gray-500 dark:text-gray-400">Click something on the page to change it, or right-click it for more. The title bar holds the app’s own settings.</p>
              )}
              {sel === '@app' && <AppPanel project={project} onApp={setApp} onUser={() => setSel('@user')} onRestart={() => setDialog('restart')} />}
              <PagePanel
                project={project}
                page={page}
                onPage={setPage}
                onLeft={() => shiftPage(-1)}
                onRight={() => shiftPage(1)}
                onCopy={copyPage}
                onDelete={() => setDialog('delete-page')}
              />
              {sel !== '@app' && <AppPanel project={project} onApp={setApp} onUser={() => setSel('@user')} onRestart={() => setDialog('restart')} />}
            </Fragment>
          )}
        </div>
      </div>

      <ContextMenu menu={menu} onClose={() => setMenu(null)} />
      <CodeDialog open={dialog === 'code'} onClose={() => setDialog(null)} project={project} pageId={page.id} />
      <NewPageDialog open={dialog === 'page'} onClose={() => setDialog(null)} onAdd={addPage} />
      <HelpDialog open={dialog === 'help'} onClose={() => setDialog(null)} />
      <ImportDialog open={dialog === 'import'} onClose={() => setDialog(null)} onImport={importText} />
      <Modal
        isOpen={dialog === 'delete-page'}
        onClose={() => setDialog(null)}
        title={`Delete “${page.title}”?`}
        size="sm"
        message="The page and everything on it go. Undo (Ctrl+Z) brings them back."
        onConfirm={deletePage}
        confirmLabel="Delete"
        confirmVariant="danger"
        confirmIcon="trash"
      />
      <Modal
        isOpen={dialog === 'restart'}
        onClose={() => setDialog(null)}
        title="Start again from the sample?"
        size="sm"
        message="Every page you made is replaced by the sample shop. Download the app first to keep it; Undo (Ctrl+Z) also brings it back."
        onConfirm={restart}
        confirmLabel="Start again"
        confirmVariant="danger"
        confirmIcon="rollback"
      />
      <Toaster />
    </div>
  );
};

export default Builder;
