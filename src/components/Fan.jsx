import { h } from 'preact';

// A fan as a picture: its blades turn, faster with more revolutions, and stand
// still at 0. Only the pace is a hint, the figure stands under it.
//
//   rpm     revolutions a minute; null: no reading (dashed, no turning)
//   state   ok, warning, error (a mark's colour), off
//   size    px
const TONE = { ok: 'text-blue-500', warning: 'text-amber-500', error: 'text-red-500', off: 'text-gray-400 dark:text-gray-500' };

export const FanPicture = ({ rpm, state, size = 72, className = '' }) => {
  const n = Number(rpm);
  const known = rpm !== null && rpm !== undefined && rpm !== '' && Number.isFinite(n);
  const turning = known && n > 0;
  // 600 rpm one turn in 2.4 s, 3000 rpm in half a second: a pace to look at,
  // not the real one.
  const pace = turning ? Math.max(0.45, Math.min(4, 1440 / n)) : 0;
  return (
    <svg aria-hidden="true" data-turning={turning ? 'yes' : 'no'} viewBox="0 0 72 72" width={size} height={size} fill="none" stroke="currentColor" stroke-width="2"
      className={`oui-fan block shrink-0 ${TONE[state] || (turning ? TONE.ok : TONE.off)} ${className}`}>
      <rect x="2" y="2" width="68" height="68" rx="12" fill="currentColor" fill-opacity="0.1" stroke-dasharray={known ? undefined : '5 4'} />
      <circle cx="36" cy="36" r="28" />
      <g className={turning ? 'animate-spin motion-reduce:animate-none' : ''} style={{ transformOrigin: '36px 36px', animationDuration: turning ? `${pace}s` : undefined }}>
        {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a} 36 36)`} d="M36 31C33 22 37 13 46 12C49 19 46 27 40 32Z" fill="currentColor" fill-opacity="0.45" stroke-width="1.5" stroke-linejoin="round" />)}
      </g>
      <circle cx="36" cy="36" r="5" fill="currentColor" />
      {[[10, 10], [62, 10], [10, 62], [62, 62]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" />)}
    </svg>
  );
};

export default FanPicture;
