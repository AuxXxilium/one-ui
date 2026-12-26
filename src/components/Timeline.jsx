import { h } from 'preact';

// What happened lately, on a line of time, the newest first.
//
//   items   [{ id, tone, text, detail, when, title, onClick }]
//           tone  ok, warning, error, info, off: the dot's colour; `says` puts
//                 it in words for a screen reader
//           text  short ("RAID complete"); detail one more line, cut to its room
//           when  how long ago, or when it is due
//   empty   what stands here while there is nothing
const DOT = { ok: 'bg-green-500', warning: 'bg-amber-500', error: 'bg-red-500', info: 'bg-blue-500', off: 'bg-gray-400' };

const Timeline = ({ items, empty, label, className = '' }) => {
  const list = (items || []).filter(Boolean);
  if (!list.length) return empty ? <p className={`text-sm text-gray-500 dark:text-gray-400 ${className}`}>{empty}</p> : null;
  return (
    <ul aria-label={label} className={`space-y-0.5 ${className}`}>
      {list.map((x, i) => {
        const Tag = x.onClick ? 'button' : 'div';
        return (
          <li key={x.id || i} data-tone={x.tone} className="relative pl-5">
            {i < list.length - 1 && <span aria-hidden="true" className="absolute left-[5px] top-4 -bottom-3 w-0.5 bg-gray-200 dark:bg-white/10" />}
            <span aria-hidden="true" className={`absolute left-0 top-[9px] w-3 h-3 rounded-full ${DOT[x.tone] || DOT.info}`} />
            <Tag type={x.onClick ? 'button' : undefined} onClick={x.onClick} title={x.title}
              className={`w-full min-w-0 text-left rounded-lg px-2 py-1 ${x.onClick ? 'transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]' : ''}`}>
              <span className="flex items-baseline gap-3">
                <span className="min-w-0 text-sm text-gray-900 dark:text-white wrap-anywhere">{x.text}</span>
                {x.when && <span className="ml-auto shrink-0 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">{x.when}</span>}
              </span>
              {x.detail && <span className="block truncate text-xs text-gray-500 dark:text-gray-400">{x.detail}</span>}
              {x.says && <span className="sr-only">{x.says}</span>}
            </Tag>
          </li>
        );
      })}
    </ul>
  );
};

export default Timeline;
