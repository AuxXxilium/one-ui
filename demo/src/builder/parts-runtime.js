// What One UI's cards, pictures and dialogs need at run time, with no build
// step: the lines of the maps and of the mainboard, tabs, dialogs and their
// steps, values that are copied or covered, and what the server answers.
const all = (sel, root) => Array.from(root.querySelectorAll(sel));
const svgEl = (doc, tag, attrs) => {
    const e = doc.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
    return e;
};
const f1 = (n) => n.toFixed(1);

// ------------------------------------------------------------ lines

// A way map (data-way-links: [{ from, to, state }]): from the right edge of
// a point to the left edge of the next one's picture, as they stand.
const WIRE = {
    ok: 'text-green-600', warning: 'text-amber-500', error: 'text-red-500', busy: 'text-blue-500', off: 'text-gray-400 dark:text-gray-500',
};
function drawWays(map) {
    const o = map.getBoundingClientRect();
    if (!o.width) return;
    const points = all('[data-point]', map);
    const at = (id) => points.find((p) => p.dataset.point === id);
    map.querySelector(':scope > svg').replaceChildren(...JSON.parse(map.dataset.wayLinks).flatMap((l) => {
        const a = at(l.from);
        const b = at(l.to);
        if (!a || !b) return [];
        const g = a.querySelector('[data-glyph]').getBoundingClientRect();
        const w = a.querySelector('[data-words]').getBoundingClientRect();
        const t = b.querySelector('[data-glyph]').getBoundingClientRect();
        const x1 = (w.left >= g.right - 1 && w.width ? w.right + 6 : g.right) - o.left;
        const y1 = g.top + g.height / 2 - o.top;
        const x2 = t.left - o.left;
        const y2 = t.top + t.height / 2 - o.top;
        const m = (x1 + x2) / 2;
        return [svgEl(map.ownerDocument, 'path', {
            d: `M${f1(x1)} ${f1(y1)}C${f1(m)} ${f1(y1)} ${f1(m)} ${f1(y2)} ${f1(x2)} ${f1(y2)}`,
            stroke: 'currentColor', 'stroke-width': 2, 'stroke-dasharray': l.state === 'off' ? '5 5' : null, class: WIRE[l.state] || WIRE.off,
        })];
    }));
}

// The mainboard: a stub from each name, the names of one place gathered on
// an upright line, and from it one line to the place in the drawing (in its
// own 120 x 120).
const PLACES = { cpu: [49.5, 36], igpu: [49.5, 43], port: [20, 98], slot: [38, 69.5], nvme: [38, 82.5], ram: [93, 38], sata: [77, 107] };
function drawBoard(box) {
    const b = box.getBoundingClientRect();
    const p = box.querySelector('[data-board-pic]').getBoundingClientRect();
    if (!b.width || !p.width) return;
    const groups = {};
    for (const n of all('[data-board-at]', box)) {
        const r = n.getBoundingClientRect();
        const left = r.left < p.left;
        const g = groups[n.dataset.boardAt] || (groups[n.dataset.boardAt] = { left, rows: [] });
        g.rows.push({ x: (left ? r.right + 6 : r.left - 6) - b.left, y: r.top + 10 - b.top });
    }
    const doc = box.ownerDocument;
    box.querySelector('[data-board-lines]').replaceChildren(...Object.entries(groups).map(([at, { left, rows }]) => {
        const x = left ? p.left - b.left - 4 : p.right - b.left + 4;
        const ys = rows.map((r) => r.y);
        const top = Math.min(...ys);
        const foot = Math.max(...ys);
        const tx = p.left - b.left + (PLACES[at][0] / 120) * p.width;
        const ty = p.top - b.top + (PLACES[at][1] / 120) * p.height;
        const from = Math.min(foot, Math.max(top, ty));
        const g = svgEl(doc, 'g', {});
        g.append(
            svgEl(doc, 'path', {
                opacity: 0.75,
                d: `${rows.map((r) => `M${f1(r.x)} ${f1(r.y)}H${f1(x)}`).join('')}${foot > top ? `M${f1(x)} ${f1(top)}V${f1(foot)}` : ''}M${f1(x)} ${f1(from)}L${f1(tx)} ${f1(ty)}`,
            }),
            svgEl(doc, 'circle', { cx: f1(tx), cy: f1(ty), r: 3, fill: 'currentColor', stroke: 'none' }),
        );
        return g;
    }));
}

export function drawLines(root) {
    all('[data-way-links]', root).forEach(drawWays);
    all('[data-board-wide]', root).forEach(drawBoard);
}

// ------------------------------------------------------------ menus

