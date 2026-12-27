import { h } from 'preact';

// Pictures of a machine and of graphics hardware. All aria-hidden: the name
// and the state stand beside them.

// A machine as the screen it has: its system on it while it runs, a power sign
// on a dashed frame while it is off.
//
//   state   run, pause, busy, error, off
//   os      windows, linux, or anything else (a plain screen); or a glyph of
//           the app's own, drawn on a 24 x 24 grid
//   hue     "#rrggbb" while it runs
const GREY = '#8e8e93';
export const MachinePicture = ({ state = 'off', os, hue = '#3b82f6', width = 190, className = '' }) => {
  const live = state !== 'off';
  const color = state === 'error' ? '#ef4444' : state === 'pause' ? '#f59e0b' : live ? hue : GREY;
  return (
    <svg viewBox="0 0 190 122" width={width} data-machine={state} className={`block max-w-full h-auto ${className}`} style={{ color }} fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
      <rect x="8" y="4" width="174" height="96" rx="9" fill="currentColor" fill-opacity={live ? 0.12 : 0.04} stroke-dasharray={live ? undefined : '7 6'} />
      <path d="M70 118h50M95 100v18" />
      {state === 'off' && <path d="M95 36v14M84 42a16 16 0 1 0 22 0" stroke-width="4" />}
      {state === 'pause' && <path d="M87 38v28M103 38v28" stroke-width="7" />}
      {state === 'error' && <path d="M95 32v24M95 69v.5" stroke-width="7" />}
      {state === 'busy' && <circle cx="95" cy="52" r="15" stroke-width="4" stroke-dasharray="62 32"><animateTransform attributeName="transform" type="rotate" from="0 95 52" to="360 95 52" dur="1.4s" repeatCount="indefinite" /></circle>}
      {state === 'run' && (os === 'windows' ? (
        <g fill="currentColor" stroke="none">{[[77, 34], [97, 34], [77, 54], [97, 54]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="17" height="17" rx="2" />)}</g>
      ) : os === 'linux' ? <path d="M72 38l15 14-15 14M97 66h22" stroke-width="5" />
        : os && typeof os === 'object' ? <g transform="translate(71 28) scale(2)" stroke-width="1.9">{os}</g>
          : <path d="M66 40h58M66 53h40M66 66h50" stroke-width="4" opacity=".55" />)}
    </svg>
  );
};

// A graphics card with its fans, and a chip for graphics inside the processor.
export const CardPicture = ({ fans = 2, width = 270, dim, className = '' }) => (
  <svg viewBox="0 0 270 140" width={width} className={`block max-w-full h-auto ${dim ? 'opacity-50' : ''} ${className}`} fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g className="text-gray-500 dark:text-gray-300" stroke="currentColor"><path d="M14 6v128M14 14H6M14 22h14" /><rect x="28" y="16" width="232" height="92" rx="9" /><path d="M58 108v14h92v-14M160 108v14h24v-14M70 122v-8M82 122v-8M94 122v-8M106 122v-8M118 122v-8M130 122v-8" /></g>
    <g className="text-blue-500" stroke="currentColor">{Array.from({ length: fans }, (_, i) => { const x = fans === 1 ? 144 : 91 + i * 106; return <g key={i}><circle cx={x} cy="62" r="34" fill="currentColor" fill-opacity=".1" /><circle cx={x} cy="62" r="7" fill="currentColor" />{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M${x} 52c5-8 12-11 19-9`} transform={`rotate(${a} ${x} 62)`} />)}</g>; })}</g>
  </svg>
);
export const ChipPicture = ({ width = 176, dim, className = '' }) => (
  <svg viewBox="0 0 160 140" width={width} className={`block max-w-full h-auto ${dim ? 'opacity-50' : ''} ${className}`} fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g className="text-gray-500 dark:text-gray-300" stroke="currentColor"><rect x="26" y="16" width="108" height="108" rx="12" /></g>
    <g className="text-blue-500" stroke="currentColor"><rect x="50" y="40" width="60" height="60" rx="6" fill="currentColor" fill-opacity=".12" /><path d="M72 58l20 12-20 12z" fill="currentColor" />{[52, 70, 88].map((y) => <path key={y} d={`M38 ${y}h12M110 ${y}h12M${y + 10} 28v12M${y + 10} 100v12`} />)}</g>
  </svg>
);
