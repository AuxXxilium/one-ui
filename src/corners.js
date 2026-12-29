// The status corner of a card that holds a group of like things - drives,
// arrays, volumes, network ports - and of the things in it (the owner,
// 2026-12-29). The card speaks for all of them; inside, only what is not fine
// has a corner of its own, so one sees which it is.
//
//   states  ok (run), warn (warning), error (bad), busy, stop; 'unknown' for one
//           nobody could read; an empty one has nothing to say (a drive asleep)
//
// cornerOf: the card's. The worst of them; else none while one is unknown; else
// green. What is not connected or off (stop) does not count, unless all are.
// cornerIn: a thing's own. None while it is fine or unknown.
const NAME = { run: 'ok', warning: 'warn', pause: 'warn', bad: 'error', start: 'busy', off: 'stop' };
const plain = (state) => NAME[state] || state || '';

export const cornerOf = (states) => {
  const all = states.map(plain);
  return ['error', 'warn', 'busy'].find((s) => all.includes(s)) || (all.includes('unknown') ? undefined : ['ok', 'stop'].find((s) => all.includes(s)));
};
export const cornerIn = (state) => (['error', 'warn', 'busy', 'stop'].includes(plain(state)) ? plain(state) : undefined);
