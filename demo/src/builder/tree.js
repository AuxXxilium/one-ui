import { uid } from './blocks';

// Finding, taking out and putting in blocks in a page's tree. A place in the
// tree is a slot key - '@root' for the page itself, 'id:slot' for a slot of
// a block - and an index in it. The builder edits a copy of the project, so
// these change the lists they are given.

// Where a block is: its list, its index in it and the block that holds it.
export const locate = (blocks, id, parent = null, slot = 'root') => {
  for (let i = 0; i < blocks.length; i += 1) {
    const b = blocks[i];
    if (b.id === id) return { block: b, list: blocks, index: i, parent, slot };
    if (b.slots) {
      for (const s of Object.keys(b.slots)) {
        const r = locate(b.slots[s], id, b, s);
        if (r) return r;
      }
    }
  }
  return null;
};

export const slotKeyOf = (where) => (where.parent ? `${where.parent.id}:${where.slot}` : '@root');

// The list a slot key names, and the block it belongs to.
export const slotList = (page, key) => {
  if (key === '@root') return { list: page.blocks, parent: null, slot: 'root' };
  const [id, slot] = key.split(':');
  const r = locate(page.blocks, id);
  if (!r || !r.block.slots || !r.block.slots[slot]) return null;
  return { list: r.block.slots[slot], parent: r.block, slot };
};

// Whether `id` is the block itself or anywhere inside it.
export const holds = (block, id) => block.id === id
  || Object.values(block.slots || {}).some((kids) => kids.some((k) => holds(k, id)));

// A copy with new ids all the way down, for Duplicate.
export const copyOf = (block) => ({
  ...block,
  id: uid(),
  props: { ...block.props },
  slots: block.slots && Object.fromEntries(Object.entries(block.slots).map(([s, kids]) => [s, kids.map(copyOf)])),
});

// Move a block to a slot and index. The index is where it goes in the list as
// it is before the move, as the canvas measures it.
export const move = (page, id, key, index) => {
  const from = locate(page.blocks, id);
  const to = slotList(page, key);
  if (!from || !to || (to.parent && holds(from.block, to.parent.id))) return false;
  let at = index;
  if (from.list === to.list && from.index < at) at -= 1;
  from.list.splice(from.index, 1);
  to.list.splice(Math.max(0, Math.min(at, to.list.length)), 0, from.block);
  return true;
};

export const insert = (page, block, key, index) => {
  const to = slotList(page, key);
  if (!to) return false;
  to.list.splice(index == null ? to.list.length : Math.max(0, Math.min(index, to.list.length)), 0, block);
  return true;
};
