import { h } from 'preact';

// Small line drawings that say what a choice does: where the data goes, who
// reaches whom. In the accent (text-blue-*) and, for what protects, green; so
// they follow the app's colour and work in light and dark. Never an ornament:
// a picture that would say nothing is left out.
//
// All are aria-hidden: the words beside a drawing say the same.

const A = 'text-blue-500';
const G = 'text-green-600 dark:text-green-500';
const M = 'text-gray-400 dark:text-gray-500';

const Box = ({ x, y, w, h: hh, r = 3.5, o = 0.2, c = A, dash }) => (
  <rect x={x} y={y} width={w} height={hh} rx={r} fill="currentColor" fill-opacity={o} stroke="currentColor" stroke-width="1.6" stroke-dasharray={dash} className={c} />
);
const Line = ({ d, c = A, w = 1.8, dash, o }) => (
  <path d={d} stroke="currentColor" stroke-width={w} stroke-linecap="round" stroke-linejoin="round" stroke-dasharray={dash} opacity={o} className={c} />
);
// A computer (a screen on a foot), a small machine box, a router, the globe.
const Screen = ({ x, y, c = A, o = 0.2 }) => (
  <g><Box x={x} y={y} w={18} h={12} r={2} c={c} o={o} /><Line d={`M${x + 9} ${y + 12}v3M${x + 5} ${y + 15.5}h8`} c={c} /></g>
);
const Router = ({ x, y, c = A }) => (
  <g><Box x={x} y={y} w={20} h={8} r={2} c={c} /><Line d={`M${x + 4} ${y}v-6M${x + 16} ${y}v-6`} c={c} /><Line d={`M${x + 4} ${y + 4}h2M${x + 9} ${y + 4}h2`} c={c} /></g>
);
const Globe = ({ x, y, r = 8, c = A }) => (
  <g className={c} stroke="currentColor" stroke-width="1.6">
    <circle cx={x} cy={y} r={r} fill="currentColor" fill-opacity=".2" />
    <path d={`M${x - r} ${y}h${r * 2}`} /><ellipse cx={x} cy={y} rx={r * 0.45} ry={r} />
  </g>
);
const Folder = ({ x, y, w = 24, c = A, o = 0.2 }) => (
  <path d={`M${x} ${y + 3}a2.5 2.5 0 0 1 2.5-2.5h${w * 0.28}l3 3h${w * 0.72 - 8}a2.5 2.5 0 0 1 2.5 2.5v${w * 0.5}a2.5 2.5 0 0 1-2.5 2.5h-${w - 5}a2.5 2.5 0 0 1-2.5-2.5z`}
    fill="currentColor" fill-opacity={o} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" className={c} />
);
const Shield = ({ x, y, s = 1, c = G }) => (
  <g className={c} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M13 0l13 4.6v9.6c0 8.6-5.4 15-13 18.8C5.4 29.2 0 22.8 0 14.2V4.6z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
    <path d="M7.5 16l4 4 7.5-8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
  </g>
);
const four = (last) => [0, 1].map((i) => [0, 1].map((j) => <Box key={`${i}${j}`} x={10 + i * 18} y={9 + j * 18} w={15} h={15} c={i && j && last ? last : A} />));

