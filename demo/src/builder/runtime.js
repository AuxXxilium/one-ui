// The app's own script, written by the One UI page builder: it shows one page
// at a time, does what the buttons say, sends the forms and fills the page
// with what the server answers. Plain JavaScript with no build step: change
// anything you like.
(() => {
    // ------------------------------------------------------------ the server

    // Where the server is. Every address in the page that starts with "/" is
    // read from here: '' for the server this page itself comes from, or a full
    // address such as 'https://api.example.com'.
    const API_BASE = '';

    // Sent with every request, say a token: { Authorization: 'Bearer …' }.
    const API_HEADERS = {};

    // The buttons of a question asked first (data-confirm), in the app's
    // language.
    const WORDS = { ok: 'OK', cancel: 'Cancel' };

    // Every request goes through here, so this is the one place to change how
    // the app talks to its server. It answers with the parsed JSON, or throws
    // with the server's own message when the answer is not a 2xx.
    async function api(path, method = 'GET', body) {
        let url = /^[a-z]+:/i.test(path) ? path : API_BASE + path;
        const init = { method, headers: { Accept: 'application/json', ...API_HEADERS } };
        if (body !== undefined && method === 'GET') {
            url += (url.includes('?') ? '&' : '?') + new URLSearchParams(body);
        } else if (body !== undefined) {
            init.headers['Content-Type'] = 'application/json';
            init.body = JSON.stringify(body);
        }
        const res = await fetch(url, init);
        const type = res.headers.get('content-type') || '';
        const data = type.includes('json') ? await res.json() : await res.text();
        if (!res.ok) {
            // The server's own words: a JSON { message } or a short text. An
            // error page in HTML is not shown; its status is.
            const text = typeof data === 'string' && !/^\s*</.test(data) && data.trim().slice(0, 200);
            const why = (data && (data.message || data.error)) || text || '';
            throw new Error(why || `${res.status} ${res.statusText}`);
        }
        return data;
    }

    // What the page reads and sends is written on it, in data- attributes:
    //
    //   data-source="/api/stats"   read this address when the page is shown…
    //   data-field="orders.today"  …and show this field of the answer
    //   data-refresh="30"          …and read it again every 30 seconds
    //
    //   a table      takes a list of objects; each <th data-key="…"> is a field
    //   a form       data-source fills its fields by name; data-action="/api/…"
    //                with data-method sends them as JSON when it is submitted
    //   a button     data-action calls the address, data-goto="page" opens a
    //                page, data-toast says something, data-reload reads the
    //                page's data again, data-confirm asks first, data-then
    //                goes to an address once data-action has answered
    //   the user     data-source on the user menu says who is signed in
    //   a corner     data-state-source (with data-state-field and
    //                data-state-refresh) colours a box's status corner,
    //                data-oui-state, from the word the server answers with
    //   a ring       data-ring with data-source: a share, 0 to 1 or a percent
    //   page tabs    switched by one-ui-plain.js; every tab's panel is read
    //                with its page

    // ------------------------------------------------------------ helpers

    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const pick = (data, path) => (path ? path.split('.').reduce((v, k) => (v == null ? v : v[k]), data) : data);
    const shown = (v) => (v == null ? '—' : typeof v === 'number' ? v.toLocaleString() : String(v));
    const make = (tag, cls, text) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined) e.textContent = text;
        return e;
    };

    // The colour of a status word in a badge column: green for done, amber
    // for waiting, red for failed. Add the words your server uses.
    const TONES = {
        success: ['active', 'approved', 'complete', 'completed', 'delivered', 'done', 'enabled', 'ok', 'online', 'paid', 'ready', 'running', 'success', 'yes'],
        warning: ['away', 'busy', 'draft', 'due', 'open', 'pending', 'processing', 'waiting', 'warning'],
        error: ['blocked', 'cancelled', 'canceled', 'declined', 'disabled', 'error', 'failed', 'no', 'offline', 'overdue', 'refunded', 'stopped'],
        info: ['info', 'new', 'shipped', 'updated'],
    };
    const toneOf = (word) => Object.keys(TONES).find((t) => TONES[t].includes(String(word).trim().toLowerCase()));

    // The colour of a status corner (data-state-source): green runs, amber
    // needs a look, red failed, blue is busy, grey stopped. A word that is
    // not here, or a reading that is fine, shows no corner. Add the words
    // your server uses; it may also send ok, warn, error, busy or stop.
    const STATES = {
        ok: ['ok', 'run', 'running', 'active', 'online', 'up', 'enabled', 'on', 'protected', 'healthy'],
        warn: ['warn', 'warning', 'pause', 'paused', 'degraded', 'pending', 'waiting', 'suspended'],
        error: ['error', 'failed', 'fail', 'down', 'offline', 'critical', 'crashed', 'blocked'],
        busy: ['busy', 'start', 'starting', 'stopping', 'restarting', 'updating', 'syncing', 'processing'],
        stop: ['stop', 'stopped', 'off', 'disabled', 'inactive', 'shutoff'],
    };
    const stateOf = (word) => Object.keys(STATES).find((t) => STATES[t].includes(String(word).trim().toLowerCase())) || '';

    // A message at the top of the page that is shown, for what went wrong.
    // A confirmation is a toast; an error stays until it is dealt with.
    function pageError(text) {
        const page = current();
        let box = page.querySelector(':scope > [data-page-error]');
        if (!text) { if (box) box.remove(); return; }
        if (!box) {
            box = make('div', 'oui-notice oui-notice-error');
            box.setAttribute('role', 'alert');
            box.dataset.pageError = '';
            page.prepend(box);
        }
        box.textContent = text;
    }

    // ------------------------------------------------------------ reading

    function fillTable(table, rows) {
        if (!Array.isArray(rows)) throw new Error('the answer is not a list (set the field the list is in)');
        const cols = $$('thead th', table).map((th) => ({ key: th.dataset.key, kind: th.dataset.kind || 'text' }));
        const body = table.tBodies[0] || table.createTBody();
        if (!rows.length) {
            const td = make('td', 'oui-muted', table.dataset.empty || 'Nothing here yet.');
            td.colSpan = cols.length;
            body.replaceChildren(make('tr'));
            body.rows[0].append(td);
            return;
        }
        body.replaceChildren(...rows.map((row) => {
            const tr = make('tr');
            for (const col of cols) {
                const v = pick(row, col.key);
                const td = tr.insertCell();
                if (col.kind === 'badge') {
                    const tone = toneOf(v);
                    if (v != null && v !== '') td.append(make('span', tone ? `oui-badge oui-badge-${tone}` : 'oui-badge', shown(v)));
                } else if (col.kind === 'bold') {
                    td.append(make('b', '', shown(v)));
                } else {
                    td.textContent = shown(v);
                    if (col.kind === 'mono') td.className = 'oui-mono';
                    if (col.kind === 'number') td.className = 'oui-num';
                }
            }
            return tr;
        }));
    }

    function fillForm(form, data) {
        if (!data || typeof data !== 'object') return;
        for (const f of form.elements) {
            if (!f.name || !(f.name in data)) continue;
            const v = data[f.name];
            if (f.type === 'checkbox') f.checked = !!v;
            else if (f.type === 'radio') f.checked = f.value === String(v);
            else f.value = v == null ? '' : v;
        }
        for (const seg of $$('.oui-segmented[data-name]', form)) {
            if (seg.dataset.name in data) select(seg, String(data[seg.dataset.name]));
        }
    }

    // A number from 0 to 1 is a share, anything larger a percent.
    function fillProgress(box, v) {
        const n = Number(v) || 0;
        const pct = Math.max(0, Math.min(100, Math.round(n > 0 && n <= 1 ? n * 100 : n)));
        box.querySelector('.oui-progress > span').style.width = `${pct}%`;
        const label = box.querySelector('[data-percent]');
        if (label) label.textContent = `${pct}%`;
    }

    // A ring: green below 70, amber to 90, red above, unless it is in the
    // app's colour (data-ring="accent"). No figure: an empty dial and a dash.
    function fillRing(ring, v) {
        const known = v != null && v !== '' && !Number.isNaN(Number(v));
        const n = Number(v);
        const pct = known ? Math.round(n > 0 && n <= 1 ? n * 100 : n) : null;
        ring.style.setProperty('--p', known ? String(Math.max(0, pct)) : '0');
        ring.querySelector('.oui-ring-dial').textContent = known ? `${pct}%` : '—';
        ring.classList.toggle('oui-ring-warn', known && ring.dataset.ring !== 'accent' && pct >= 70 && pct < 90);
        ring.classList.toggle('oui-ring-error', known && ring.dataset.ring !== 'accent' && pct >= 90);
    }

    function fill(el, data) {
        const v = pick(data, el.dataset.field);
        if (el.matches('table')) fillTable(el, v);
        else if (el.matches('form')) fillForm(el, v);
        else if (el.matches('[data-progress]')) fillProgress(el, v);
        else if (el.matches('[data-ring]')) fillRing(el, v);
        else if (el.matches('[data-oui-part]')) el.dispatchEvent(new CustomEvent('oui-fill', { bubbles: true, detail: v }));
        else if (el.matches('.oui-stat')) el.querySelector('.oui-stat-value').textContent = shown(v);
        else if (el.matches('.oui-tile')) el.querySelector('.oui-tile-value').textContent = shown(v);
        else el.textContent = shown(v);
    }

    async function load(el) {
        el.setAttribute('aria-busy', 'true');
        try {
            fill(el, await api(el.dataset.source));
            return true;
        } catch (e) {
            console.warn(`Could not read ${el.dataset.source}:`, e);
            pageError(`Could not read ${el.dataset.source}: ${e.message}`);
            return false;
        } finally {
            el.removeAttribute('aria-busy');
        }
    }

    // A status corner from the server: the word in its field picks the
    // colour. When it cannot be read, the corner goes red.
    async function loadState(el) {
        try {
            const v = pick(await api(el.dataset.stateSource), el.dataset.stateField);
            el.dataset.ouiState = v == null ? '' : stateOf(v);
            return true;
        } catch (e) {
            console.warn(`Could not read ${el.dataset.stateSource}:`, e);
            el.dataset.ouiState = 'error';
            pageError(`Could not read ${el.dataset.stateSource}: ${e.message}`);
            return false;
        }
    }

    // Everything the page that is shown reads, and the timers that read it
    // again. Only the page that is shown is read, and nothing while the
    // window is hidden.
    let timers = [];
    async function loadPage(page) {
        timers.forEach(clearInterval);
        timers = [];
        const sources = $$('[data-source]', page);
        const states = $$('[data-state-source]', page);
        const ok = await Promise.all([...sources.map(load), ...states.map(loadState)]);
        if (ok.every(Boolean)) pageError('');
        for (const el of sources) {
            const every = Number(el.dataset.refresh);
            if (every > 0) timers.push(setInterval(() => { if (!document.hidden) load(el); }, every * 1000));
        }
        for (const el of states) {
            const every = Number(el.dataset.stateRefresh);
            if (every > 0) timers.push(setInterval(() => { if (!document.hidden) loadState(el); }, every * 1000));
        }
    }

    // ------------------------------------------------------------ pages

    // Each page is a <section data-page="name">, shown when the address ends
    // in #name; the first page when it ends in nothing.
    const pages = $$('[data-page]');
    const current = () => pages.find((p) => `#${p.dataset.page}` === location.hash) || pages[0];
    const appName = document.title;

    function route() {
        const page = current();
        for (const p of pages) p.hidden = p !== page;
        for (const a of $$('.oui-nav a')) {
            if (a.getAttribute('href') === `#${page.dataset.page}`) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        }
        const title = page.querySelector('h1');
        document.title = title && pages.length > 1 ? `${title.textContent} · ${appName}` : appName;
        const main = document.querySelector('.oui-main');
        if (main) main.scrollTop = 0;
        loadPage(page);
    }
    window.addEventListener('hashchange', route);

    // ------------------------------------------------------------ buttons

    function select(seg, value) {
        for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-selected', String((b.value || b.textContent) === value));
    }

    document.addEventListener('click', async (e) => {
        // A link to one of the pages changes only the address's #name, also
        // where the page sits in a frame whose base address is another's.
        const link = e.target.closest('a[href^="#"]');
        if (link && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
            const name = link.getAttribute('href').slice(1);
            if (pages.some((p) => p.dataset.page === name)) {
                e.preventDefault();
                if (location.hash !== `#${name}`) location.hash = name;
                return;
            }
        }

        // A view switcher: mark the one picked and tell whoever listens, as
        // seg.addEventListener('change', (e) => e.detail).
        const tab = e.target.closest('.oui-segmented > button');
        if (tab) {
            const value = tab.value || tab.textContent;
            select(tab.parentNode, value);
            tab.parentNode.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: value }));
            return;
        }

        const b = e.target.closest('button[data-goto], button[data-toast], button[data-reload], button[data-action]');
        if (!b) return;
        if (b.dataset.confirm && !(await OneUI.confirm(b.dataset.confirm, { ok: WORDS.ok, cancel: WORDS.cancel, danger: b.matches('.oui-btn-danger, .oui-menu-item-danger') }))) return;
        if (b.dataset.goto) location.hash = b.dataset.goto;
        if (b.dataset.toast) OneUI.toast(b.dataset.toast);
        if ('reload' in b.dataset) {
            b.disabled = true;
            await loadPage(current());
            b.disabled = false;
        }
        if (b.dataset.action) {
            b.disabled = true;
            try {
                await api(b.dataset.action, b.dataset.method || 'POST');
                // Somewhere else next, as after signing out.
                if (b.dataset.then) { location.href = b.dataset.then; return; }
                OneUI.toast(b.dataset.success || 'Done.');
                pageError('');
                await loadPage(current());
            } catch (err) {
                pageError(err.message);
            } finally {
                b.disabled = false;
            }
        }
    });

    // ------------------------------------------------------------ forms

    // The form's fields by name: a checkbox as true or false, a number as a
    // number, the picked radio's value and a view switcher's with data-name.
    function valuesOf(form) {
        const out = {};
        for (const f of form.elements) {
            if (!f.name || f.disabled || f.type === 'submit' || f.type === 'button') continue;
            if (f.type === 'checkbox') out[f.name] = f.checked;
            else if (f.type === 'radio') { if (f.checked) out[f.name] = f.value; }
            else if (f.type === 'number' || f.type === 'range') out[f.name] = f.value === '' ? null : Number(f.value);
            else out[f.name] = f.value;
        }
        for (const seg of $$('.oui-segmented[data-name]', form)) {
            const on = seg.querySelector('[aria-selected="true"]');
            out[seg.dataset.name] = on ? on.value || on.textContent : null;
        }
        return out;
    }

    // A form that cannot be sent says why inside itself, above its button.
    function formError(form, text) {
        let box = form.querySelector('[data-form-error]');
        if (!text) { if (box) box.remove(); return; }
        if (!box) {
            box = make('div', 'oui-notice oui-notice-error');
            box.setAttribute('role', 'alert');
            box.dataset.formError = '';
            box.style.marginTop = '1rem';
            form.lastElementChild.before(box);
        }
        box.textContent = text;
    }

    document.addEventListener('submit', async (e) => {
        const form = e.target;
        e.preventDefault();
        const data = valuesOf(form);
        formError(form, '');
        if (!form.dataset.action) {
            // Nowhere to send it yet: say it was saved, and show what would
            // have gone in the browser's console.
            console.info('Form (no data-action yet):', data);
            OneUI.toast(form.dataset.success || 'Saved.');
            form.dispatchEvent(new CustomEvent('oui-sent', { bubbles: true }));
            return;
        }
        const buttons = $$('button[type="submit"]', form);
        buttons.forEach((b) => { b.disabled = true; });
        try {
            await api(form.dataset.action, form.dataset.method || 'POST', data);
            OneUI.toast(form.dataset.success || 'Saved.');
            form.dispatchEvent(new CustomEvent('oui-sent', { bubbles: true }));
        } catch (err) {
            formError(form, err.message);
        } finally {
            buttons.forEach((b) => { b.disabled = false; });
        }
    });

    // ------------------------------------------------------------ appearance

    // Light or dark, solid or glass, and the colour if visitors may pick one:
    // in the sun menu top right, or one step into the user menu.
    // one-ui-plain.js remembers the choice.
    function syncLook() {
        for (const b of $$('[data-set-dark]')) b.setAttribute('aria-pressed', String((b.dataset.setDark === 'true') === OneUI.dark));
        for (const b of $$('[data-set-glass]')) b.setAttribute('aria-pressed', String((b.dataset.setGlass === 'true') === OneUI.glass));
        for (const b of $$('[data-look-colours] > button')) b.setAttribute('aria-pressed', String(b.dataset.accent === OneUI.accent));
    }
    for (const row of $$('[data-look-colours]')) {
        for (const p of OneUI.presets) {
            const b = make('button', 'oui-swatch');
            b.type = 'button';
            b.title = p.label;
            b.setAttribute('aria-label', p.label);
            b.dataset.accent = p.id;
            b.style.background = b.style.color = `rgb(${p.shades[p.swatch || 600]})`;
            row.append(b);
        }
    }
    document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-set-dark], [data-set-glass], [data-look-colours] > button');
        if (!b) return;
        if (b.dataset.setDark) OneUI.setDark(b.dataset.setDark === 'true');
        else if (b.dataset.setGlass) OneUI.setGlass(b.dataset.setGlass === 'true');
        else OneUI.setAccent(b.dataset.accent);
        syncLook();
    });
    for (const m of $$('details.oui-menu')) m.addEventListener('toggle', syncLook);
    syncLook();

    // ------------------------------------------------------------ the user

    // The user menu top right: who is signed in, Appearance one step in, and
    // the app's entries, which do what a button does. data-source is the
    // address that says who is signed in: { name, tag, subtitle }.
    const user = document.querySelector('[data-user]');
    if (user) {
        const entries = user.querySelector('[data-user-main]');
        const choices = user.querySelector('[data-user-lookview]');
        const showChoices = (on) => {
            if (!choices) return;
            entries.hidden = on;
            choices.hidden = !on;
        };
        user.addEventListener('toggle', () => { if (!user.open) showChoices(false); });
        user.addEventListener('click', (e) => {
            if (e.target.closest('[data-user-look]')) showChoices(true);
            else if (e.target.closest('[data-user-back]')) showChoices(false);
            // An entry closes the menu and then does what it says.
            else if (e.target.closest('[data-user-main] .oui-menu-item')) user.open = false;
        });

        const initials = (name) => {
            const p = String(name).trim().split(/\s+/);
            return ((p.length > 1 ? p[0][0] + p[p.length - 1][0] : p[0].slice(0, 2)) || '?').toUpperCase();
        };
        if (user.dataset.source) {
            api(user.dataset.source).then((data) => {
                for (const el of $$('[data-field]', user)) {
                    const v = pick(data, el.dataset.field);
                    const none = v == null || v === '';
                    if (!none) el.textContent = String(v);
                    if (el.dataset.field !== 'name') el.hidden = none;
                }
                const name = pick(data, 'name');
                if (name) for (const a of $$('[data-initials]', user)) a.textContent = initials(name);
                // A number waiting: "badge" on the disc, an entry's from its
                // own field (data-count-field). 0 or none hides it.
                const count = (el, v) => {
                    const n = Number(v) || 0;
                    el.textContent = n > 99 ? '99+' : String(n);
                    el.hidden = !(n > 0);
                };
                const badge = user.querySelector('[data-badge]');
                if (badge && pick(data, 'badge') !== undefined) count(badge, pick(data, 'badge'));
                for (const el of $$('[data-count-field]', user)) count(el, pick(data, el.dataset.countField));
            }).catch((e) => console.warn(`Could not read ${user.dataset.source}:`, e));
        }
    }

    // ------------------------------------------------------------ columns

    // The column shells (.oui-cols, one-ui/columns.css): sections | list |
    // content. Laid out by the shell's own width, not the screen's:
    //
    //   data-narrow-below="768"   one column at a time below it, drilled into
    //                             as on a phone: a row opens the next level,
    //                             the back button, Back and a swipe right from
    //                             the left edge go up one
    //   data-rail-below="1100"    the sections as glyphs alone below it
    //
    // A row (.oui-col-row) takes the mark from the others of its column, and
    // with data-opens="name" shows the view <div data-pane="name"> and hides
    // the views beside it. A filter field (data-col-filter) hides the rows of
    // its list that do not match.
    const LEVELS = ['side', 'list', 'main'];

    function openPane(scope, name) {
        const pane = name && $$('[data-pane]', scope).find((p) => p.dataset.pane === name);
        if (!pane) return null;
        for (const p of pane.parentNode.children) if (p.hasAttribute('data-pane')) p.hidden = p !== pane;
        return pane;
    }

    function markRow(row) {
        const column = row.closest('.oui-cols-side, .oui-cols-list, .oui-cols-main') || row.closest('.oui-col-block') || row.parentNode;
        for (const r of $$('.oui-col-row', column)) {
            r.classList.toggle('is-selected', r === row);
            if (r === row) r.setAttribute('aria-current', 'page');
            else r.removeAttribute('aria-current');
        }
    }

    $$('.oui-cols[data-cols]').forEach((shell, n) => {
        const side = shell.querySelector(':scope > .oui-cols-side');
        const main = shell.querySelector(':scope > .oui-cols-main');
        const top = side ? 'side' : 'list';
        const narrowBelow = Number(shell.dataset.narrowBelow) || 768;
        const railBelow = Number(shell.dataset.railBelow) || 0;
        let view = top;
        let narrow = false;
        const above = (v) => (v === 'main' ? 'list' : top);

        const layout = () => {
            const w = shell.getBoundingClientRect().width;
            if (!w) return; // on a page not shown: laid out when it is
            narrow = w < narrowBelow;
            shell.dataset.narrow = narrow ? '1' : '0';
            shell.dataset.view = narrow ? view : 'all';
            if (side) side.classList.toggle('is-rail', !narrow && w < railBelow);
        };
        // Each level drilled into is an entry in the browser's history, so
        // Back goes up a level.
        const show = (v, push = true) => {
            if (v === view) return;
            if (push && narrow && LEVELS.indexOf(v) > LEVELS.indexOf(view)) {
                const st = history.state || {};
                if (st.ouiShell !== n) history.replaceState({ ...st, ouiShell: n, ouiCols: view }, '');
                history.pushState({ ouiShell: n, ouiCols: v, ouiFrom: true }, '');
            }
            view = v;
            layout();
            if (narrow && main) main.scrollTop = 0;
        };
        const back = () => {
            const st = history.state;
            if (st && st.ouiFrom && st.ouiShell === n && st.ouiCols === view) { history.back(); return; }
            show(above(view), false);
        };
        window.addEventListener('popstate', (e) => {
            const st = e.state;
            show(st && st.ouiShell === n && LEVELS.includes(st.ouiCols) ? st.ouiCols : top, false);
        });

        if (typeof ResizeObserver === 'function') {
            let raf = 0;
            new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); }).observe(shell);
        } else {
            window.addEventListener('resize', layout);
        }
        layout();

        // The views the marked rows open, at first.
        for (const r of $$('.oui-col-row.is-selected[data-opens]', shell)) openPane(shell, r.dataset.opens);

        shell.addEventListener('click', (e) => {
            if (e.target.closest('[data-cols-back]')) { back(); return; }
            const row = e.target.closest('.oui-col-row');
            if (!row || e.ctrlKey || e.metaKey || e.shiftKey) return;
            const column = row.closest('.oui-cols-side, .oui-cols-list, .oui-cols-main');
            openPane(shell, row.dataset.opens);
            // The content's back button names the section picked.
            if (column && column === side) {
                const label = row.querySelector('.oui-col-label');
                const to = shell.querySelector('[data-cols-back="list"] span');
                if (label && to) to.textContent = label.textContent;
            }
            if (!column || column === main) return;
            show(column === side ? 'list' : 'main');
        });

        // A swipe right from the left edge goes up a level, as on an iPhone;
        // only from the edge and only sideways.
        let from = null;
        shell.addEventListener('touchstart', (e) => {
            const p = e.touches[0];
            from = narrow && view !== top && e.touches.length === 1 && p.clientX - shell.getBoundingClientRect().left <= 28
                ? { x: p.clientX, y: p.clientY } : null;
        }, { passive: true });
        shell.addEventListener('touchend', (e) => {
            const p = e.changedTouches[0];
            if (!from || !p) return;
            const dx = p.clientX - from.x;
            const dy = Math.abs(p.clientY - from.y);
            from = null;
            if (dx >= 70 && dy <= 45) back();
        }, { passive: true });
    });

    // Rows anywhere, also outside a shell: the mark, the view they open, and
    // Up and Down between them.
    document.addEventListener('click', (e) => {
        const row = e.target.closest('.oui-col-row');
        if (!row) return;
        markRow(row);
        if (!row.closest('.oui-cols[data-cols]')) openPane(document, row.dataset.opens);
    });
    document.addEventListener('keydown', (e) => {
        const row = e.target.closest && e.target.closest('.oui-col-row');
        if (!row || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
        const list = row.closest('[role="navigation"]') || row.parentNode;
        const rows = $$('.oui-col-row', list).filter((r) => r.offsetParent !== null);
        const i = rows.indexOf(row);
        const to = { ArrowDown: Math.min(rows.length - 1, i + 1), ArrowUp: Math.max(0, i - 1), Home: 0, End: rows.length - 1 }[e.key];
        e.preventDefault();
        rows[to].focus();
    });
    document.addEventListener('input', (e) => {
        if (!e.target.matches('[data-col-filter]')) return;
        const block = e.target.closest('.oui-col-block');
        const q = e.target.value.trim().toLocaleLowerCase();
        let any = false;
        for (const r of $$('.oui-col-row', block)) {
            const hit = !q || r.textContent.toLocaleLowerCase().includes(q);
            r.hidden = !hit;
            any = any || hit;
        }
        const none = block.querySelector('[data-col-none]');
        if (none) none.hidden = any;
    });

    // A menu closes on a click anywhere else and on Escape.
    const closeMenus = (except) => $$('details.oui-menu[open]').forEach((d) => { if (!d.contains(except)) d.open = false; });
    document.addEventListener('click', (e) => closeMenus(e.target));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenus(null); });

    route();
})();
