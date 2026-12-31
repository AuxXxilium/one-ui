import { h } from 'preact';
import { useState, useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { t } from '../i18n';

// A mainboard, drawn, with what sits where (the owner, 2026-12-26, from a
// sketch): a line from each part of the drawing to the device there and its
// readings as pills. Where the box is too narrow for names on both sides the
// drawing stands alone. The app hands in the devices; the sides, the limits
// and the lines are done here.
//
//   <BoardView cpu={d} graphics={[d]} cards={[d]} ports={[d]} nvme={[d]}
//     memory={d} drives={[d]} more={(n) => `and ${n} more`} onMore={{ drives }} />
//
// A device: { key, type, name, title, onClick, pills }. `type` is what it is
// ("Intel X550T") and is shown; `name` which one it is ("eth1"), for the
// tooltip, and shown where there is no type. A pill: { text, title, tone },
// tone 'warn' or 'bad'; an empty one is skipped, so `cond && {...}` is fine.

// Room for the drawing and a name on either side, in px.
const MIN_WIDTH = 440;
// With `large`: from this width on the drawing and the names are bigger.
const LARGE_WIDTH = 620;
// A width once enough stays enough until it is this much less, more than a
// scroll bar takes. The bigger drawing made the page higher, its scroll bar took
// the width back, the smaller one let the bar go again: without end, inside one
// frame, and the browser's tab stood still.
const KEEP = 24;
// The share of the width the large drawing takes, and the most it takes in a
// box that is higher than it needs, instead of standing small in an empty one.
const SHARE = 0.42;
const TALL_SHARE = 0.5;
// What the board's name takes above the drawing, in px.
const NAME_HEIGHT = 24;
// How many of a kind are named; the rest is one line with their number.
const MAX_LEFT = 4;
const MAX_DRIVES = 8;
// More names than this on the left, and the NVMe drives go to the right where
// that evens the two out.
const FULL_LEFT = 5;

// Where the lines end, in the drawing's own 120 x 120: the two halves of the
// chip, and the middle of each slot and connector.
const AT = { cpu: [49.5, 36], igpu: [49.5, 43], port: [20, 98], slot: [38, 69.5], nvme: [38, 82.5], nvmeR: [61, 82.5], ram: [93, 38], sata: [77, 107] };

export const cleanName = (s) => String(s || '').replace(/\((R|TM|C)\)/gi, '').replace(/\s+/g, ' ').trim();
// "13th Gen Intel(R) Core(TM) i5-14400 CPU @ 2.50GHz" -> "Core i5-14400".
export const shortCpu = (s) => cleanName(cleanName(s)
  .replace(/^\d+th Gen /i, '').replace(/^(Intel|AMD) /i, '')
  .replace(/ (CPU )?@ .*$/i, '').replace(/ with Radeon.*$/i, '').replace(/ \d+-Core Processor$/i, '').replace(/ (CPU|Processor)$/i, ''));
export const shortGpu = (s) => cleanName(s).replace(/^(Intel|AMD|NVIDIA) (GeForce )?(?=\S)/i, '');

// A network adapter by its maker and chip: "Realtek Semiconductor Co., Ltd." /
// "RTL8127 10GbE Controller" -> "Realtek RTL8127"; its driver where the tables
// do not know the chip.
export const shortNic = (id, driver) => {
  // The paravirtual one of a virtual machine has no maker to speak of.
  if (/^virtio.*net/i.test(cleanName(id && id.device)) || ((!id || !id.device) && driver === 'virtio_net')) return 'VirtIO Network';
  const device = cleanName(id && id.device).replace(/ 10\/100[\w/.]*/, '');
  const maker = cleanName(id && id.vendor).split(' ')[0].replace(/,$/, '');
  if (!device || /^Device [0-9a-f]{4}$/i.test(device)) return [maker, driver].filter(Boolean).join(' ');
  const family = /^MT\d/.test(device) && (device.match(/\[(ConnectX[^\]]*)\]/) || [])[1];
  const chip = family || device.split(/[\s/[\]]+/).find((w) => /^[A-Z]{0,7}-?\d[\w-]{2,}$/i.test(w) && !/^\d+(\.\d+)?-?G/i.test(w))
    || device.replace(/ (Ethernet|Network) (Controller|Connection|Adapter)$/i, '');
  return !maker || chip.toLowerCase().indexOf(maker.toLowerCase()) === 0 ? chip : `${maker} ${chip}`;
};