// What an open menu or bell shows, on the screen whole: under its button,
// its right edge at the button's, moved in where the screen ends, above it
// where there is no room below. Fixed, so no card cuts it off.
const MENUS = 'details.oui-more[open], details.oui-bell[open]';
export function placeMenus(doc) {
    for (const m of all(MENUS, doc)) {
        const s = m.querySelector('summary').getBoundingClientRect();
        const p = m.querySelector('.oui-menu-panel');
        const { innerWidth: w, innerHeight: h } = doc.defaultView;
        Object.assign(p.style, { position: 'fixed', inset: '0 auto auto 0', margin: '0', maxHeight: `${h - 16}px`, overflowY: 'auto' });
        // Where 0, 0 is: a box with a filter around it (glass) moves it.
        const o = p.getBoundingClientRect();
        const x = Math.max(8, Math.min(w - 8 - o.width, s.right - o.width));
        const below = s.bottom + 6 + o.height <= h - 8 || s.top < h - s.bottom;
        const y = below ? Math.min(s.bottom + 6, Math.max(8, h - 8 - o.height)) : Math.max(8, s.top - 6 - o.height);
        p.style.left = `${x - o.left}px`;
        p.style.top = `${y - o.top}px`;
    }
}

// ------------------------------------------------------------ tabs

// The tab opened, its panel shown and the others beside it hidden.
export function openTab(tab) {
    const list = tab.closest('[role="tablist"]');
    const doc = tab.ownerDocument;
    const tabs = all('[role="tab"]', list);
    tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        if (on) t.removeAttribute('tabindex'); else t.tabIndex = -1;
        const panel = doc.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
    });
    if (list.hasAttribute('data-part-steps')) showStep(list, tabs, tabs.indexOf(tab));
    drawLines(doc);
}

// A dialog in steps: those done are marked, Back from the second on, the
// button that sends only at the last.
function showStep(list, tabs, at) {
    const form = list.closest('form');
    const last = at >= tabs.length - 1;
    tabs.forEach((t, i) => t.toggleAttribute('data-done', i < at));
    form.querySelector('[data-step-back]').hidden = at === 0;
    form.querySelector('[data-step-next]').hidden = last;
    form.querySelector('button[type="submit"]').hidden = !last;
    for (const n of all('[data-entered]', form)) {
        const f = form.elements[n.dataset.entered];
        const box = f && f.type === 'checkbox';
        const one = f && f.value !== undefined && !box ? f.value : '';
        // A choice by its name, not by the value the server gets.
        const radio = one && f.length && !f.options ? Array.from(f).find((r) => r.checked).closest('label') : null;
        const chosen = f && f.selectedOptions ? f.selectedOptions[0] && f.selectedOptions[0].textContent
            : radio ? (radio.querySelector('.font-semibold') || radio).textContent.trim() : null;
        n.textContent = box ? (f.checked ? '✓' : '—') : chosen || one || '—';
    }
}

// ------------------------------------------------------------ the server

const pick = (data, path) => (path === '.' ? data : path.split('.').reduce((v, k) => (v == null ? v : v[k]), data));
const words = (v) => (v == null ? '—' : typeof v === 'number' ? v.toLocaleString() : String(v));
const CORNER = { ok: 'ok', warning: 'warn', error: 'error', busy: 'busy', unknown: 'warn', quiet: 'stop' };

// A part filled with what was answered: each value by its field (data-key),
// a ring by its own (data-ring), the state of a page's head by "state".
function fillPart(part, data) {
    if (data == null) return;
    for (const n of all('[data-key]', part)) {
        const v = pick(data, n.dataset.key);
        if (v !== undefined) n.textContent = v === null && /^(finding|so)$/.test(n.dataset.key) ? '' : words(v);
    }
    for (const n of all('[data-ring]', part)) {
        const v = Number(pick(data, n.dataset.ring));
        const arc = all('circle', n)[1];
        if (pick(data, n.dataset.ring) == null || Number.isNaN(v) || !arc) continue;
        const pct = Math.max(0, Math.min(100, v));
        arc.setAttribute('stroke-dashoffset', String(Number(arc.getAttribute('stroke-dasharray')) * (1 - pct / 100)));
        arc.classList.remove('text-blue-500', 'text-amber-500', 'text-red-500');
        arc.classList.add(pct >= 95 ? 'text-red-500' : pct >= 85 ? 'text-amber-500' : 'text-blue-500');
        const text = n.querySelector('svg + span');
        if (text) (text.firstElementChild || text).textContent = `${Math.round(v)}%`;
    }
    const looks = all('[data-look]', part);
    if (looks.length && CORNER[data.state]) {
        part.dataset.ouiState = CORNER[data.state];
        if (looks.length > 1) looks.forEach((n) => { n.hidden = n.dataset.look !== data.state; });
    }
}

// ------------------------------------------------------------ the page

async function copy(text, doc) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        // No clipboard over plain http: the old way.
        const t = doc.createElement('textarea');
        t.value = text;
        t.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        doc.body.append(t);
        t.select();
        const ok = doc.execCommand('copy');
        t.remove();
        return ok;
    }
}

