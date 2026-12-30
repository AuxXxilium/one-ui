import { h, Fragment } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import { Icon } from '../icons';
import Button from './Button';
import { useDismiss } from './AccountMenu';
import { ownLocale, tk, words as inLang } from '../i18n';

// How far below its button a drop-down from the bar starts: under the bar's
// bottom edge, not the button's.
export const dropGap = (anchor) => {
  const bar = anchor && anchor.closest ? anchor.closest('.oui-bar') : null;
  if (!bar) return 8;
  return Math.max(8, Math.round(bar.getBoundingClientRect().bottom - anchor.getBoundingClientRect().bottom + 8));
};

// The first day of the week where the reader is (0 Sunday): Intl's week info where the
// browser has it, else Sunday for US English and Monday everywhere else.
const firstWeekday = () => {
  const lang = (typeof navigator !== 'undefined' && navigator.language) || 'en';
  try {
    const loc = new Intl.Locale(lang);
    const info = (typeof loc.getWeekInfo === 'function' ? loc.getWeekInfo() : loc.weekInfo) || null;
    if (info && info.firstDay) return info.firstDay % 7;
  } catch (e) { /* fall through */ }
  return /^en-US$|^en$/.test(lang) ? 0 : 1;
};

// The month around `month` (a Date on its 1st) as weeks of seven days,
// starting on the reader's first weekday.
const monthGrid = (month, first) => {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  start.setDate(1 - ((start.getDay() - first + 7) % 7));
  const weeks = [];
  const d = new Date(start);
  do {
    const week = [];
    for (let i = 0; i < 7; i += 1) { week.push(new Date(d)); d.setDate(d.getDate() + 1); }
    weeks.push(week);
  } while (d.getMonth() === month.getMonth());
  return weeks;
};

const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const CLOCK_TEXT = { today: tk('Today'), previousMonth: tk('Previous month'), nextMonth: tk('Next month'), clockSettings: tk('Date and time settings') };

