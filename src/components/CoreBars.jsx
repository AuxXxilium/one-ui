import { h } from 'preact';

// The threads of a CPU as a row of small upright bars, each filled by its
// load. One that is switched off is an empty dashed frame.
//
//   cores    [{ id, pct, off, kind, title }]; pct null: no reading
//            kind: a word that groups them ("P-cores"); each group has its own
//            row under its word
//   onClick  (core) => ... makes each bar a button (a core to switch)
//   pressed  with onClick: (core) => boolean
const tone = (p) => (p >= 90 ? 'bg-red-500' : p >= 70 ? 'bg-amber-500' : 'bg-blue-500');

const Bar = ({ c, height, thin, onClick, pressed }) => {
  const Tag = onClick ? 'button' : 'span';
  const says = c.title || `CPU ${c.id}: ${c.off ? 'off' : c.pct == null ? '–' : `${Math.round(c.pct)}%`}`;
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick ? () => onClick(c) : undefined} aria-pressed={onClick && pressed ? !!pressed(c) : undefined}
      title={says} data-core={c.id} style={{ height: `${height}px` }}
      className={`relative block flex-1 basis-0 min-w-0 max-w-10 ${thin ? 'rounded-[3px]' : 'rounded-md'} overflow-hidden ${c.off ? 'border border-dashed border-gray-400/70 dark:border-white/25' : 'bg-gray-200/80 dark:bg-white/[0.08]'}`}>
      {!c.off && c.pct != null && <span className={`absolute inset-x-0 bottom-0 transition-[height] duration-500 ${tone(c.pct)}`} style={{ height: `${Math.max(3, Math.min(100, c.pct))}%` }} />}
      <span className="sr-only">{says}</span>
    </Tag>
  );
};

const CoreBars = ({ cores, height = 56, label, onClick, pressed, className = '' }) => {
  const kinds = [...new Set(cores.map((c) => c.kind || ''))];
  return (
    <div role="group" aria-label={label} className={`oui-cores grid gap-3 ${className}`}>
      {kinds.map((k) => {
        const own = cores.filter((c) => (c.kind || '') === k);
        // More than 32 go on in rows of 32, so a bar stays wide enough to see.
        const rows = [];
        for (let i = 0; i < own.length; i += 32) rows.push(own.slice(i, i + 32));
        return (
          <div key={k} className="min-w-0">
            {k && <div className="mb-1 text-xs text-gray-500 dark:text-gray-400">{k}</div>}
            <div className="grid gap-1.5">
              {rows.map((r, i) => <div key={i} className={`flex ${r.length > 16 ? 'gap-0.5' : 'gap-1'}`}>{r.map((c) => <Bar key={c.id} c={c} thin={r.length > 16} height={height} onClick={onClick} pressed={pressed} />)}</div>)}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CoreBars;
