import { h } from 'preact';
import { t } from '../i18n';

// Small line drawings that say what a choice does: where the data goes, who
// reaches whom. In the accent (text-blue-*) and, for what protects, green; so
// they follow the app's colour and work in light and dark. Never an ornament:
// a picture that would say nothing is left out.
//
// All are aria-hidden: the words beside a drawing say the same.

const A = 'text-blue-500';
const G = 'text-green-600 dark:text-green-500';
const M = 'text-gray-400 dark:text-gray-500';
// What protects, in the drawings of drives and the CapacityBar: green, or
// violet where the accent is green itself (theme.js, --accent-safe).
export const SAFE_TEXT = 'text-[rgb(var(--accent-safe,22_163_74))]';
export const SAFE_BG = 'bg-[rgb(var(--accent-safe,22_163_74))]';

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
// A small server, a file, a phone, waves of a radio, an arrow between two things.
const Server = ({ x, y, c = A }) => (
  <g><Box x={x} y={y} w={20} h={24} r={3} c={c} /><Line d={`M${x + 4} ${y + 8}h12M${x + 4} ${y + 16}h12`} c={c} /></g>
);
const Page = ({ x, y, w = 24, h: hh = 32, c = A, o = 0.2 }) => (
  <g><path d={`M${x + 3} ${y}h${w - 10}l7 7v${hh - 10}a3 3 0 0 1-3 3h-${w - 6}a3 3 0 0 1-3-3v-${hh - 6}a3 3 0 0 1 3-3z`} fill="currentColor" fill-opacity={o} stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" className={c} /><Line d={`M${x + w - 7} ${y}v7h7`} c={c} w={1.6} /></g>
);
const Phone = ({ x, y, c = A, o = 0.2 }) => <g><Box x={x} y={y} w={16} h={28} r={3.5} c={c} o={o} /><Line d={`M${x + 6} ${y + 24}h4`} c={c} /></g>;
const Waves = ({ x, y, c = A }) => <g><Line d={`M${x - 11} ${y - 7}a16 16 0 0 1 22 0M${x - 6} ${y - 2}a9 9 0 0 1 12 0`} c={c} /><circle cx={x} cy={y + 3} r="1.8" fill="currentColor" className={c} /></g>;
const Right = ({ x, y, w = 16, c = A }) => <Line d={`M${x} ${y}h${w}M${x + w - 5} ${y - 4}l5 4-5 4`} w={2.2} c={c} />;
const Left = ({ x, y, w = 16, c = A }) => <Line d={`M${x + w} ${y}h-${w}M${x + 5} ${y - 4}l-5 4 5 4`} w={2.2} c={c} />;
const Battery = ({ x, y, c = A }) => (
  <g><Box x={x} y={y} w={22} h={30} r={4} c={c} o={0.12} /><Line d={`M${x + 7} ${y - 3}h8`} c={c} w={2.4} /><path d={`M${x + 12.5} ${y + 6}l-6 10h4.5l-1.5 8 6-10h-4.5z`} fill="currentColor" className={G} /></g>
);
const Key = ({ x, y, c = A }) => <g><circle cx={x} cy={y} r="6.5" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" className={c} /><Line d={`M${x + 6.5} ${y}h19M${x + 19} ${y}v6M${x + 25} ${y}v5`} c={c} w={2.2} /></g>;
const Camera = ({ x, y, c = A }) => <g><Box x={x} y={y} w={30} h={16} r={5} c={c} /><circle cx={x + 22} cy={y + 8} r="3.6" stroke="currentColor" stroke-width="1.6" className={c} /><Line d={`M${x + 12} ${y + 16}v7M${x + 4} ${y + 25}h16`} c={c} /></g>;
const Clock = ({ x, y, r = 10, c = A }) => <g><circle cx={x} cy={y} r={r} fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.8" className={c} /><Line d={`M${x} ${y - r * 0.55}v${r * 0.55}l${r * 0.4} ${r * 0.25}`} c={c} /></g>;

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

  // What runs in a machine: windows, an older screen, a rack, a prompt, the
  // Windows sign, the same in a server, Linux's penguin (as MachinePicture has
  // it), open.
  windows: () => <g><Box x={14} y={7} w={56} h={38} r={4} o={0.08} /><Line d="M14 15h56" /><Box x={21} y={21} w={24} h={17} r={2.5} o={0.3} /><Box x={50} y={21} w={13} h={17} r={2.5} /><Line d="M60 11h1M65 11h1" /></g>,
  oldscreen: () => <g><Box x={20} y={5} w={44} h={32} r={4} /><Box x={26} y={10} w={32} h={21} r={2} o={0.08} /><Line d="M34 37l-3 8h22l-3-8" /></g>,
  rack: () => <g>{[6, 20, 34].map((y) => <g key={y}><Box x={16} y={y} w={52} h={11} r={2.5} /><Line d={`M22 ${y + 5.5}h10`} /><circle cx="61" cy={y + 5.5} r="1.7" fill="currentColor" className={G} /></g>)}</g>,
  prompt: () => <g><Box x={14} y={7} w={56} h={38} r={4} o={0.12} /><Line d="M24 18l8 7-8 7M37 33h14" w={2.2} /></g>,
  winsign: () => <g>{[21, 43].map((x) => [5, 27].map((y) => <Box key={`${x}${y}`} x={x} y={y} w={19} h={19} r={2.5} o={0.3} />))}</g>,
  winserver: () => (
    <g>
      <Box x={14} y={4} w={56} h={10} r={2.5} /><Line d="M20 9h12" /><circle cx="63" cy="9" r="1.7" fill="currentColor" className={G} />
      <Box x={14} y={17} w={56} h={31} r={3.5} o={0.08} /><circle cx="63" cy="23" r="1.7" fill="currentColor" className={G} />
      {[31, 43].map((x) => [21.5, 33.5].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="10" height="10" rx="1.5" fill="currentColor" className={A} />))}
    </g>
  ),
  linux: () => (
    <g className={A} fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <path fill-rule="evenodd" d="M42 4.3c-5.89 0-9.3 4.22-9.3 9.61 0 3.72-0.74 6.08-3.22 9.61C26.19 28.17 24.02 32.2 24.02 36.85c0 4.65 3.1 8.68 17.98 8.68s17.98-4.03 17.98-8.68c0-4.65-2.17-8.68-5.46-13.33-2.48-3.53-3.22-5.89-3.22-9.61C51.3 8.52 47.89 4.3 42 4.3zM42 22.9c-3.41 0-5.27 1.74-6.51 4.65-1.24 2.98-2.79 5.58-2.79 8.99 0 3.72 3.41 5.89 9.3 5.89s9.3-2.17 9.3-5.89c0-3.41-1.55-6.01-2.79-8.99C47.27 24.64 45.41 22.9 42 22.9z" />
      <path d="M38.78 12.98v0.93M45.22 12.98v0.93M39.83 17.94l2.17 1.86 2.17-1.86" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <path d="M25.26 42.12c-1.86 2.48 1.24 4.96 5.58 4.96s7.44-1.24 6.82-3.1M58.74 42.12c1.86 2.48-1.24 4.96-5.58 4.96s-7.44-1.24-6.82-3.1" stroke-linecap="round" fill="none" />
    </g>
  ),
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

  // Apps. Power: a UPS on its cable, with a network card, shared by another
  // device; a plug on its own.
  upscable: () => <g><Battery x={10} y={12} /><Line d="M32 34h8q4 0 4-4v-6q0-4 4-4h6" w={2.2} /><Server x={55} y={13} /></g>,
  upsnetwork: () => <g><Battery x={8} y={12} /><Line d="M30 27h5M49 27h6" /><Router x={32} y={23} c={M} /><Server x={56} y={14} /></g>,
  upsshared: () => <g><Battery x={4} y={12} c={M} /><Line d="M26 27h5" c={M} /><Server x={32} y={15} c={M} /><Right x={54} y={27} w={7} /><Server x={63} y={15} /></g>,
  plug: () => <g><path d="M30 20h24v7a12 12 0 0 1-24 0z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><Line d="M36 20V9M48 20V9M42 39v8" w={2.4} /></g>,
  meter: () => <g><path d="M20 40a24 24 0 1 1 44 0" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" className={A} /><Line d="M42 31l10-11M42 11v4M26 18l2.5 2.5M22 32h4M58 32h4" /><circle cx="42" cy="31" r="3" fill="currentColor" className={A} /></g>,
  // Reach: the nearest place, one picked on the map.
  nearest: () => <g><Server x={8} y={14} /><Line d="M31 26h12" dash="1 5" w={2.2} /><path d="M58 42c-7-8-11-13-11-19a11 11 0 0 1 22 0c0 6-4 11-11 19z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><circle cx="58" cy="23" r="3.6" fill="currentColor" className={A} /></g>,
  picklist: () => <g>{[8, 21, 34].map((y, i) => <g key={y}><Box x={16} y={y} w={52} h={10} r={3} o={i === 1 ? 0.35 : 0.08} c={i === 1 ? A : M} /><circle cx="23" cy={y + 5} r="2" fill="currentColor" className={i === 1 ? A : M} /></g>)}</g>,
  globe: () => <Globe x={42} y={26} r={19} />,
  // WiFi: sends one, joins one.
  wifisend: () => <g><Waves x={42} y={17} /><Server x={32} y={25} /><Phone x={8} y={18} c={M} /><Phone x={60} y={18} c={M} /></g>,
  wifijoin: () => <g><Router x={8} y={26} c={M} /><Waves x={18} y={13} c={M} /><Left x={34} y={26} w={14} /><Server x={54} y={14} /></g>,
  // Two sides: both ways, only there, only here.
  bothways: () => <g><Server x={8} y={14} /><Right x={34} y={20} /><Left x={34} y={32} /><Server x={56} y={14} c={M} /></g>,
  sending: () => <g><Server x={8} y={14} /><Right x={34} y={26} /><Server x={56} y={14} c={M} /></g>,
  receiving: () => <g><Server x={8} y={14} /><Left x={34} y={26} /><Phone x={58} y={12} c={M} /></g>,
  // From outside: home only, all traffic through home, only this device; a
  // tunnel, devices in one net.
  tohome: () => <g><Phone x={6} y={12} c={M} /><Right x={26} y={26} w={14} /><path d="M46 25l15-13 15 13M50 23v18h22V23" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" className={A} /><Line d="M61 41v-9" /></g>,
  throughhome: () => <g><Phone x={3} y={12} c={M} /><Right x={22} y={26} w={8} /><path d="M33 25l11-10 11 10M36 23v15h16V23" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" className={A} /><Right x={56} y={26} w={8} /><Globe x={74} y={26} r={7.5} /></g>,
  todevice: () => <g><Phone x={12} y={12} c={M} /><Right x={34} y={26} /><Server x={56} y={14} /></g>,
  tunnel: () => <g><Phone x={6} y={12} /><Box x={26} y={19} w={32} h={14} r={7} o={0.12} c={G} /><Line d="M30 26h24" dash="3 4" c={G} /><Server x={62} y={14} /></g>,
  mesh: () => <g><Line d="M42 12L18 38M42 12l24 26M18 38h48" c={M} /><circle cx="42" cy="12" r="7" fill="currentColor" className={A} /><circle cx="18" cy="38" r="7" fill="currentColor" className={A} /><circle cx="66" cy="38" r="7" fill="currentColor" className={A} /></g>,
  // Files found bad: locked away, only told.
  quarantine: () => <g><Page x={30} y={9} c="text-red-500" /><Box x={20} y={4} w={44} h={44} r={5} o={0.04} c={M} /><Line d="M31 4v44M42 4v44M53 4v44" c={M} /></g>,
  trashed: () => <g><Page x={32} y={3} w={20} h={20} c={M} /><Line d="M24 21h36" c="text-red-500" w={2.2} /><path d="M27 25h30l-2.2 19a3 3 0 0 1-3 2.6H32.2a3 3 0 0 1-3-2.6z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" className="text-red-500" /><Line d="M37 30.5l.8 10M47 30.5l-.8 10" c="text-red-500" /></g>,
  report: () => <g><Page x={16} y={9} c={M} /><path d="M50 33v-9a9 9 0 0 1 18 0v9l3 4H47z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><Line d="M57 41.5a2.5 2.5 0 0 0 4 0" /></g>,
  // Passwords: kept, asked for, none.
  key: () => <Key x={29} y={24} />,
  askkey: () => <g><Box x={12} y={16} w={60} h={20} r={5} o={0.1} /><circle cx="23" cy="26" r="2.2" fill="currentColor" className={A} /><circle cx="32" cy="26" r="2.2" fill="currentColor" className={A} /><circle cx="41" cy="26" r="2.2" fill="currentColor" className={A} /><Line d="M50 21v10" /></g>,
  unlocked: () => <g><Box x={24} y={24} w={36} h={23} r={5} /><Line d="M31 24v-8a10 10 0 0 1 19-4" w={2.2} /><circle cx="42" cy="35.5" r="3" fill="currentColor" className={A} /></g>,
  // Pages: files of your own, one written in the browser, one passed on.
  webpage: () => <g><Box x={12} y={6} w={60} h={40} r={4} o={0.08} /><Line d="M12 15h60M18 10.5h1M23 10.5h1" /><Box x={19} y={21} w={18} h={18} r={2} /><Line d="M43 23h22M43 30h22M43 37h14" /></g>,
  writing: () => <g><Box x={12} y={6} w={60} h={40} r={4} o={0.08} /><Line d="M12 15h60M20 23h24M20 30h16" /><path d="M42 39l2-7 16-16 5 5-16 16z" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /></g>,
  passon: () => <g><Globe x={13} y={26} /><Right x={24} y={26} w={8} /><Box x={35} y={16} w={14} h={20} r={3} o={0.35} /><Right x={52} y={26} w={8} /><Box x={63} y={18} w={17} h={16} r={3} c={M} /></g>,
  // Screens: a phone, a window for each app; with a shop, without.
  phone: () => <g><Phone x={26} y={3} o={0.12} /><Phone x={26} y={3} /><Phone x={46} y={18} c={M} /></g>,
  appwindows: () => <g><Box x={8} y={6} w={30} h={24} r={3} /><Line d="M8 12h30" /><Box x={44} y={12} w={30} h={24} r={3} /><Line d="M44 18h30" /><Box x={22} y={26} w={30} h={20} r={3} o={0.35} /><Line d="M22 32h30" /></g>,
  fullscreen: () => <g><Box x={12} y={6} w={60} h={40} r={4} o={0.1} /><Line d="M20 20v-6h7M57 14h7v6M64 32v6h-7M27 38h-7v-6" w={2.2} /></g>,
  shop: () => <g><path d="M24 17h36l3 28H21z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><Line d="M33 22v-7a9 9 0 0 1 18 0v7" /><path d="M38 28l10 5.5-10 5.5z" fill="currentColor" className={G} /></g>,
  // Lamps: as the drive does, on, off.
  lampsauto: () => <g><Box x={12} y={10} w={60} h={32} r={5} o={0.08} />{[24, 36, 48, 60].map((x, i) => <circle key={x} cx={x} cy="26" r="4" fill="currentColor" className={i === 1 ? A : i === 3 ? M : G} />)}</g>,
  lampson: () => <g><Box x={12} y={10} w={60} h={32} r={5} o={0.08} />{[24, 36, 48, 60].map((x) => <circle key={x} cx={x} cy="26" r="4" fill="currentColor" className={G} />)}</g>,
  lampsoff: () => <g><Box x={12} y={10} w={60} h={32} r={5} o={0.08} c={M} />{[24, 36, 48, 60].map((x) => <circle key={x} cx={x} cy="26" r="4" stroke="currentColor" stroke-width="1.6" className={M} />)}</g>,
  // Cameras: one; when something moves; all the time; never.
  camera: () => <Camera x={27} y={12} />,
  cameramotion: () => <g><Camera x={8} y={12} /><circle cx="60" cy="14" r="4" fill="currentColor" className={G} /><Line d="M60 19v12M60 31l-5 9M60 31l6 8M52 25l8-3 7 4" c={G} w={2.2} /></g>,
  cameraalways: () => <g><Camera x={8} y={12} /><Clock x={61} y={26} r={12} /></g>,
  cameraoff: () => <g><Camera x={27} y={12} c={M} /><Line d="M22 44L62 8" c="text-red-500" w={2.2} /></g>,
  // Television: channels from the internet, a list, an aerial.
  television: () => <g><Box x={14} y={8} w={56} h={33} r={4} o={0.12} /><path d="M37 17.5l12 7-12 7z" fill="currentColor" className={A} /><Line d="M31 46h22" w={2.2} /></g>,
  playlist: () => <g><Page x={26} y={6} w={32} h={40} o={0.1} /><Line d="M39 20h13M39 28h13M39 36h9" /><path d="M31 17.5l4 2.5-4 2.5zM31 25.5l4 2.5-4 2.5zM31 33.5l4 2.5-4 2.5z" fill="currentColor" className={A} /></g>,
  aerial: () => <g><Waves x={42} y={14} /><Line d="M42 19v26M32 45l10-22 10 22M36 36h12" w={2} /></g>,
  // When: each night, each hour, each week, by hand.
  nightly: () => <g><path d="M50 36a18 18 0 1 1-10-29 15 15 0 0 0 10 29z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><Line d="M60 10v6M57 13h6M66 24v4M64 26h4" /></g>,
  hourly: () => <Clock x={42} y={26} r={19} />,
  weekly: () => <g><Box x={16} y={9} w={52} h={37} r={5} o={0.1} /><Line d="M16 19h52M28 5v8M56 5v8" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={26 + i * 11} cy="27" r="2" fill="currentColor" className={M} />)}<circle cx="59" cy="37" r="4" fill="currentColor" className={A} /></g>,
  byhand: () => <g><circle cx="42" cy="26" r="19" fill="currentColor" fill-opacity=".15" stroke="currentColor" stroke-width="1.8" className={A} /><path d="M36 17l15 9-15 9z" fill="currentColor" className={A} /></g>,
  // Empty pages of the apps people live in.
  photo: () => <g><Box x={22} y={5} w={48} h={34} r={4} o={0.08} c={M} /><Box x={14} y={12} w={48} h={34} r={4} /><circle cx="25" cy="22" r="3.5" fill="currentColor" className={A} /><Line d="M16 41l13-12 9 8 9-10 13 13" /></g>,
  music: () => <g><Line d="M33 38V12l24-6v26" w={2.2} /><Line d="M33 19l24-6" /><circle cx="27" cy="38" r="6" fill="currentColor" className={A} /><circle cx="51" cy="32" r="6" fill="currentColor" className={A} /></g>,
  chat: () => <g><path d="M14 8h34a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H27l-8 7v-7h-5a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><path d="M58 20h11a5 5 0 0 1 5 5v11a5 5 0 0 1-5 5h-3v6l-7-6H45a5 5 0 0 1-5-4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" className={M} /><Line d="M19 17h24M19 23h15" /></g>,
  gamepad: () => <g><path d="M27 14h30c10 0 15 8 15 18 0 8-8 9-12 3l-3-4H27l-3 4c-4 6-12 5-12-3 0-10 5-18 15-18z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /><Line d="M28 18v9M23.5 22.5h9" w={2.2} /><circle cx="54" cy="20" r="2.2" fill="currentColor" className={A} /><circle cx="60" cy="25" r="2.2" fill="currentColor" className={A} /></g>,
  document: () => <g><Page x={38} y={6} w={28} h={36} c={M} o={0.08} /><Page x={20} y={10} w={28} h={36} /><Line d="M26 25h16M26 32h16M26 39h9" /></g>,
  download: () => <g><Line d="M42 5v24M32 20l10 10 10-10" w={2.4} /><path d="M18 32v7a6 6 0 0 0 6 6h36a6 6 0 0 0 6-6v-7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="currentColor" fill-opacity=".12" className={A} /></g>,
  person: () => <g><circle cx="42" cy="16" r="9" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" className={A} /><path d="M24 46c0-10 8-16 18-16s18 6 18 16z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" className={A} /></g>,
  graphics: () => <g><Box x={14} y={12} w={58} h={26} r={4} o={0.12} /><Line d="M10 7v38M22 38v5M29 38v5M36 38v5" /><circle cx="33" cy="25" r="8" stroke="currentColor" stroke-width="1.8" fill="currentColor" fill-opacity=".2" className={A} /><circle cx="56" cy="25" r="8" stroke="currentColor" stroke-width="1.8" fill="currentColor" fill-opacity=".2" className={A} /></g>,
  branches: () => <g><Line d="M26 14v24M26 32c0-8 30-4 30-14" w={2} /><circle cx="26" cy="10" r="5" fill="currentColor" className={A} /><circle cx="26" cy="42" r="5" fill="currentColor" className={A} /><circle cx="56" cy="13" r="5" fill="currentColor" className={G} /></g>,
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

