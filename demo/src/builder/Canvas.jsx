import { h } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { canvasMarkup, bodyClass, PLAIN_CSS } from './generate';
import { BLOCKS, accepts } from './blocks';
import { drawLines, openTab, placeMenus } from './parts-runtime';
import { applyAccent } from '../../../src/theme';

// The page being built, drawn in a frame of its own with the plain stylesheet
// and theme script, exactly as the downloaded file draws it. The frame is
// only a picture to point at: a click picks the block under it, a drag moves
// it, and the page's own buttons, links and fields do nothing here.
//
// Drags come from two places: the palette beside the frame (a new block),
// with the browser's drag and drop, and the frame itself (a block moved),
// followed with the pointer. `drag` holds the one in progress, shared with
// the palette, as { type } or { id, type }.

// What the frame adds for editing: the outlines, the empty slots and the line
// that shows where a drop would land.
const EDIT_CSS = `
html { scrollbar-width: thin; }
body { -webkit-user-select: none; user-select: none; }
.is-moving, .is-moving * { cursor: grabbing !important; }
[data-bid] { cursor: default; }
[data-bid]:not([data-bid="@app"]):hover { outline: 1px dashed rgb(var(--accent-500) / 0.7); outline-offset: 2px; }
[data-bid].is-picked, [data-bid].is-picked:hover { outline: 2px solid rgb(var(--accent-500)); outline-offset: 2px; }
.is-dragged { opacity: 0.35; }
[data-bid] input, [data-bid] select, [data-bid] textarea, [data-bid] summary,
[data-bid] button:not([data-bid]), [data-bid] a:not([data-bid]):not([data-page-id]) { pointer-events: none; }
[data-slot]:empty {
  display: flex; align-items: center; justify-content: center; min-height: 3.5rem;
  border: 2px dashed rgb(161 161 170 / 0.45); border-radius: 0.75rem;
}
[data-slot]:empty::before { content: attr(data-empty); font-size: 0.75rem; color: var(--oui-muted); padding: 0 0.5rem; text-align: center; }
[data-slot="@root"]:empty { min-height: 14rem; }
[data-slot][hidden] { display: none !important; }
.oui-optional:empty, body:not(.is-dragging) .oui-part :has(> .oui-optional:only-child:empty) { display: none; }
[data-bid] button[data-tab-for] { pointer-events: auto; cursor: pointer; }
[data-bid] button.oui-col-row, [data-bid] button.oui-back-btn { pointer-events: auto; }
.is-dragging .oui-optional:empty { display: flex; min-height: 2rem; min-width: 6rem; }
.is-drop-target:empty { border-color: rgb(var(--accent-500)); background: rgb(var(--accent-500) / 0.08); }
#drop-line { position: fixed; z-index: 1000; display: none; pointer-events: none; border-radius: 2px; background: rgb(var(--accent-500)); box-shadow: 0 0 0 2px rgb(var(--accent-500) / 0.25); }
#sel-tag {
  position: fixed; z-index: 1000; display: none; pointer-events: none; padding: 2px 6px; border-radius: 4px;
  font: 600 11px/16px ui-sans-serif, system-ui, sans-serif; color: rgb(var(--accent-on)); background: rgb(var(--accent-500));
}
`;

// No script of the page's runs in the frame: a project opened from a file can
// hold HTML of its own, and here it is only to be seen. The builder reaches
// in from outside, and copies the app's look onto the frame itself.
//
// What keeps scripts out is the frame's own Content-Security-Policy, not the
// sandbox: Safari skips every listener on a document whose frame may run no
// scripts, also the builder's, so the sandbox allows them and the policy
// allows none (no <script>, no onerror="…", no javascript: address), nor a
// frame inside, whose document would not be under it. The page's markup goes
// in without <meta> and <base>, so it can't take the frame elsewhere either.
// The sandbox still keeps the page from opening windows or leaving the
// builder. Preview and the file show the page's HTML as written.
const CSP = "script-src 'none'; object-src 'none'; frame-src 'none'; child-src 'none'; base-uri 'none'; form-action 'none'";
const FRAME = `<!DOCTYPE html><html lang="en"><head><meta http-equiv="Content-Security-Policy" content="${CSP}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${PLAIN_CSS}</style><style>${EDIT_CSS}</style></head><body class="oui-app"></body></html>`;

