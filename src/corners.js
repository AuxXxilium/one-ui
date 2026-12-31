// What is wrong with a thing, as its card says it: a gentle tint over the whole
// of it, amber (warn) or red (error), and a dot of that colour beside the title
// (StateDot). No other state has a tint (the owner, 2026-12-31): what runs,
// is off or is busy says so itself, by its picture, a word, its switch or its
// Start and Stop, or by a StateDot where nothing else does. Rows of a list or a
// menu have the dot alone. This file is the one place that decides; Card,
// InfoTile, SectionCard, StateCard and stateEdge ask it, and the stylesheets
// draw no other state.
//
// cornerIn: a thing's own, 'warn', 'error' or undefined.
// cornerOf: that of a card holding several, the worst of them.
const CORNER = { warn: 'warn', warning: 'warn', pause: 'warn', error: 'error', bad: 'error' };

export const cornerIn = (state) => CORNER[state];
export const cornerOf = (states) => {
  const all = states.map(cornerIn);
  return ['error', 'warn'].find((s) => all.includes(s));
};