const PICTURES = {
  // File systems: plain blocks; long blocks at speed; layers with a clock
  // (snapshots); blocks under a shield (checked and repaired).
  blocks: () => <g transform="translate(6 0)">{[0, 1, 2].map((i) => [0, 1].map((j) => <Box key={`${i}${j}`} x={8 + i * 18} y={9 + j * 18} w={15} h={15} />))}</g>,
  fast: () => <g><Box x={22} y={8} w={54} h={15} o={0.3} /><Box x={22} y={29} w={40} h={15} o={0.3} /><Line d="M6 12h10M10 19h6M6 33h10M10 40h6" o=".6" /></g>,
  layers: () => <g><Box x={34} y={5} w={34} h={26} o={0.08} /><Box x={26} y={12} w={34} h={26} o={0.14} /><Box x={18} y={19} w={34} h={27} o={0.3} /><Line d="M28 32.5a7 7 0 1 0 14 0a7 7 0 1 0-14 0M35 28.5v4l2.8 1.8" /></g>,
  guarded: () => <g>{four(G)}<Shield x={49} y={9} /></g>,

  // Networks.
  bridge: () => <g><Router x={32} y={11} c={M} /><Line d="M42 19v9M14 28h56M14 28v4M42 28v4M70 28v4" /><Screen x={5} y={32} c={M} o={0.1} /><Screen x={33} y={32} /><Screen x={61} y={32} /></g>,
  nat: () => <g><Globe x={12} y={26} /><Line d="M22 26h8" /><Box x={30} y={16} w={16} h={20} /><Line d="M34 21h8M34 26h8" /><Line d="M46 26h8M54 14v24M54 14h5M54 38h5" /><Box x={59} y={8} w={20} h={12} r={2} /><Box x={59} y={32} w={20} h={12} r={2} /></g>,
  isolated: () => <g><rect x="12" y="6" width="60" height="40" rx="8" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3" className={G} /><Box x={19} y={19} w={16} h={12} r={2} /><Box x={49} y={19} w={16} h={12} r={2} /><Line d="M35 25h14" /></g>,
  vlan: () => <g><Line d="M6 14h72" c={M} w={2.4} /><Line d="M6 26h72" w={2.4} /><Line d="M6 38h72" c={G} w={2.4} /><Box x={24} y={6} w={12} h={40} r={3} o={0.15} c={M} /><circle cx="58" cy="26" r="5" fill="currentColor" className={A} /></g>,
  bond: () => <g><Box x={6} y={16} w={18} h={20} /><Box x={60} y={16} w={18} h={20} c={M} /><Line d="M24 21h36" w={2.4} /><Line d="M24 31h36" c={G} w={2.4} dash="5 4" /></g>,
  containers: () => <g><Box x={12} y={28} w={17} h={15} r={2} /><Box x={33} y={28} w={17} h={15} r={2} /><Box x={54} y={28} w={17} h={15} r={2} /><Box x={33} y={9} w={17} h={15} r={2} o={0.35} /><Line d="M17 32v7M20.5 32v7M24 32v7M38 32v7M41.5 32v7M45 32v7M59 32v7M62.5 32v7M66 32v7M38 13v7M41.5 13v7M45 13v7" w={1.2} /></g>,

  // What runs in a machine: windows, an older screen, a rack, a prompt, open.
  windows: () => <g><Box x={14} y={7} w={56} h={38} r={4} o={0.08} /><Line d="M14 15h56" /><Box x={21} y={21} w={24} h={17} r={2.5} o={0.3} /><Box x={50} y={21} w={13} h={17} r={2.5} /><Line d="M60 11h1M65 11h1" /></g>,
  oldscreen: () => <g><Box x={20} y={5} w={44} h={32} r={4} /><Box x={26} y={10} w={32} h={21} r={2} o={0.08} /><Line d="M34 37l-3 8h22l-3-8" /></g>,
  rack: () => <g>{[6, 20, 34].map((y) => <g key={y}><Box x={16} y={y} w={52} h={11} r={2.5} /><Line d={`M22 ${y + 5.5}h10`} /><circle cx="61" cy={y + 5.5} r="1.7" fill="currentColor" className={G} /></g>)}</g>,
  prompt: () => <g><Box x={14} y={7} w={56} h={38} r={4} o={0.12} /><Line d="M24 18l8 7-8 7M37 33h14" w={2.2} /></g>,
  blank: () => <g><Box x={18} y={7} w={48} h={30} r={4} o={0.08} dash="5 4" /><Line d="M42 37v7M33 45h18" /><Line d="M37.5 18.5a4.5 4.5 0 1 1 6.5 4q-2 1-2 3M42 29.5v.1" w={2} /></g>,

  // What is backed up.
  folders: () => <g><Folder x={12} y={7} w={32} o={0.1} /><Folder x={24} y={17} w={38} o={0.3} /></g>,
  computer: () => <g><Box x={12} y={8} w={38} h={25} r={3} /><Line d="M31 33v7M22 41h18" /><Line d="M55 21h16M66 16l5 5-5 5" /></g>,
  share: () => <g><Folder x={8} y={14} w={30} o={0.3} /><Line d="M42 26h8M50 12v28M50 12h6M50 40h6" /><Box x={56} y={6} w={20} h={12} r={2} /><Box x={56} y={34} w={20} h={12} r={2} /></g>,
  machines: () => <g><Box x={10} y={8} w={64} h={36} r={5} o={0.07} /><Box x={17} y={16} w={21} h={15} r={2} o={0.3} /><Box x={46} y={16} w={21} h={15} r={2} o={0.3} /><Line d="M27.5 31v4M22 36h11M56.5 31v4M51 36h11" /></g>,
  apps: () => <g>{[0, 1, 2].map((i) => [0, 1].map((j) => <Box key={`${i}${j}`} x={14 + i * 20} y={7 + j * 20} w={16} h={16} r={5} o={(i + j) % 2 ? 0.12 : 0.32} />))}</g>,

  // What is set up: a router with its devices, mail, a lock, films and music,
  // a clock that goes back (copies of an earlier state).
  router: () => <g><Globe x={13} y={14} /><Line d="M21 14h12" /><Router x={34} y={15} /><Line d="M44 23v8M20 31h48M20 31v4M44 31v4M68 31v4" /><Box x={12} y={35} w={16} h={11} r={2} /><Box x={36} y={35} w={16} h={11} r={2} /><Box x={60} y={35} w={16} h={11} r={2} /></g>,
  mail: () => <g><Box x={14} y={10} w={50} h={32} r={4} /><Line d="M15 14l24 16 24-16" /><circle cx="66" cy="12" r="7" fill="currentColor" className="text-green-600 dark:text-green-500" /><path d="M62.8 12l2.3 2.3 4-4.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></g>,
  lock: () => <g><Box x={24} y={22} w={36} h={25} r={5} /><Line d="M31 22v-6a11 11 0 0 1 22 0v6" w={2.2} /><circle cx="42" cy="33" r="3" fill="currentColor" className={G} /><Line d="M42 35v5" c={G} w={2.2} /></g>,
  media: () => <g><Box x={10} y={9} w={46} h={31} r={4} /><path d="M28 18l13 6.5-13 6.5z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" className={A} /><Line d="M66 36V17l10-3v19" /><circle cx="63" cy="36.5" r="3.2" fill="currentColor" className={A} /><circle cx="73" cy="33.5" r="3.2" fill="currentColor" className={A} /></g>,
  back: () => <g><Box x={8} y={13} w={26} h={26} o={0.1} /><Line d="M59 10a16 16 0 1 1-15.5 12" w={2.2} /><Line d="M42 14l1.5 8.5 8-2.5" w={2.2} /><Line d="M59 17v9.5l6 4" w={2} /><Line d="M15 21h12M15 27h8" /></g>,

  // Empty pages and finished work.
  drive: () => <g><Box x={24} y={4} w={36} h={44} r={5} o={0.12} /><circle cx="42" cy="21" r="11" stroke="currentColor" stroke-width="1.6" className={A} /><circle cx="42" cy="21" r="2.5" fill="currentColor" className={A} /><Line d="M42 21l-8 14" /><circle cx="54" cy="42" r="1.6" fill="currentColor" className={A} /></g>,
  done: () => <Shield x={24} y={3} s={1.38} />,
};

