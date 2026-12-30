import { h, Fragment } from 'preact';
import { t, tk } from '../i18n';

// How fast something is, as a mark instead of a sentence: ++ + o - --, each
// in a small pill of one width, so the marks of cards under one another line
// up. A rating against a named reference, never a measurement.
//
//   level   2 very fast, 1 fast, 0 normal, -1 slower, -2 slow
//   words   the five words, in the app's language, from level 2 down to -2
//
// Told apart without colour by the sign; the word is the tooltip and what a
// screen reader says. Slower is amber, not red: red is for what can lose data.
const SIGN = { 2: '++', 1: '+', 0: 'o', '-1': '−', '-2': '−−' };
const TONE = {
  2: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  1: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  0: 'bg-gray-200 text-gray-700 dark:bg-white/10 dark:text-gray-300',
  '-1': 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  '-2': 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
};
export const LEVEL_WORDS = [tk('very fast'), tk('fast'), tk('normal'), tk('slower'), tk('slow')];
const wordOf = (level, words) => (words ? words[2 - level] : t(LEVEL_WORDS[2 - level]));

export const LevelMark = ({ level, words, label, title, className = '' }) => {
  const word = wordOf(level, words);
  const says = label ? `${label}: ${word}` : word;
  return (
    <span
      role="img"
      aria-label={title ? `${says}. ${title}` : says}
      title={title ? `${says}. ${title}` : says}
      data-level={level}
      className={`inline-grid place-items-center w-7 h-[1.125rem] rounded-full text-xs font-bold leading-none tracking-tight select-none ${TONE[level]} ${className}`}
    >
      {SIGN[level]}
    </span>
  );
};

// Several beside their labels: Read [++] Write [+].
// items: [{ label, level, title }]
const Levels = ({ items, words, className = '' }) => (
  <span className={`inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 ${className}`}>
    {items.filter(Boolean).map((x) => (
      <span key={x.label} className="inline-flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 dark:text-gray-300">
        <span aria-hidden="true">{x.label}</span><LevelMark level={x.level} words={words} label={x.label} title={x.title} />
      </span>
    ))}
  </span>
);

// The marks explained, one line for a whole step. lead: what they are
// measured against ("Compared with one single drive").
export const LevelLegend = ({ words, lead, className = '' }) => (
  <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-400 ${className}`}>
    {lead && <span>{lead}</span>}
    {[2, 1, 0, -1, -2].map((l) => (
      <Fragment key={l}><span className="inline-flex items-center gap-1 whitespace-nowrap"><LevelMark level={l} words={words} /><span aria-hidden="true">{wordOf(l, words)}</span></span></Fragment>
    ))}
  </p>
);

export default Levels;