// The widths the page can be seen at. The desktop is at least this wide, and
// shrunk to fit a narrower canvas, so it is never drawn as a phone.
const DESKTOP_MIN = 1080;
export const DEVICES = { desktop: null, tablet: 820, phone: 390 };

// Whether a slot lays its blocks out side by side.
const isRow = (slot) => {
  const cs = slot.ownerDocument.defaultView.getComputedStyle(slot);
  if (cs.display.endsWith('flex')) return !cs.flexDirection.startsWith('column');
  if (cs.display.endsWith('grid')) return cs.gridTemplateColumns.split(' ').length > 1;
  return false;
};

// The elements that show one of their blocks at a time, by the row of
// buttons they draw.
const TABBED = ['tabs', 'tabcard', 'sidetabs', 'stepdialog'].map((t) => `[data-type="${t}"]`).join(', ');

// How near the edge of a block that holds others a drop goes beside it.
const EDGE = 12;

// Where a drop at x, y would land: the slot, the index in it, and the block
// the line is drawn against. Null where nothing can go.
const dropAt = (doc, x, y, drag) => {
  const hit = doc.elementFromPoint(x, y);
  if (!hit) return null;
  if (drag.id && hit.closest(`[data-bid="${drag.id}"]`)) return null;
  let slot = hit.closest('[data-slot]');
  // In the page's margins, outside every slot: the page itself.
  if (!slot && hit.closest('.oui-main')) slot = doc.querySelector('[data-slot="@root"]');
  let anchor = null;
  // Close to the top or foot of a block that holds others (columns, a
  // card): before or after that block rather than in it, so what is in it
  // can be taken out again.
  while (slot && slot.dataset.slot !== '@root') {
    const owner = doc.querySelector(`[data-bid="${slot.dataset.slot.split(':')[0]}"]`);
    if (!owner) break;
    const r = owner.getBoundingClientRect();
    if (y - r.top >= EDGE && r.bottom - y >= EDGE) break;
    anchor = owner;
    slot = owner.parentElement && owner.parentElement.closest('[data-slot]');
  }
  // A slot that does not take this kind of block (a header's buttons, say):
  // go out to the slot around the block it belongs to.
  while (slot) {
    const key = slot.dataset.slot;
    const [ownerId, name] = key === '@root' ? [null, null] : key.split(':');
    const owner = ownerId && doc.querySelector(`[data-bid="${ownerId}"]`);
    if (!owner || accepts(owner.dataset.type, name, drag.type)) break;
    anchor = owner;
    slot = owner.parentElement && owner.parentElement.closest('[data-slot]');
  }
  if (!slot) return null;
  // A tab goes only in page tabs, never on the page itself.
  if (slot.dataset.slot === '@root' && !accepts(null, 'root', drag.type)) return null;

  const kids = Array.from(slot.children).filter((k) => k.dataset.bid);
  if (!kids.length) return { key: slot.dataset.slot, index: 0, slot };
  const row = isRow(slot);
  let best = anchor;
  if (!best) {
    let far = Infinity;
    for (const k of kids) {
      const r = k.getBoundingClientRect();
      const d = Math.max(r.left - x, 0, x - r.right) + 4 * Math.max(r.top - y, 0, y - r.bottom);
      if (d < far) { far = d; best = k; }
    }
  }
  const r = best.getBoundingClientRect();
  const across = row && y >= r.top && y <= r.bottom;
  const before = across ? x < r.left + r.width / 2 : y < r.top + r.height / 2;
  return { key: slot.dataset.slot, index: kids.indexOf(best) + (before ? 0 : 1), slot, best, before, across, kids };
};

