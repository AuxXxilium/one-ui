import { h } from 'preact';

// The last readings as small filled lines, without axes: how it has moved
// since the page was opened. The figures stand beside it.
//
//   series  [{ key, values: [number|null], tone }]; tone a text- colour
//   max     the top of the scale; without one the highest reading (and at
//           least `least`, so noise near zero stays flat)
//   points  how many readings fill the width; fewer stand at the right
const Spark = ({ series, max, least = 1, points = 40, height = 44, label, className = '' }) => {
  const top = max || Math.max(least, ...series.flatMap((s) => s.values.filter((v) => v != null)));
  const W = 100;
  const at = (s, i) => W - ((s.values.length - 1 - i) / (points - 1)) * W;
  const y = (v) => 38 - (Math.max(0, Math.min(v, top)) / top) * 35;
  return (
    <svg role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'} viewBox="0 0 100 40" preserveAspectRatio="none" className={`block w-full ${className}`} style={{ height: `${height}px` }}>
      <line x1="0" x2="100" y1="39" y2="39" stroke-width="1" vector-effect="non-scaling-stroke" className="stroke-black/10 dark:stroke-white/10" />
      {series.map((s) => {
        const p = s.values.map((v, i) => (v == null ? null : [at(s, i), y(v)])).filter((q) => q && q[0] >= -3);
        if (p.length < 2) return null;
        const line = p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(2)},${q[1].toFixed(2)}`).join('');
        return (
          <g key={s.key} className={s.tone || 'text-blue-500'}>
            <path d={`${line}L${p[p.length - 1][0].toFixed(2)},39L${p[0][0].toFixed(2)},39Z`} fill="currentColor" fill-opacity="0.12" />
            <path d={line} fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
          </g>
        );
      })}
    </svg>
  );
};

export default Spark;
