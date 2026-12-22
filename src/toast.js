// Short confirmations - "Saved.", "Link copied." - as a note over the page
// (Toaster says where) for a few seconds, instead of a line that stays on the
// page until someone closes it. From Firevisor.
//
// Errors do not belong here: one that disappears is easily missed, and an
// error usually asks for something to be done, so it stays on the page beside
// what failed (a Notice).
//
//   toast('Saved.')               a confirmation, with a green tick
//   toast('Synced 4 files', 'info')  a neutral note, in the accent
//   toast('No connection', 'error')  only what no page can show beside it
//   setToastTimes({ ms, max })    how long one stays, how many at once
//   subscribeToasts(fn)           -> unsubscribe; for <Toaster>
//
// No Preact in this file, so a plain page can use it too: one-ui-plain.js
// has it as OneUI.toast().

export const TOAST_MS = 3000;
let stay = TOAST_MS;
// More than this at once and the oldest gives way: a burst of saves does not
// stack up the screen.
let most = 3;

export const setToastTimes = ({ ms, max } = {}) => {
  if (ms > 0) stay = ms;
  if (max > 0) most = max;
};

let seq = 0;
let list = [];
const subs = new Set();
const emit = () => subs.forEach((fn) => fn(list));

export const dismissToast = (id) => {
  const before = list.length;
  list = list.filter((x) => x.id !== id);
  if (list.length !== before) emit();
};

export const toast = (message, kind = 'success') => {
  if (message == null || message === '' || message === false) return;
  seq += 1;
  const id = seq;
  // The same words twice in a row are one toast, shown again from the start.
  list = list.filter((x) => x.message !== message);
  list = [...list, { id, message, kind }].slice(-most);
  emit();
  setTimeout(() => dismissToast(id), stay);
};

export const subscribeToasts = (fn) => {
  subs.add(fn);
  fn(list);
  return () => subs.delete(fn);
};