// A mainboard by its maker and model: "Micro-Star International Co., Ltd." /
// "MAG B650 TOMAHAWK WIFI (MS-7D75)" -> "MSI MAG B650 TOMAHAWK WIFI". '' where
// the firmware does not name the model.
const MAKERS = [[/^asus/i, 'ASUS'], [/^(micro-star|msi\b)/i, 'MSI'], [/^giga-?byte/i, 'Gigabyte'], [/^hewlett.packard$/i, 'HP'], [/^super ?micro/i, 'Supermicro'], [/^asrock ?rack/i, 'ASRock Rack']];
export const shortBoard = (vendor, name) => {
  const model = cleanName(name).replace(/ \(MS-\w+\)$/i, '');
  if (!model) return '';
  const full = cleanName(vendor);
  const known = MAKERS.find(([re]) => re.test(full));
  const maker = known ? known[1] : full.replace(/[\s,]+(co|inc|ltd|llc|corp|corporation|gmbh|limited|technology|computer|international|electronics)\b.*$/i, '');
  return !maker || model.toLowerCase().indexOf(maker.toLowerCase()) === 0 ? model : `${maker} ${model}`;
};

// The rest about an adapter, for its tooltip: "eth1 · ixgbe · Ethernet
// Controller 10G X550T".
export const nicTitle = (n, id) => [n.name, n.driver, cleanName(id && id.device)].filter(Boolean).join(' · ');

const TONES = {
  '': 'bg-gray-500/10 text-gray-700 dark:text-gray-200',
  warn: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
  bad: 'bg-red-500/15 text-red-700 dark:text-red-400',
};

// The board: the outline (open where a connector sits on it) and connectors in
// the text colour, the processor, slots and battery in the accent.
export const BoardDrawing = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g className="text-gray-600 dark:text-gray-300" stroke="currentColor">
      <path d="M20 19V13a3 3 0 0 1 3-3h79a3 3 0 0 1 3 3v94a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3v-5M20 25v4M20 49v4M20 59v35" />
      <rect x="17" y="19" width="6" height="6" rx="0.6" />
      <rect x="16" y="29" width="8" height="20" rx="0.6" />
      <rect x="17" y="53" width="6" height="6" rx="0.6" />
      <rect x="16" y="94" width="8" height="8" rx="0.6" />
      <rect x="32" y="22" width="35" height="35" rx="3" />
      <rect x="74" y="27" width="8" height="40" rx="1" />
      <rect x="89" y="27" width="8" height="40" rx="1" />
      <rect x="71" y="104" width="12" height="6" />
    </g>
    <g className="text-blue-500" stroke="currentColor">
      <rect x="42" y="32" width="15" height="15" />
      <path d="M45 28v4M49.5 28v4M54 28v4M45 47v4M49.5 47v4M54 47v4M38 35h4M38 39.5h4M38 44h4M57 35h4M57 39.5h4M57 44h4" />
      <rect x="32" y="66" width="35" height="7" rx="1" />
      <rect x="32" y="79" width="35" height="7" rx="1" />
      <rect x="32" y="92" width="35" height="7" rx="1" />
      <circle cx="88" cy="88" r="6.5" />
      <path d="M26 15.5h0M99 15.5h0M26 104.5h0M99 104.5h0" />
    </g>
  </svg>
);

