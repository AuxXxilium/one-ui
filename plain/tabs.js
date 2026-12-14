// Page tabs on plain pages (one-ui-plain.css "oui-tabs"): a click on a tab
// shows the panel its aria-controls names and hides the others of the same
// row; Left and Right move between the tabs from the keyboard. The row says
// which one was picked with a change event, detail the tab's id or value.
// Built into one-ui-plain.js; one listener on the document, so tabs added
// later work too.

const tabsOf = (row) => Array.from(row.querySelectorAll(':scope > [role="tab"]'));

export function showTab(tab) {
  const row = tab.closest('.oui-tabs');
  if (!row) return;
  for (const t of tabsOf(row)) {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = t.getAttribute('aria-controls') && document.getElementById(t.getAttribute('aria-controls'));
    if (panel) panel.hidden = !on;
  }
  row.dispatchEvent(new CustomEvent('change', { bubbles: true, detail: tab.value || tab.id || tab.getAttribute('aria-controls') }));
}

export function watchTabs(doc = document) {
  doc.addEventListener('click', (e) => {
    const tab = e.target.closest && e.target.closest('.oui-tabs > [role="tab"]');
    if (tab && !tab.disabled) showTab(tab);
  });
  doc.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const tab = e.target.closest && e.target.closest('.oui-tabs > [role="tab"]');
    if (!tab) return;
    const list = tabsOf(tab.parentNode).filter((t) => !t.disabled);
    const next = list[(list.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : list.length - 1)) % list.length];
    if (next) { e.preventDefault(); showTab(next); next.focus(); }
  });
}
