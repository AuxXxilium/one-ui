import { h } from 'preact';

// A temperature as a thermometer: how far it is filled says how hot, its colour
// whether that is too much. The figure stands beside it.
//
//   celsius  null: no reading (dashed, empty)
//   state    ok, warning, error
//   from, to what an empty and a full one stand for
//   size     its height in px
const TONE = { ok: 'text-cyan-500', warning: 'text-amber-500', error: 'text-red-500' };

export const ThermoPicture = ({ celsius, state = 'ok', from = 15, to = 100, size = 48, className = '' }) => {
  const n = Number(celsius);
  const known = celsius !== null && celsius !== undefined && celsius !== '' && Number.isFinite(n);
  const share = known ? Math.max(0.04, Math.min(1, (n - from) / (to - from))) : 0;
  const top = 36 - share * 28;
  return (
    <svg aria-hidden="true" data-state={known ? state : 'unknown'} viewBox="0 0 24 56" width={(size * 24) / 56} height={size} fill="none" stroke="currentColor" stroke-width="2"
      className={`oui-thermo block shrink-0 ${known ? TONE[state] || TONE.ok : 'text-gray-400 dark:text-gray-500'} ${className}`}>
      <path d="M7 34V8a5 5 0 0 1 10 0v26a9 9 0 1 1-10 0Z" fill="currentColor" fill-opacity="0.12" stroke-linejoin="round" stroke-dasharray={known ? undefined : '4 3'} />
      {known && <circle cx="12" cy="42" r="5" fill="currentColor" stroke="none" />}
      {known && <path d={`M12 40V${top.toFixed(1)}`} stroke-width="4" stroke-linecap="round" className="transition-[d] duration-500" />}
      {[12, 19, 26].map((y) => <path key={y} d={`M19.5 ${y}h3`} stroke-width="1.5" stroke-linecap="round" className="text-gray-400 dark:text-gray-500" stroke="currentColor" />)}
    </svg>
  );
};

export default ThermoPicture;
