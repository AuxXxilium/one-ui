// A question to say yes to, on plain pages (one-ui-plain.css "dialogs"), as
// Modal asks it: OneUI.confirm('Delete this for good?') answers true or
// false. Built into one-ui-plain.js.
//
//   OneUI.confirm(question, { text, ok, cancel, danger })
//     question  the dialog's title
//     text      a line under it, optional
//     ok        the yes button's words ('OK'); danger draws it red
//     cancel    the no button's words ('Cancel')
//
// Escape, Cancel and a click beside the dialog answer false. A browser
// without <dialog> asks with window.confirm instead.

const make = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

export function confirmDialog(question, { text = '', ok = 'OK', cancel = 'Cancel', danger = false } = {}) {
  if (typeof HTMLDialogElement !== 'function' || !document.body) {
    return Promise.resolve(window.confirm(text ? `${question}\n\n${text}` : question));
  }
  return new Promise((resolve) => {
    const d = make('dialog', 'oui-dialog');
    d.setAttribute('aria-label', question);
    d.append(make('h2', '', question));
    if (text) d.append(make('p', '', text));
    else d.querySelector('h2').style.paddingBottom = '1.25rem';
    const row = make('div', 'oui-dialog-actions');
    const no = make('button', 'oui-btn', cancel);
    const yes = make('button', danger ? 'oui-btn oui-btn-danger' : 'oui-btn oui-btn-primary', ok);
    no.type = 'button';
    yes.type = 'button';
    row.append(no, yes);
    d.append(row);
    let answer = false;
    no.addEventListener('click', () => d.close());
    yes.addEventListener('click', () => { answer = true; d.close(); });
    // A click on the backdrop lands on the dialog itself, outside its box.
    d.addEventListener('click', (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
    d.addEventListener('close', () => { d.remove(); resolve(answer); });
    document.body.append(d);
    d.showModal();
    yes.focus();
  });
}