// The devices by the side they stand on, each with its place on the board.
const sidesOf = ({ cpu, graphics = [], cards = [], ports = [], nvme = [], memory, drives = [], more = (n) => t('and {n} more', { n }), onMore = {} }) => {
  // The first few of a list and, past them, one line for the others.
  const few = (list, max, at, onClick) => (list.length <= max ? list
    : [...list.slice(0, max - 1), { key: `${at}-more`, name: more(list.length - max + 1), onClick }]).map((d) => ({ ...d, at }));
  const slots = few(cards, MAX_LEFT, 'slot', onMore.cards);
  const sockets = few(ports, MAX_LEFT, 'port', onMore.ports);
  const others = (cpu ? 1 : 0) + graphics.length + slots.length + sockets.length;
  const beside = Math.min(nvme.length, MAX_LEFT);
  const over = others + beside > FULL_LEFT && 1 + Math.min(drives.length, MAX_DRIVES) + beside < others + beside;
  const sticks = few(nvme, over ? Math.max(MAX_LEFT, MAX_DRIVES - drives.length) : MAX_LEFT, over ? 'nvmeR' : 'nvme', onMore.nvme);
  const tidy = (l) => l.filter(Boolean).map((d) => ({ ...d, pills: (d.pills || []).filter((p) => p && p.text) }));
  return {
    left: tidy([cpu && { ...cpu, key: 'cpu', at: 'cpu' }, ...graphics.map((d) => ({ ...d, at: 'igpu' })), ...slots, ...(over ? [] : sticks), ...sockets]),
    right: tidy([memory && { ...memory, key: 'ram', at: 'ram' }, ...(over ? sticks : []), ...few(drives, MAX_DRIVES, 'sata', onMore.drives)]),
  };
};

const Reading = ({ p, big }) => (
  <span title={p.title} className={`px-1.5 py-px rounded-md ${big ? 'text-[11px] leading-4' : 'text-[10px] leading-[14px]'} font-medium tabular-nums whitespace-nowrap ${TONES[p.tone || '']}`}>{p.text}</span>
);

const Row = ({ part, side, big }) => {
  const Tag = part.onClick ? 'button' : 'div';
  const end = side === 'left';
  return (
    <Tag type={part.onClick ? 'button' : undefined} onClick={part.onClick} title={[part.name, part.title].filter(Boolean).join(' · ')} data-at={part.at}
      className={`oui-board-item relative z-10 flex flex-col gap-0.5 min-w-0 max-w-full ${end ? 'items-end text-right self-end' : 'items-start text-left self-start'}`}>
      {/* What it is, not which one: "NVMe 1" is in the tooltip (the owner,
          2026-12-26), and stands here only where the device has no name. */}
      <span className={`max-w-full ${big ? 'line-clamp-2 break-words text-[13px] leading-5' : 'block truncate text-[11px] leading-4'} font-medium text-gray-900 dark:text-white`}>{part.type || part.name}</span>
      {part.pills.length > 0 && (
        <span className={`flex flex-wrap gap-1 ${end ? 'justify-end' : ''}`}>
          {part.pills.map((p) => <Reading key={p.text} p={p} big={big} />)}
        </span>
      )}
    </Tag>
  );
};

// The devices as a short list, where the drawing has no room for them beside
// it or the picture is somebody's own: the name, its readings at the right.
export const BoardList = ({ className = '', ...devices }) => {
  const { left, right } = sidesOf(devices);
  return (
    <ul className={`oui-board-list min-w-0 divide-y divide-gray-200/70 dark:divide-white/[0.07] ${className}`}>
      {[...left, ...right].map((part) => {
        const Tag = part.onClick ? 'button' : 'div';
        return (
          <li key={`${part.at}-${part.key}`}>
            <Tag type={part.onClick ? 'button' : undefined} onClick={part.onClick} title={[part.name, part.title].filter(Boolean).join(' · ')}
              className="w-full flex flex-wrap items-center gap-x-3 gap-y-1 py-1.5 text-left">
              <span className="min-w-0 text-[13px] leading-5 font-medium text-gray-900 dark:text-white wrap-anywhere">{part.type || part.name}</span>
              {part.pills.length > 0 && <span className="ml-auto flex flex-wrap justify-end gap-1">{part.pills.map((p) => <Reading key={p.text} p={p} big />)}</span>}
            </Tag>
          </li>
        );
      })}
    </ul>
  );
};