// A month to page through. `month` is held here; `day` and `onDay` make its
// days buttons with the chosen one ringed.
//
//   locale, firstDay   the reader's: a language tag, 0 Sunday ... 6 Saturday
//   marks(date)        true for a day with something on it: a dot
//   onMonth(from, to)  the days shown (the grid's first and the day after its
//                      last), on opening and for every month turned to
export const MonthCalendar = ({ now, text: words, locale = ownLocale(), firstDay, day, onDay, marks, onMonth }) => {
  const text = { ...inLang(CLOCK_TEXT), ...words };
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const weeks = monthGrid(month, firstDay === undefined ? firstWeekday() : firstDay);
  const dayNames = weeks[0].map((d) => d.toLocaleDateString(locale, { weekday: 'short' }));
  const step = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const thisMonth = month.getFullYear() === now.getFullYear() && month.getMonth() === now.getMonth();
  const title = month.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  useEffect(() => {
    if (!onMonth) return;
    const to = new Date(weeks[weeks.length - 1][6]);
    to.setDate(to.getDate() + 1);
    onMonth(weeks[0][0], to);
  }, [weeks[0][0].getTime()]);
  return (
    <Fragment>
      <div className="flex items-center justify-between mb-2">
        {/* The first letter only: some languages write the month in lower case. */}
        <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">{title.charAt(0).toLocaleUpperCase(locale) + title.slice(1)}</span>
        <div className="flex items-center gap-1">
          {!thisMonth && (
            <Button
              variant="secondary"
              icon="calendar"
              onClick={() => {
                setMonth(new Date(now.getFullYear(), now.getMonth(), 1));
                if (onDay) onDay(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
              }}
            >
              {text.today}
            </Button>
          )}
          <Button variant="secondary" onClick={() => step(-1)} aria-label={text.previousMonth} title={text.previousMonth}><Icon icon="chevronLeft" size={14} /></Button>
          <Button variant="secondary" onClick={() => step(1)} aria-label={text.nextMonth} title={text.nextMonth}><Icon icon="chevronRight" size={14} /></Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {dayNames.map((n, i) => <span key={`h${i}`} className="py-1 text-[11px] font-medium text-gray-500 dark:text-gray-400">{n}</span>)}
        {weeks.flat().map((d) => {
          const today = sameDay(d, now);
          const cls = `relative py-1.5 text-sm tabular-nums rounded-lg ${
            today ? 'bg-blue-600 text-on-accent font-semibold'
              : d.getMonth() === month.getMonth() ? 'text-gray-800 dark:text-gray-100' : 'text-gray-400 dark:text-gray-500'
          }`;
          const shown = d.toLocaleDateString(locale, { day: 'numeric' });
          if (!onDay) return <span key={d.toISOString()} className={cls}>{shown}</span>;
          const chosen = !!day && sameDay(d, day);
          return (
            <button
              key={d.toISOString()}
              type="button"
              onClick={() => onDay(d)}
              aria-pressed={chosen}
              className={`${cls} ${chosen && !today ? 'ring-2 ring-blue-500 ring-inset' : ''} ${today ? '' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
            >
              {shown}
              {marks && marks(d) && <span className={`absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1 h-1 rounded-full ${today ? 'bg-on-accent' : 'bg-blue-500'}`} />}
            </button>
          );
        })}
      </div>
    </Fragment>
  );
};

// The time, on the minute, with the date as its tooltip; a click opens a
// panel: today in full and a month to page through. For the taskbar, or an
// app's own bar (.oui-bar), under whose edge the panel hangs.
//
//   onSettings   adds a button to the app's date and time settings
//   locale, time, firstDay   the reader's: a language tag, the time's
//                Intl options (a 12 or 24 hour clock), the week's first day
//   note(now)    a line under the date (the server's own time)
//   calendar     more of MonthCalendar's props: day, onDay, marks, onMonth
//   children     under the month: the chosen day's events. A function gets
//                close()
export const Clock = ({ text: words, onSettings, locale = ownLocale(), time, firstDay, note, calendar, children, onOpen }) => {
  const text = { ...inLang(CLOCK_TEXT), ...words };
  const [now, setNow] = useState(() => new Date());
  const [open, setOpen] = useState(false);
  const [gap, setGap] = useState(8);
  const wrap = useRef(null);
  useDismiss(open, setOpen, [wrap]);
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  const hm = time || { hour: '2-digit', minute: '2-digit' };
  const date = now.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const line = open && note ? note(now) : null;
  return (
    <div className="relative" ref={wrap}>
      <button
        type="button"
        onClick={() => { setNow(new Date()); setGap(dropGap(wrap.current)); if (!open && onOpen) onOpen(); setOpen(!open); }}
        aria-haspopup="true"
        aria-expanded={open}
        className={`px-2 py-1 rounded-lg text-sm tabular-nums font-medium text-gray-700 dark:text-gray-200 select-none transition-colors ${
          open ? 'bg-black/5 dark:bg-white/10' : 'hover:bg-black/5 dark:hover:bg-white/10'
        }`}
        title={date}
      >
        {now.toLocaleTimeString(locale, hm)}
      </button>
      {open && (
        <div className="absolute right-0 top-full w-[min(20rem,calc(100vw-1.5rem))] rounded-2xl panel panel-menu shadow-2xl p-4 z-50" style={{ marginTop: `${gap}px` }}>
          <p className="text-3xl font-semibold tabular-nums text-gray-900 dark:text-white">{now.toLocaleTimeString(locale, hm)}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{date}</p>
          {line && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{line}</p>}
          <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10">
            <MonthCalendar now={now} text={text} locale={locale} firstDay={firstDay} {...calendar} />
            {typeof children === 'function' ? children({ close: () => setOpen(false) }) : children}
          </div>
          {onSettings && (
            <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10">
              <Button variant="secondary" className="w-full" icon="clock" onClick={() => { setOpen(false); onSettings(); }}>{text.clockSettings}</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
