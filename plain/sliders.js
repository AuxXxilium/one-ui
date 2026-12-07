// The two sliders on plain pages (one-ui-plain.css "sliders"), kept in step
// with their values. Built into one-ui-plain.js.
//
//   input.oui-slider       --p (how far along, 0..1) for the accent fill, and
//                          the <output class="oui-slider-value"> in the same
//                          .oui-slider-row: the value, then data-unit.
//   select.oui-steps       drawn as fixed points after it (.oui-steps-ui),
//                          or the drawing the page builder wrote there taken
//                          over; the select stays the form's field.
//
// A value the page's script sets fires no event, so the value setters of
// these elements redraw too. Elements added later are wired as they come.

const clamp = (x) => Math.min(1, Math.max(0, x));

const hook = (el, proto, props, after) => {
  props.forEach((k) => {
    const d = Object.getOwnPropertyDescriptor(proto, k);
    if (!d || !d.set) return;
    Object.defineProperty(el, k, {
      configurable: true,
      get() { return d.get.call(this); },
      set(v) { d.set.call(this, v); after(); },
    });
  });
};

const drawRange = (inp) => {
  const min = inp.min === '' ? 0 : Number(inp.min);
  const max = inp.max === '' ? 100 : Number(inp.max);
  inp.style.setProperty('--p', String(max > min ? clamp((Number(inp.value) - min) / (max - min)) : 0));
  const row = inp.closest('.oui-slider-row');
  const out = row && row.querySelector('.oui-slider-value');
  if (out) out.textContent = inp.value + (inp.dataset.unit || '');
  inp.setAttribute('aria-valuetext', inp.value + (inp.dataset.unit || ''));
};

const wireRange = (inp) => {
  drawRange(inp);
  inp.addEventListener('input', () => drawRange(inp));
  inp.addEventListener('change', () => drawRange(inp));
  hook(inp, HTMLInputElement.prototype, ['value', 'valueAsNumber'], () => drawRange(inp));
  new MutationObserver(() => drawRange(inp)).observe(inp, { attributes: true, attributeFilter: ['min', 'max', 'value'] });
};

// Where point i of n sits: the knob's centre, 12 px in from each end.
export const stepAt = (i, n) => (n > 1 ? `calc(12px + (100% - 24px) * ${i / (n - 1)})` : '12px');

const make = (tag, cls) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
};

const wireSteps = (sel) => {
  // The page builder's drawing right after the select, or a new one.
  let box = sel.nextElementSibling;
  if (!box || !box.classList.contains('oui-steps-ui')) {
    box = make('div', 'oui-steps-ui');
    const main = make('div', 'oui-steps-main');
    const track = make('div', 'oui-steps-track');
    track.append(make('span', 'oui-steps-fill'), make('span', 'oui-steps-knob'));
    const inp = make('input', 'oui-steps-input');
    inp.type = 'range';
    inp.min = '0';
    inp.step = '1';
    main.append(track, make('div', 'oui-steps-names'), inp);
    box.append(main, make('span', 'oui-steps-value'));
    sel.after(box);
  }
  const track = box.querySelector('.oui-steps-track');
  const knob = box.querySelector('.oui-steps-knob');
  const names = box.querySelector('.oui-steps-names');
  const valueText = box.querySelector('.oui-steps-value');
  const inp = box.querySelector('.oui-steps-input');
  const label = () => sel.getAttribute('aria-label')
    || (sel.id && document.querySelector(`label[for="${CSS.escape(sel.id)}"]`) || {}).textContent || '';
  let shape = '';
  const draw = () => {
    const opts = [...sel.options];
    const n = opts.length;
    const idx = Math.max(0, sel.selectedIndex);
    const want = (sel.dataset.names || (n <= 5 ? 'all' : 'value')) === 'all';
    const key = `${n}|${want}|${opts.map((o) => o.textContent).join('\n')}`;
    if (key !== shape) {
      shape = key;
      track.querySelectorAll('.oui-steps-dot').forEach((d) => d.remove());
      opts.forEach((o, i) => {
        const d = make('span', 'oui-steps-dot');
        d.style.left = stepAt(i, n);
        track.insertBefore(d, knob);
      });
      names.replaceChildren();
      if (want) {
        opts.forEach((o, i) => {
          const s = make('span', i === 0 ? 'oui-first' : i === n - 1 ? 'oui-last' : '');
          s.textContent = o.textContent.trim();
          s.style.left = i === 0 ? '0' : i === n - 1 ? '100%' : stepAt(i, n);
          names.appendChild(s);
        });
      }
      inp.max = String(Math.max(0, n - 1));
    }
    // Names that would run into each other at this width: only the chosen
    // one's, beside the track (they stay laid out, invisible, to measure).
    const r = [...names.children].map((c) => c.getBoundingClientRect());
    let crowded = false;
    if (r.some((x) => x.width > 0)) for (let i = 0; i + 1 < r.length; i++) if (r[i].right + 8 > r[i + 1].left) crowded = true;
    const all = want && !crowded;
    box.classList.toggle('oui-steps-all', all);
    box.style.setProperty('--p', String(n > 1 ? idx / (n - 1) : 0));
    track.querySelectorAll('.oui-steps-dot').forEach((d, i) => d.classList.toggle('oui-on', i <= idx));
    names.querySelectorAll('span').forEach((s, i) => s.classList.toggle('oui-on', i === idx));
    const text = opts[idx] ? opts[idx].textContent.trim() : '';
    valueText.textContent = all ? '' : text;
    if (inp.value !== String(idx)) inp.value = String(idx);
    inp.setAttribute('aria-valuetext', text);
    const nm = label().trim();
    if (nm) inp.setAttribute('aria-label', nm);
    inp.disabled = sel.disabled;
    box.classList.toggle('oui-disabled', sel.disabled);
    box.hidden = sel.hidden;
  };
  inp.addEventListener('input', () => {
    const i = Number(inp.value);
    if (i === sel.selectedIndex) return;
    sel.selectedIndex = i;
    sel.dispatchEvent(new Event('input', { bubbles: true }));
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  });
  sel.addEventListener('change', draw);
  hook(sel, HTMLSelectElement.prototype, ['value', 'selectedIndex'], draw);
  new MutationObserver(draw).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'hidden', 'selected', 'aria-label'] });
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => draw()).observe(names);
  draw();
};

// Every slider in root now and later.
export function watchSliders(root = document) {
  const seen = new WeakSet();
  const scan = (n) => {
    if (!n || (n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11)) return;
    const list = [];
    if (n.matches && n.matches('input.oui-slider, select.oui-steps')) list.push(n);
    if (n.querySelectorAll) n.querySelectorAll('input.oui-slider, select.oui-steps').forEach((e) => list.push(e));
    list.forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (el.tagName === 'SELECT') wireSteps(el); else wireRange(el);
    });
  };
  scan(root);
  const mo = new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(scan)));
  mo.observe(root.documentElement || root, { childList: true, subtree: true });
  return () => mo.disconnect();
}