export const DRAWINGS = Object.keys(PICTURES);

// name: one of DRAWINGS; an unknown one draws nothing. width in px, the
// height follows (84 x 52).
export const Drawing = ({ name, width = 84, className = '' }) => {
  const draw = PICTURES[name];
  if (!draw) return null;
  return (
    <svg width={width} height={(width * 52) / 84} viewBox="0 0 84 52" fill="none" aria-hidden="true" data-drawing={name} className={`shrink-0 ${className}`}>
      {draw()}
    </svg>
  );
};

// A row of small drives: what each one holds, in the colours of the
// CapacityBar.
//
//   roles    one letter a drive: d data, p protection (a parity or a copy),
//            - left out
//   how      stripe   every file is spread over all of them (bands across)
//            chain    joined end to end: filled one after the other, an arrow
//                     to the next
//            apart    each on its own, room between them
//            left out: drives side by side
//   max      as many as are drawn; more end in three dots
const DW = 15;
export const DriveRow = ({ roles, how, max = 6, className = '' }) => {
  const all = String(roles || '').split('');
  // Shortened in the middle of the data drives, so the protection stays seen.
  const cut = all.length > max;
  const list = cut ? [...all.slice(0, Math.ceil(max / 2) - 1), '…', ...all.slice(all.length - Math.floor(max / 2))] : all;
  const gap = how === 'chain' ? 11 : how === 'apart' ? 9 : 4;
  const wide = list.length * DW + Math.max(0, list.length - 1) * gap;
  const at = (i) => i * (DW + gap);
  return (
    <svg width={wide} height="30" viewBox={`0 0 ${wide} 30`} fill="none" aria-hidden="true" data-drives={all.join('')} data-how={how || undefined} className={`shrink-0 max-w-full ${className}`}>
      {how === 'stripe' && [8, 13, 18].map((y) => <path key={y} d={`M2 ${y}H${wide - 2}`} stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 2" className={A} />)}
      {list.map((c, i) => {
        const x = at(i);
        if (c === '…') return <g key={i} className={M}>{[3, 7.5, 12].map((d) => <circle key={d} cx={x + d} cy="15" r="1.4" fill="currentColor" />)}</g>;
        // Joined end to end: the first is full, the next half, the rest wait.
        const rows = how === 'chain' ? (i === 0 ? 3 : i === 1 ? 1 : 0) : 3;
        return (
          <g key={i} className={c === 'p' ? G : c === '-' ? M : A}>
            <rect x={x + 0.75} y="1.75" width={DW - 1.5} height="26.5" rx="3" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.5" />
            {[0, 1, 2].slice(3 - rows).map((r) => <rect key={r} x={x + 3.5} y={6.5 + r * 5} width={DW - 7} height="3" rx="1" fill="currentColor" />)}
            <circle cx={x + DW / 2} cy="24.2" r="1.4" fill="currentColor" />
            {how === 'chain' && i < list.length - 1 && <path d={`M${x + DW + 2} 15h6.5M${x + DW + 6} 12l3 3-3 3`} stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />}
          </g>
        );
      })}
    </svg>
  );
};

export default Drawing;
