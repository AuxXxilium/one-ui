import { BLOCKS, accepts, make, uid } from './blocks';
import { menuEntry, newUserMenu, VERSION } from './templates';

// Projects from any earlier page builder, brought up to the current one.
//
// A project carries its version in `v`. Each step below takes a project of
// one version to the next; a project runs through every step from its own
// version on, so a file from the first builder opens as well as last week's.
// After the steps, tidy() makes sure every page and block is one this builder
// can draw: each type's settings filled in, ids unique, every block in a slot
// that takes it.
//
//   v1 (2026-12-05)   the first builder: pages, blocks, name, logo, accent,
//                     nav, api. Later in v1: top (user menu or appearance
//                     button), colours, mark, user, status corners, sliders.
//   v2 (2026-12-14)   page tabs, rings, chips; lang; the user menu's badge
//                     and the entries' counts. Later in v2 (2026-12-21): the
//                     columns layout's elements (colshell, colpane, colgroup,
//                     machines, icontile, detail, statuscard) and the page
//                     list's raised mark; new types and a new value only, so
//                     a v2 project opens as it was and needs no step.
//                     Later in v2 (2026-12-22): mark 'tile' (the filled
//                     tile), the default for new projects, and the mark
//                     covers the columns' rows too; saved values keep
//                     their look, so again no step.
//                     Later in v2 (2026-12-28): the elements of parts.jsx,
//                     a tab's second line, a button that opens a dialog;
//                     new types and settings that may be missing only.
//
// Change VERSION (templates.js) and add a step whenever a saved project would mean
// something else, or could not be drawn, without one.

export { VERSION };

const STEPS = {
  // v1 → v2: settings that did not exist yet, as files then drew them. A v1
  // project without `top` is from before the user menu, when every file had
  // the appearance button and visitors could pick a colour.
  1: (p) => ({
    top: 'look',
    colours: true,
    mark: 'bar',
    ...p,
    lang: p.lang || 'en',
    v: 2,
  }),
};

const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const str = (x, d = '') => (x == null ? d : String(x));

// A block brought to what its type is now, and what was wrong with it.
const tidyBlock = (b, ids, notes) => {
  if (!isObj(b)) return null;
  let type = str(b.type);
  let props = isObj(b.props) ? { ...b.props } : {};
  if (!BLOCKS[type]) {
    // A type this builder does not know (a newer file, or a hand-made one):
    // kept, readable, as HTML of its own.
    notes.push(`An element of an unknown kind (“${type || 'none'}”) is kept as a box of your own HTML.`);
    props = { html: `<!-- “${type || 'unknown'}” from the imported project: ${JSON.stringify(props).replace(/--/g, '- -').slice(0, 400)} -->` };
    type = 'html';
  }
  const def = BLOCKS[type];
  let id = typeof b.id === 'string' && b.id ? b.id : uid();
  while (ids.has(id)) id = uid();
  ids.add(id);
  const out = { id, type, props: { ...def.props, ...props } };
  if (def.slots) {
    out.slots = {};
    const names = Object.keys(def.slots);
    const given = isObj(b.slots) ? b.slots : {};
    for (const s of names) out.slots[s] = (Array.isArray(given[s]) ? given[s] : []).map((k) => tidyBlock(k, ids, notes)).filter(Boolean);
    // A slot this type no longer has: its blocks go in the first one.
    for (const s of Object.keys(given)) {
      if (!names.includes(s) && Array.isArray(given[s])) out.slots[names[0]].push(...given[s].map((k) => tidyBlock(k, ids, notes)).filter(Boolean));
    }
  }
  return out;
};

// Every block in a slot that takes it. A page header in a card or columns
// (allowed before 2026-12-06) goes out onto the page, after what held it;
// a tab outside tabs gives up its contents in its place; anything else in
// them gets a tab of its own. A step dialog's steps alike.
const HOLDS = { tabs: 'tab', tabcard: 'tab', sidetabs: 'tab', stepdialog: 'step' };
const settle = (list, parentType, slot, lifted) => {
  const out = [];
  for (const b of list) {
    if (b.slots) for (const s of Object.keys(b.slots)) b.slots[s] = settle(b.slots[s], b.type, s, lifted);
    if (accepts(parentType, slot, b.type)) {
      out.push(b);
    } else if (b.type === 'tab' || b.type === 'step') {
      out.push(...settle(b.slots.body, parentType, slot, lifted));
    } else if (HOLDS[parentType]) {
      const t = make(HOLDS[parentType], { label: BLOCKS[b.type].label });
      t.slots.body = [b];
      out.push(t);
    } else {
      lifted.push(b);
    }
  }
  return out;
};

const settlePage = (blocks, notes) => blocks.flatMap((b) => {
  const lifted = [];
  const kept = settle([b], null, 'root', lifted);
  if (lifted.length) notes.push(`${lifted.length === 1 ? 'A page header was' : `${lifted.length} page headers were`} inside a card or columns and now ${lifted.length === 1 ? 'is' : 'are'} on the page, after it.`);
  return [...kept, ...lifted];
});

const tidy = (p, notes) => {
  const ids = new Set();
  const pageIds = new Set();
  const pages = (Array.isArray(p.pages) ? p.pages : []).filter(isObj).map((pg, i) => {
    let id = typeof pg.id === 'string' && pg.id ? pg.id : `p${uid().slice(1)}`;
    while (pageIds.has(id)) id = `p${uid().slice(1)}`;
    pageIds.add(id);
    const blocks = settlePage((Array.isArray(pg.blocks) ? pg.blocks : []).map((b) => tidyBlock(b, ids, notes)).filter(Boolean), notes);
    return {
      ...pg, id, title: str(pg.title, `Page ${i + 1}`), icon: str(pg.icon, 'file'), section: str(pg.section), blocks,
    };
  });
  const user = isObj(p.user) ? p.user : newUserMenu((pages.find((x) => /setting/i.test(x.title)) || {}).id || '');
  return {
    ...p,
    name: str(p.name, 'My app'),
    subtitle: str(p.subtitle),
    logo: str(p.logo).slice(0, 2),
    accent: str(p.accent, 'blue'),
    nav: ['auto', 'always', 'never'].includes(p.nav) ? p.nav : 'auto',
    api: str(p.api),
    pages,
    user: {
      ...user,
      badge: str(user.badge),
      items: (Array.isArray(user.items) ? user.items : []).filter(isObj).map((it) => menuEntry({ ...it, id: typeof it.id === 'string' && it.id ? it.id : uid() })),
    },
  };
};

// The project in `input` as this builder has it, and what was done to it:
//   { project, notes, from }   from: the version it came as
// Throws when there is no project in it at all.
export const migrate = (input) => {
  if (!isObj(input) || !Array.isArray(input.pages) || !input.pages.length) {
    throw new Error('It has no pages: a page builder project has a list of them ("pages").');
  }
  const notes = [];
  const from = Number.isInteger(input.v) && input.v > 0 ? input.v : 1;
  let p = JSON.parse(JSON.stringify(input));
  if (from > VERSION) {
    notes.push(`It was made with a newer page builder (version ${from}; this one is ${VERSION}). What this one does not know is kept as HTML of your own or left out.`);
  }
  for (let v = from; v < VERSION; v += 1) p = STEPS[v](p);
  p = tidy({ ...p, v: VERSION }, notes);
  if (from < VERSION) notes.unshift(`Brought up to date from page builder version ${from}.`);
  return { project: p, notes, from };
};