export function watchParts(doc) {
    const close = (d) => { if (d) d.close(); };
    doc.addEventListener('click', async (e) => {
        const on = (sel) => e.target.closest(sel);
        // A menu closes on a click beside it, and once an entry is picked.
        for (const m of all(MENUS, doc)) {
            if (!m.contains(e.target) || on('.oui-menu-panel [role="menuitem"], .oui-menu-panel [data-goto]')) m.open = false;
        }
        const tab = on('[data-part-tabs] [role="tab"]');
        if (tab) { openTab(tab); return; }
        const opens = on('[data-open-dialog]');
        if (opens) {
            const name = opens.dataset.openDialog;
            const same = (root) => root && all('dialog[data-dialog]', root).find((d) => d.dataset.dialog === name);
            const d = same(opens.closest('[data-page]')) || same(doc);
            if (!d || d.open) return;
            const first = d.querySelector('[data-part-steps] [role="tab"]');
            if (first) openTab(first);
            d.showModal();
            drawLines(d);
            return;
        }
        const dialog = on('dialog[data-dialog]');
        if (dialog && (on('[data-dialog-close]') || e.target === dialog)) { close(dialog); return; }
        // The steps: Next once what is asked here is filled in; a step done
        // can be gone back to.
        const steps = dialog && dialog.querySelector('[data-part-steps]');
        if (steps) {
            const tabs = all('[role="tab"]', steps);
            const at = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
            const to = on('[data-step-next]') ? at + 1 : on('[data-step-back]') ? at - 1
                : on('[data-step-to]') ? Number(on('[data-step-to]').dataset.stepTo) - 1 : tabs.indexOf(on('[role="tab"]'));
            if (tabs[to] && (to < at || to === at + 1)) {
                const here = doc.getElementById(tabs[at].getAttribute('aria-controls'));
                if (to < at || all('input, select, textarea', here).every((f) => f.reportValidity())) openTab(tabs[to]);
                return;
            }
        }
        const copies = on('[data-copy]');
        if (copies) {
            const box = copies.closest('[data-copied]');
            const says = box.querySelector('[aria-live]');
            const ok = await copy(copies.dataset.copy, doc);
            says.textContent = ok ? box.dataset.copied : box.dataset.copyFailed;
            says.classList.remove('sr-only', 'opacity-0');
            setTimeout(() => { says.textContent = ''; }, 2000);
            return;
        }
        const eye = on('[data-secret] button');
        if (eye) {
            const box = eye.closest('[data-secret]');
            const shown = box.dataset.secret !== 'shown';
            box.dataset.secret = shown ? 'shown' : 'hidden';
            box.firstElementChild.textContent = shown ? box.dataset.value : '••••••••';
            eye.setAttribute('aria-pressed', String(shown));
            eye.title = shown ? box.dataset.hide : box.dataset.show;
            eye.setAttribute('aria-label', [eye.title, box.dataset.what].filter(Boolean).join(': '));
        }
    });
    doc.addEventListener('keydown', (e) => {
        const tab = e.target.closest && e.target.closest('[data-part-tabs] [role="tab"]');
        const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (tab && by) {
            const tabs = all('[role="tab"]', tab.closest('[role="tablist"]'));
            const next = tabs[(tabs.indexOf(tab) + by + tabs.length) % tabs.length];
            e.preventDefault();
            openTab(next);
            next.focus();
        } else if (e.key === 'Escape') {
            for (const m of all(MENUS, doc)) m.open = false;
        } else if (e.key === 'Enter' && e.target.matches('dialog input') && e.target.form) {
            // Enter in a step goes on, it does not send what is not asked yet.
            const next = e.target.form.querySelector('[data-step-next]');
            if (next && !next.hidden) { e.preventDefault(); next.click(); }
        }
    });
    // An open menu is put in its place; what was new in a bell has been seen.
    doc.addEventListener('toggle', (e) => {
        if (!e.target.matches(MENUS)) return;
        placeMenus(doc);
        const n = e.target.matches('.oui-bell') && e.target.querySelector('[data-new]');
        if (n) n.remove();
    }, true);
    const follow = () => placeMenus(doc);
    doc.addEventListener('scroll', follow, true);
    window.addEventListener('resize', follow);
    // The page's own script tells what was answered and what was sent.
    doc.addEventListener('oui-fill', (e) => fillPart(e.target, e.detail));
    doc.addEventListener('oui-sent', (e) => close(e.target.closest('dialog[data-dialog]')));

    const again = new ResizeObserver(() => requestAnimationFrame(() => drawLines(doc)));
    for (const n of all('[data-way-links], [data-board-wide]', doc)) again.observe(n);
    drawLines(doc);
}