// One side: devices at the same part of the board close together, the groups
// spread over the board's own height, or what they need where that is more: not over
// a taller box, which made the lines long (the owner, 2026-12-26).
const Side = ({ parts, side, big }) => {
  const groups = [];
  parts.forEach((p) => {
    const last = groups[groups.length - 1];
    if (last && last[0].at === p.at) last.push(p); else groups.push([p]);
  });
  return (
    <div className="flex flex-col justify-between gap-3 min-w-0 py-1">
      {groups.map((g) => (
        <div key={g[0].at} className="flex flex-col gap-1.5 min-w-0">{g.map((p) => <Row key={p.key} part={p} side={side} big={big} />)}</div>
      ))}
    </div>
  );
};

// The lines, from where the names and the drawing really are: a stub from each
// name, the names of one part gathered on an upright line, and from its middle
// one line to the part.
const linesOf = (box, pic, spots, big) => {
  const b = box.getBoundingClientRect();
  const p = pic.getBoundingClientRect();
  if (!b.width || !p.width) return [];
  const groups = {};
  box.querySelectorAll('.oui-board-item').forEach((el) => {
    const r = el.getBoundingClientRect();
    const left = r.left < p.left;
    const g = groups[el.dataset.at] || (groups[el.dataset.at] = { left, rows: [] });
    g.rows.push({ x: (left ? r.right + 6 : r.left - 6) - b.left, y: r.top + (big ? 10 : 8) - b.top });
  });
  return Object.keys(groups).map((at) => {
    const { left, rows } = groups[at];
    const x = left ? p.left - b.left - 4 : p.right - b.left + 4;
    const ys = rows.map((r) => r.y);
    const top = Math.min(...ys);
    const bottom = Math.max(...ys);
    const tx = p.left - b.left + (spots[at][0] / 120) * p.width;
    const ty = p.top - b.top + (spots[at][1] / 120) * p.height;
    // Leaves the upright line as near to the part as it reaches.
    const from = Math.min(bottom, Math.max(top, ty));
    const d = rows.map((r) => `M${r.x.toFixed(1)} ${r.y.toFixed(1)}H${x.toFixed(1)}`).join('')
      + (bottom > top ? `M${x.toFixed(1)} ${top.toFixed(1)}V${bottom.toFixed(1)}` : '')
      + `M${x.toFixed(1)} ${from.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`;
    return { at, d, tx, ty };
  });
};