// The line between two blocks, half way across the gap when there is one.
const drawLine = (doc, spot) => {
  const line = doc.getElementById('drop-line');
  doc.querySelectorAll('.is-drop-target').forEach((n) => n.classList.remove('is-drop-target'));
  if (!spot) { line.style.display = 'none'; return; }
  if (!spot.best) {
    spot.slot.classList.add('is-drop-target');
    line.style.display = 'none';
    return;
  }
  const r = spot.best.getBoundingClientRect();
  const i = spot.kids.indexOf(spot.best);
  const other = spot.kids[spot.before ? i - 1 : i + 1];
  const o = other && other.getBoundingClientRect();
  const s = line.style;
  if (spot.across) {
    const edge = spot.before ? r.left : r.right;
    const mid = o && Math.abs(o.top - r.top) < r.height ? (edge + (spot.before ? o.right : o.left)) / 2 : edge + (spot.before ? -4 : 4);
    Object.assign(s, { display: 'block', left: `${mid - 1.5}px`, top: `${r.top}px`, width: '3px', height: `${r.height}px` });
  } else {
    const edge = spot.before ? r.top : r.bottom;
    const mid = o && (spot.before ? o.bottom <= r.top : o.top >= r.bottom) ? (edge + (spot.before ? o.bottom : o.top)) / 2 : edge + (spot.before ? -4 : 4);
    Object.assign(s, { display: 'block', left: `${r.left}px`, top: `${mid - 1.5}px`, width: `${r.width}px`, height: '3px' });
  }
};

// Column shells on the canvas, where no script of the page runs: laid out
// from out here as the file's script lays them out (by the shell's width:
// one column at a time when narrow, the sections as glyphs alone on a
// tablet). Narrow, the level shown is the one holding the picked block, or
// the one a row or a back button on the canvas went to. Of the column views
// beside each other, the one holding the picked block shows, or the one a
// row opened, or the one a marked row opens, or the first. `state` keeps
// that per shell: { view, panes: { slot: pane id } }.
const levelOf = (n) => (n.closest('.oui-cols-side') ? 'side' : n.closest('.oui-cols-list') ? 'list' : n.closest('.oui-cols-main') ? 'main' : null);
const layoutCols = (doc, picked, state) => {
  doc.querySelectorAll('[data-type="colshell"]').forEach((shell) => {
    const id = shell.dataset.bid;
    const st = state[id] || (state[id] = { view: null, panes: {} });
    const side = shell.querySelector(':scope > .oui-cols-side');
    const top = side ? 'side' : 'list';
    const marked = Array.from(shell.querySelectorAll('.oui-col-row.is-selected[data-opens]')).map((r) => r.dataset.opens);
    // Only a block newly picked moves the canvas to it: a click on a row
    // picks its list, and must not undo where the row went.
    const pid = picked ? picked.dataset.bid : null;
    const fresh = pid !== st.picked;
    st.picked = pid;
    const groups = new Set(Array.from(shell.querySelectorAll('[data-type="colpane"]')).map((p) => p.parentNode));
    groups.forEach((parent) => {
      const panes = Array.from(parent.children).filter((p) => p.dataset.type === 'colpane');
      const key = parent.dataset.slot;
      const mine = picked && panes.find((p) => p.contains(picked));
      if (mine && fresh) st.panes[key] = mine.dataset.bid;
      const want = panes.find((p) => p.dataset.bid === st.panes[key]) || panes.find((p) => marked.includes(p.dataset.pane)) || panes[0];
      panes.forEach((p) => { p.hidden = p !== want; });
    });
    const at = picked && picked !== shell && shell.contains(picked) && levelOf(picked);
    if (at && fresh) st.view = at;
    const view = st.view === 'side' && !side ? top : st.view || top;
    const w = shell.getBoundingClientRect().width;
    const narrow = w < (Number(shell.dataset.narrowBelow) || 768);
    shell.dataset.narrow = narrow ? '1' : '0';
    shell.dataset.view = narrow ? view : 'all';
    if (side) side.classList.toggle('is-rail', !narrow && w < (Number(shell.dataset.railBelow) || 0));
  });
};

