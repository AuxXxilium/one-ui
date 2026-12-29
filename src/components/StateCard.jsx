import { h } from 'preact';
import Ring from './Ring';
import { Icon } from '../icons';

// The head of a page: how it is, in one plain sentence, with the worst finding,
// the button that puts it right, and up to four rings.
//
//   state     ok, warning, error, busy, unknown (never green: something could
//             not be read), quiet (nobody looks)
//   title     the sentence ("Your NAS is running")
//   finding   { text, so, tone, title }: what is wrong and what it means; tone
//             error or warning. The card's edge carries it even where the
//             title stays calm. Without one it shows the state: green, blue
//             while busy, grey when quiet.
//   note      a line in place of a finding
//   actions   the buttons
//   rings     [{ key, label, pct, value, tone, title, onClick }]; pct null: no
//             reading; without value the figure is pct as "12%". A ring with
//             onClick is a button
//   children  under all of it, over the whole width: more readings (Figures)
const LOOK = {
  ok: ['shieldCheck', 'bg-green-600/15 text-green-600 dark:text-green-400', 'ok'],
  warning: ['warning', 'bg-amber-500/15 text-amber-600 dark:text-amber-400', 'warn'],
  error: ['warning', 'bg-red-500/15 text-red-600 dark:text-red-400', 'error'],
  unknown: ['help', 'bg-amber-500/15 text-amber-600 dark:text-amber-400', 'warn'],
  busy: ['refresh', 'bg-gray-500/10 text-gray-500 dark:text-gray-400', 'busy'],
  quiet: ['shield', 'bg-gray-500/10 text-gray-500 dark:text-gray-400', 'stop'],
};

// The figure in a ring: the caller's, or its share; a dash where nobody knows.
const figure = ({ value, pct }) => {
  if (value !== undefined && value !== null) return value;
  return pct === null || pct === undefined || Number.isNaN(Number(pct)) ? '—' : `${Math.round(Number(pct))}%`;
};

const StateCard = ({ state, title, finding, note, icon, actions, rings, label, children, className = '' }) => {
  const [glyph, tile, own] = LOOK[state] || LOOK.quiet;
  const edge = finding && !['warn', 'error'].includes(own) ? (finding.tone === 'error' ? 'error' : 'warn') : own;
  return (
    <section aria-label={label} data-state={state} className={`@container rounded-2xl panel ${edge ? `oui-state-edge oui-state-${edge}` : ''} ${className}`}>
      <div className="p-4 flex flex-wrap items-center gap-x-4 gap-y-4">
        <span className={`w-14 h-14 rounded-2xl grid place-items-center shrink-0 ${tile}`}><Icon icon={icon || glyph} size={30} /></span>
        <div role="status" className="min-w-0 flex-1 basis-48">
          <h2 className="text-xl font-bold leading-snug text-gray-900 dark:text-white">{title}</h2>
          {finding ? (
            <p className="mt-0.5 text-sm" title={finding.title}>
              <span className={`font-medium ${finding.tone === 'error' ? 'text-red-600 dark:text-red-400' : 'text-amber-700 dark:text-amber-400'}`}>{finding.text}</span>
              {finding.so && <span className="block text-gray-600 dark:text-gray-300">{finding.so}</span>}
            </p>
          ) : note && <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">{note}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        {rings && rings.length > 0 && (
          <div className="flex gap-1 @2xl:gap-3 max-@2xl:w-full max-@2xl:justify-between">
            {rings.map((r) => {
              const Tag = r.onClick ? 'button' : 'div';
              return (
                <Tag key={r.key} type={r.onClick ? 'button' : undefined} onClick={r.onClick} title={r.title} data-ring={r.key}
                  className={`min-w-0 rounded-xl px-1.5 py-0.5 ${r.onClick ? 'transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]' : ''}`}>
                  <Ring size={52} pct={r.pct} tone={r.tone} value={<span className="text-xs font-bold tracking-tight whitespace-nowrap text-gray-900 dark:text-white">{figure(r)}</span>} />
                  <span className="block mt-0.5 text-center text-xs text-gray-500 dark:text-gray-400">{r.label}</span>
                </Tag>
              );
            })}
          </div>
        )}
        {children && <div className="w-full">{children}</div>}
      </div>
    </section>
  );
};

export default StateCard;