//   graphics   built into the processor; a graphics card is one of `cards`
//   ports      the network sockets on the edge (onboard and USB)
//   drives     on SATA and SAS
//   onMore     { cards, ports, nvme, drives }: a press on "and 3 more"
//   onWide     called with true while the names are shown, to read them again
//              only then
//   drawing    the app's own picture of a board in place of this one, laid out
//              much the same; lineClass then the colour of the lines and `at`
//              where they end in it, { cpu: [x, y] } of 120 x 120
//   large      a bigger drawing and bigger names where the box has the room
//   list       too narrow for names beside it: the drawing smaller, and under it
//              the devices as a list (BoardList). The box then has the height
//              it needs
//   board      the mainboard's name, over the middle of the drawing (shortBoard);
//              boardTitle its full one, for the tooltip
//   children   laid over the drawing (a button to choose a picture)
const BoardView = ({ onWide, drawing, at, lineClass = 'text-blue-500 dark:text-blue-400', large, list, board, boardTitle, children, ...devices }) => {
  const box = useRef(null);
  const pic = useRef(null);
  const [wide, setWide] = useState(false);
  const [big, setBig] = useState(false);
  const [share, setShare] = useState(SHARE);
  // How far the drawing reaches over the names beside it, in px.
  const [over, setOver] = useState(0);
  const [lines, setLines] = useState([]);
  useEffect(() => { if (onWide) onWide(wide); }, [wide]);

  const had = useRef({});
  const measure = () => {
    const el = box.current;
    if (!el) return;
    const enough = (width, was) => el.clientWidth >= width - (was ? KEEP : 0);
    const w = enough(MIN_WIDTH, had.current.w);
    const l = !!large && enough(LARGE_WIDTH, had.current.l);
    had.current = { w, l };
    setWide(w);
    setBig(l);
    if (l) setShare(Math.round(Math.min(TALL_SHARE, Math.max(SHARE, (el.clientHeight - (board ? NAME_HEIGHT : 0)) / el.clientWidth)) * 200) / 200);
    const beside = w && pic.current && pic.current.previousElementSibling;
    setOver(beside && board ? Math.max(0, Math.round(beside.getBoundingClientRect().top - pic.current.getBoundingClientRect().top)) : 0);
    const next = w && pic.current ? linesOf(el, pic.current, { ...AT, ...at }, l) : [];
    setLines((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
  };
  // After every render (a reading can make a name wider), and on every change
  // of size.
  useLayoutEffect(measure);
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const ro = new ResizeObserver(() => requestAnimationFrame(measure));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  const parts = wide ? sidesOf(devices) : null;
  const name = (className, style) => board && (
    <p title={boardTitle || board} style={style} className={`oui-board-name truncate text-center ${big ? 'text-sm' : 'text-[13px]'} leading-6 h-6 font-semibold text-gray-900 dark:text-white ${className}`}>{board}</p>
  );
  if (list && !wide) {
    return (
      <div ref={box}>
        {name('pl-2')}
        <div ref={pic} className="group/pic relative w-full max-w-56 aspect-square mx-auto">
          <div className="absolute inset-0">{drawing || <BoardDrawing />}</div>
          {children}
        </div>
        <BoardList {...devices} className="mt-3" />
      </div>
    );
  }
  return (
    <div ref={box} style={wide && big ? { gridTemplateColumns: `minmax(0,1fr) minmax(15rem,${share * 100}%) minmax(0,1fr)` } : undefined}
      className={wide ? `relative h-full grid content-center ${big ? '' : 'grid-cols-[minmax(0,1fr)_minmax(9rem,34%)_minmax(0,1fr)]'} gap-x-7` : 'absolute inset-0'}>
      {/* On the drawing's upper edge, also where that has grown. */}
      {wide ? name('col-span-3', { marginTop: -over, marginBottom: over, paddingLeft: '1.6%' }) : name('absolute inset-x-0 top-0 pl-2')}
      {wide && <Side parts={parts.left} side="left" big={big} />}
      {/* What it grows by is no height it asks for: else it would hold its box
          at that height once it had it. */}
      <div ref={pic} style={wide && big && share > SHARE ? { marginBlock: `${(SHARE / share - 1) * 50}%` } : undefined} className={`group/pic ${wide ? 'relative w-full aspect-square self-center' : board ? 'absolute inset-x-0 bottom-0 top-6' : 'absolute inset-0'}`}>
        <div className="absolute inset-0">{drawing || <BoardDrawing />}</div>
        {children}
      </div>
      {wide && <Side parts={parts.right} side="right" big={big} />}
      {wide && (
        <svg className={`absolute inset-0 w-full h-full pointer-events-none ${lineClass}`} fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" aria-hidden="true">
          {lines.map((l) => (
            <g key={l.at}>
              <path d={l.d} opacity="0.75" />
              <circle cx={l.tx} cy={l.ty} r="3" fill="currentColor" stroke="none" />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
};

export default BoardView;