// A row of small drives and how data and protection are spread over them:
// four blocks a drive, each row of blocks one stripe across all, the accent
// what is yours, the other colour (CapacityBar's) what protects it.
//
//   drives   how many
//   parity   so many blocks of protection in each row, one drive on from row
//            to row (RAID 5: 1, RAID 6: 2)
//   copies   2: every second drive holds what the one before it does (RAID
//            10); "all": every drive what the first does (a mirror)
//   how      chain   joined end to end, an arrow to the next
//            apart   each on its own, room between them
//   max      as many as are drawn; for more, "+ 6" stands behind them. Drawn
//            are the ones the protection of these four rows is on.
//   label    what a screen reader says; without it the words beside say it
const DW = 16;
const DH = 38;
export const driveBlock = (i, row, { drives, parity = 0, copies }) => {
  if (copies === 'all') return i > 0;
  if (copies) return i % copies !== 0;
  // From the last drive to the first, one further with every row.
  const from = ((drives - 1 - row - i) % drives + drives) % drives;
  return from < parity;
};
export const DriveRow = ({ drives, parity = 0, copies, how, max = how === 'chain' ? 5 : 6, label, className = '' }) => {
  const n = Math.max(1, drives || 1);
  const shown = n > max ? max - 1 : n;
  const first = parity && !copies ? n - shown : 0;
  const more = n > shown ? `+ ${n - shown}` : '';
  const gap = how === 'chain' ? 11 : how === 'apart' ? 9 : 4;
  const wide = shown * DW + (shown - 1) * gap + (more ? 24 : 0);
  return (
    <svg width={wide} height={DH} viewBox={`0 0 ${wide} ${DH}`} fill="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}
      data-drives={n} data-how={how || undefined} className={`shrink-0 max-w-full ${className}`}>
      {Array.from({ length: shown }, (_, k) => {
        const x = k * (DW + gap);
        return (
          <g key={k}>
            <rect x={x + 0.75} y="0.75" width={DW - 1.5} height={DH - 1.5} rx="3.5" stroke="currentColor" stroke-width="1.3" className="text-gray-400 dark:text-gray-500" />
            {[0, 1, 2, 3].map((r) => {
              const safe = driveBlock(first + k, r, { drives: n, parity, copies });
              return <rect key={r} x={x + 3.5} y={4 + r * 8} width={DW - 7} height="6" rx="1.5" fill="currentColor" data-block={safe ? 'safe' : 'data'} className={safe ? SAFE_TEXT : A} />;
            })}
            {how === 'chain' && k < shown - 1 && <path d={`M${x + DW + 2} 19h6.5M${x + DW + 6} 16l3 3-3 3`} stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" className={A} />}
          </g>
        );
      })}
      {more && <text x={wide - 22} y="23" font-size="11" font-weight="600" fill="currentColor" className="text-gray-500 dark:text-gray-400">{more}</text>}
    </svg>
  );
};

// What the two colours are, once for all the pictures on a page.
export const DriveLegend = ({ data = t('Your data'), safe = t('Protection'), className = '' }) => (
  <p className={`flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300 ${className}`}>
    {[[data, 'bg-blue-500'], [safe, SAFE_BG]].map(([word, c]) => <span key={word} className="inline-flex items-center gap-1.5"><i className={`w-2.5 h-2.5 rounded-[3px] ${c}`} />{word}</span>)}
  </p>
);

export default Drawing;
