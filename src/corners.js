// Which network ports of a group get their status corner (the owner,
// 2026-12-29: "only where they make sense"). A few tiles show all of them; from
// MANY on green says nothing any more, so only what is not fine keeps its
// corner: amber, red, blue, and the grey of what is not connected.
//
// Not for storage: every drive, array and volume has its corner however many
// there are, green, and amber or red on the one at fault alone. From two volumes
// on the card around them has none.
//
//   state  ok, run, warn, error, busy, stop, or empty
//   count  how many tiles stand together on the card
export const MANY = 8;
export const cornerIn = (state, count) => (count > MANY && (state === 'ok' || state === 'run') ? undefined : state || undefined);