// A row or a back button of a shell clicked on the canvas: the view the row
// opens, and narrow, the level it goes to. True when it was one.
const colsClick = (doc, target, state, selected) => {
  const shell = target.closest('[data-type="colshell"]');
  if (!shell) return false;
  const st = state[shell.dataset.bid] || (state[shell.dataset.bid] = { view: null, panes: {} });
  const narrow = shell.dataset.narrow === '1';
  const back = target.closest('[data-cols-back]');
  if (back) {
    st.view = back.dataset.colsBack;
    st.picked = selected;
    return true;
  }
  const row = target.closest('.oui-col-row');
  if (!row) return false;
  st.picked = row.closest('[data-bid]').dataset.bid;
  const name = row.dataset.opens;
  const pane = name && Array.from(shell.querySelectorAll('[data-type="colpane"]')).find((p) => p.dataset.pane === name);
  if (pane) st.panes[pane.parentNode.dataset.slot] = pane.dataset.bid;
  const level = levelOf(row);
  if (narrow && level !== 'main') st.view = level === 'side' ? 'list' : 'main';
  return true;
};

const Canvas = ({ project, pageId, selected, device, drag, onSelect, onPage, onDrop, onKey, onMenu }) => {
  const wrap = useRef(null);
  const frame = useRef(null);
  const [doc, setDoc] = useState(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const latest = useRef({});
  // The tab each page tabs block shows on the canvas, by the tabs' id.
  const openTabs = useRef({});
  // What each column shell shows on the canvas (layoutCols), by its id.
  const openCols = useRef({});
  latest.current = { onSelect, onPage, onDrop, onKey, onMenu, selected };

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  // The name of the picked block, over its top left corner.
  const placeTag = (d) => {
    const tag = d.getElementById('sel-tag');
    const id = latest.current.selected;
    const node = id && id !== '@app' && d.querySelector(`[data-bid="${id}"]`);
    if (!tag) return;
    if (!node) { tag.style.display = 'none'; return; }
    const r = node.getBoundingClientRect();
    // Out of sight, as in a column of a shell not shown on a phone.
    if (!r.width && !r.height) { tag.style.display = 'none'; return; }
    tag.textContent = id === '@user' ? 'User menu' : (BLOCKS[node.dataset.type] || {}).label || '';
    Object.assign(tag.style, { display: 'block', left: `${Math.max(0, r.left - 2)}px`, top: `${Math.max(0, r.top - 22)}px` });
  };

  // Everything the frame listens to, set up once it has loaded.
  const onLoad = () => {
    const d = frame.current.contentDocument;
    let spot = null;
    const clear = () => {
      drag.current = null;
      spot = null;
      drawLine(d, null);
      d.body.classList.remove('is-dragging');
      d.querySelectorAll('.is-dragged').forEach((n) => n.classList.remove('is-dragged'));
    };

    // Nothing in the page does what it would in the file.
    d.addEventListener('click', (e) => {
      e.preventDefault();
      if (moved) return;
      const link = e.target.closest('[data-page-id]');
      if (link) { latest.current.onPage(link.dataset.pageId); return; }
      // A tab of page tabs picks that tab, and shows it.
      const tab = e.target.closest('[data-tab-for]');
      if (tab) { latest.current.onSelect(tab.dataset.tabFor); return; }
      // A row or a back button of a column shell goes where it would go in
      // the file, and picks the block it is in.
      if (colsClick(d, e.target, openCols.current, latest.current.selected)) {
        const back = e.target.closest('[data-cols-back]');
        const sel = back ? latest.current.selected : e.target.closest('[data-bid]').dataset.bid;
        layoutCols(d, sel && d.querySelector(`[data-bid="${sel}"]`), openCols.current);
        if (back) return;
      }
      const b = e.target.closest('[data-bid]');
      latest.current.onSelect(b ? b.dataset.bid : null);
    }, true);
    d.addEventListener('submit', (e) => e.preventDefault(), true);
    // The builder's own menu in place of the browser's, at the same spot in
    // the window: the frame may be drawn smaller than it is.
    d.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (press && press.moving) return;
      const r = frame.current.getBoundingClientRect();
      const k = r.width / frame.current.offsetWidth || 1;
      const b = e.target.closest('[data-bid]');
      latest.current.onMenu({ id: b ? b.dataset.bid : null, x: r.left + e.clientX * k, y: r.top + e.clientY * k });
    });
    d.addEventListener('keydown', (e) => latest.current.onKey(e));
    d.addEventListener('scroll', () => { placeTag(d); placeMenus(d); }, true);

    // Moving a block on the page: followed with the pointer rather than the
    // browser's drag and drop, which a frame like this one does not start
    // reliably. Pressed and moved a few pixels is a move; pressed and let go
    // is a click, which picks it.
    let press = null;
    let moved = false;
    d.addEventListener('dragstart', (e) => e.preventDefault());
    d.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      const b = e.target.closest('[data-bid]');
      // The app's own parts (the title bar, the user menu) stay where they are.
      if (!b || b.dataset.bid.startsWith('@')) return;
      press = { el: b, id: b.dataset.bid, type: b.dataset.type, x: e.clientX, y: e.clientY, moving: false };
    });
    d.addEventListener('pointermove', (e) => {
      if (!press) return;
      if (!press.moving) {
        if (Math.hypot(e.clientX - press.x, e.clientY - press.y) < 6) return;
        press.moving = true;
        drag.current = { id: press.id, type: press.type };
        latest.current.onSelect(press.id);
        press.el.classList.add('is-dragged');
        d.body.classList.add('is-dragging', 'is-moving');
        try { press.el.setPointerCapture(e.pointerId); } catch (err) { /* moves still arrive while over the frame */ }
      }
      // Near the top or foot of the page, it scrolls along.
      const view = d.defaultView;
      const scroller = d.querySelector('.oui-main');
      const by = e.clientY < 40 ? -14 : e.clientY > view.innerHeight - 40 ? 14 : 0;
      if (by) {
        if (scroller && scroller.scrollHeight > scroller.clientHeight) scroller.scrollTop += by;
        else view.scrollBy(0, by);
      }
      spot = dropAt(d, e.clientX, e.clientY, drag.current);
      drawLine(d, spot);
    });
    const letGo = (e) => {
      if (!press) return;
      const p = press;
      press = null;
      if (!p.moving) return;
      const where = e.type === 'pointerup' ? spot : null;
      clear();
      d.body.classList.remove('is-moving');
      // The click that follows the release is not a pick.
      moved = true;
      setTimeout(() => { moved = false; }, 0);
      if (where) latest.current.onDrop({ id: p.id, type: p.type }, where.key, where.index);
    };
    d.addEventListener('pointerup', letGo);
    d.addEventListener('pointercancel', letGo);

    d.addEventListener('dragover', (e) => {
      if (!drag.current) return;
      spot = dropAt(d, e.clientX, e.clientY, drag.current);
      drawLine(d, spot);
      if (!spot) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = drag.current.id ? 'move' : 'copy';
    });
    d.addEventListener('dragleave', (e) => {
      if (!e.relatedTarget || e.relatedTarget.ownerDocument !== d) { spot = null; drawLine(d, null); }
    });
    d.addEventListener('drop', (e) => {
      e.preventDefault();
      const what = drag.current;
      const where = spot || (what && dropAt(d, e.clientX, e.clientY, what));
      clear();
      if (what && where) latest.current.onDrop(what, where.key, where.index);
    });
    d.addEventListener('dragend', clear);
    d.clearDrag = clear;
    setDoc(d);
  };

  // A drag from the palette starts and ends outside the frame.
  useEffect(() => {
    if (!doc) return undefined;
    const start = () => { if (drag.current) doc.body.classList.add('is-dragging'); };
    const end = () => doc.clearDrag();
    document.addEventListener('dragstart', start);
    document.addEventListener('dragend', end);
    return () => {
      document.removeEventListener('dragstart', start);
      document.removeEventListener('dragend', end);
    };
  }, [doc]);

  // The frame is light or dark, solid or glass as the builder is, so the page
  // can be seen both ways from the appearance menu; its colour is the app's
  // own, the one picked in the app's settings.
  const accent = project.accent;
  useEffect(() => {
    if (!doc) return undefined;
    const src = document.documentElement;
    const sync = () => {
      doc.documentElement.classList.toggle('dark', src.classList.contains('dark'));
      doc.documentElement.classList.toggle('glass', src.classList.contains('glass'));
      doc.documentElement.setAttribute('style', src.getAttribute('style') || '');
      applyAccent(accent, 'blue', doc.documentElement);
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(src, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => mo.disconnect();
  }, [doc, accent]);

  // Drawn again on every change, where it was scrolled to.
  useEffect(() => {
    if (!doc) return;
    const main = doc.querySelector('.oui-main');
    const top = main ? main.scrollTop : 0;
    const pageTop = doc.scrollingElement ? doc.scrollingElement.scrollTop : 0;
    doc.body.className = bodyClass(project);
    // Parsed where nothing in it takes effect, and put in without anything
    // that would act on the frame itself: a <meta http-equiv="refresh">
    // would take the frame to another address, a <base> would change where
    // its addresses lead.
    const parsed = doc.createElement('template');
    parsed.innerHTML = `${canvasMarkup(project, pageId)}<div id="drop-line"></div><div id="sel-tag"></div>`;
    parsed.content.querySelectorAll('meta, base').forEach((n) => n.remove());
    doc.body.replaceChildren(parsed.content);
    const again = doc.querySelector('.oui-main');
    if (again) again.scrollTop = top;
    if (doc.scrollingElement) doc.scrollingElement.scrollTop = pageTop;
  }, [doc, project, pageId]);

  // The picked block's outline and name, and in view when it was picked here
  // or in the inspector.
  useEffect(() => {
    if (!doc) return;
    doc.querySelectorAll('.is-picked').forEach((n) => n.classList.remove('is-picked'));
    const node = selected && doc.querySelector(`[data-bid="${selected}"]`);
    // A menu is shown open while it is picked, to see what is in it.
    doc.querySelectorAll('details[data-bid]:not([data-type="fold"])').forEach((m) => { m.open = m.dataset.bid === selected; });
    // Page tabs show the tab that is picked, or holds what is picked; else
    // the one shown last, else the first.
    doc.querySelectorAll(TABBED).forEach((box) => {
      const own = (sel) => Array.from(box.querySelectorAll(sel)).filter((n) => n.parentElement.closest('[data-bid]') === box);
      const panels = own('[data-type="tab"], [data-type="step"]');
      if (!panels.length) return;
      const mine = node && panels.find((p) => p.contains(node));
      if (mine) openTabs.current[box.dataset.bid] = mine.dataset.bid;
      const want = panels.find((p) => p.dataset.bid === openTabs.current[box.dataset.bid]) || panels[0];
      panels.forEach((p) => { p.hidden = p !== want; });
      own('[data-tab-for]').forEach((b) => {
        const on = b.dataset.tabFor === want.dataset.bid;
        b.setAttribute('aria-selected', String(on));
        if (on && box.dataset.type === 'stepdialog') openTab(b);
      });
    });
    layoutCols(doc, node, openCols.current);
    // The maps' lines, drawn from out here like all that a script does.
    drawLines(doc);
    placeMenus(doc);
    if (node) {
      node.classList.add('is-picked');
      const r = node.getBoundingClientRect();
      const view = doc.defaultView;
      if (r.bottom < 0 || r.top > view.innerHeight) node.scrollIntoView({ block: 'center' });
    }
    placeTag(doc);
  }, [doc, project, pageId, selected, device, box.w]);

  const width = DEVICES[device] || Math.max(box.w, DESKTOP_MIN);
  const scale = box.w ? Math.min(1, box.w / width) : 1;
  const framed = device !== 'desktop';

  return (
    <div ref={wrap} className={`relative h-full w-full overflow-hidden rounded-2xl ${framed ? 'bg-gray-200/50 dark:bg-gray-900/40' : ''}`}>
      <iframe
        ref={frame}
        title="The page being built"
        srcDoc={FRAME}
        sandbox="allow-same-origin allow-scripts"
        onLoad={onLoad}
        className={`absolute top-0 border-0 bg-transparent ${framed ? 'rounded-2xl shadow-xl' : 'rounded-2xl'}`}
        style={{
          width: `${width}px`,
          height: `${box.h / scale}px`,
          left: `${Math.max(0, (box.w - width * scale) / 2)}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      />
    </div>
  );
};

export default Canvas;
