import { h } from 'preact';
import { t } from '../i18n';
import { cornerIn } from '../corners';

// How a thing is, as a dot of 8 px beside its name: amber or red where
// something is wrong (its card has the tint of that colour too, corners.js);
// green runs, grey off, blue and breathing while busy. Those three only for
// what runs or protects and can be off, and only where nothing else says it (a
// picture, a word, a switch, Start and Stop).
//
//   state   warn, error, run (ok), stop (off), busy (start); any other draws
//           nothing
//   says    its accessible name and tooltip, in place of Warning, Error,
//           Running, Off, Working
//
// An app with a translation of its own (Ignis) gives the names once:
// setDotWords((state) => ...), asked each time a dot is drawn.
const LOOK = {
  warn: ['bg-amber-500', () => t('Warning')],
  error: ['bg-red-500', () => t('Error')],
  run: ['bg-green-500', () => t('Running')],
  stop: ['bg-gray-400 dark:bg-gray-500', () => t('Off')],
  busy: ['bg-blue-500 animate-pulse motion-reduce:animate-none', () => t('Working')],
};
let own = null;
export const setDotWords = (fn) => { own = fn; };
export const dotWord = (is) => (own && own(is)) || LOOK[is][1]();
const NAME = { ok: 'run', off: 'stop', start: 'busy' };

const StateDot = ({ state, says, className = '' }) => {
  const is = cornerIn(state) || NAME[state] || state;
  const look = LOOK[is];
  if (!look) return null;
  const words = says || dotWord(is);
  return <span role="img" aria-label={words} title={words} data-dot={is} className={`inline-block w-2 h-2 rounded-full shrink-0 ${look[0]} ${className}`} />;
};

export default StateDot;
