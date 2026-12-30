import { h, createContext } from 'preact';
import { useContext, useRef } from 'preact/hooks';
import Chips from './Chips';
import { t } from '../i18n';

// A choice as a card: a picture, a name, one short sentence, and the same few
// facts on every card, so they can be compared line by line. For a choice of
// consequence between a few things; a plain list of values stays a select.
//
// Each card is a <label> around a real radio button (or a checkbox, with
// `multiple` on the group): the arrow keys go through a group, Space picks,
// and a screen reader hears name, sentence and why one cannot be chosen.
//
//   <ChoiceGroup label="File system" note="Cannot be changed later" value={fs} onChange={setFs}>
//     <ChoiceCard value="ext4" picture={<Drawing name="blocks" />} title="ext4" text="Simple and proven"
//       badge="Recommended" facts={[{ label: 'Snapshots', value: 'No' }]} pros={[...]} cons={[...]} />
//
// ChoiceGroup
//   label, note   its heading, and a quiet line at the right of it
//   hideLabel     the heading is only read out (the dialog's step says it)
//   value         the chosen card's value; with `multiple` an array
//   onChange      gets the value (or the new array)
//   min           a card's least width in px; as many stand side by side as
//                 fit. Left out, they stand under one another (rows).
//   disabled      the whole group
const Group = createContext(null);
let nextId = 0;
const useId = (p) => { const r = useRef(null); if (!r.current) { nextId += 1; r.current = `${p}${nextId}`; } return r.current; };

export const ChoiceGroup = ({ label, note, hideLabel, value, onChange, multiple = false, min, name, disabled, className = '', children }) => {
  const id = useId('oui-choice-');
  const pick = (v, on) => {
    if (!multiple) { onChange(v); return; }
    const list = value || [];
    onChange(on ? [...list.filter((x) => x !== v), v] : list.filter((x) => x !== v));
  };
  return (
    <div role={multiple ? 'group' : 'radiogroup'} aria-labelledby={label ? `${id}-l` : undefined} className={`min-w-0 ${className}`}>
      {label && (
        <div className={hideLabel ? 'sr-only' : 'flex flex-wrap items-baseline justify-between gap-x-3 mb-2'}>
          <h3 id={`${id}-l`} className="text-sm font-semibold text-gray-900 dark:text-white">{label}</h3>
          {note && <span className="text-xs text-gray-500 dark:text-gray-400">{note}</span>}
        </div>
      )}
      <Group.Provider value={{ name: name || id, value, pick, multiple, disabled }}>
        <div className={`grid ${min ? 'gap-2.5' : 'gap-2'}`} style={min ? { gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` } : undefined}>{children}</div>
      </Group.Provider>
    </div>
  );
};

const ON = 'border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20';
const OFF = 'border-transparent bg-gray-100/80 dark:bg-white/5';
const TONES = {
  good: 'text-green-700 dark:text-green-400', warn: 'text-amber-700 dark:text-amber-400', bad: 'text-red-600 dark:text-red-400',
  quiet: 'text-gray-500 dark:text-gray-400', plain: 'text-gray-900 dark:text-white',
};

// What speaks for a choice and against it. A word, not a sign, leads each
// list, so it is not read as one of the speed marks (Levels).
export const ProsCons = ({ pros = [], cons = [], goodLabel = t('Good'), badLabel = t('Costs'), className = '' }) => (
  <dl className={`text-xs text-gray-600 dark:text-gray-300 space-y-1 ${className}`}>
    {[[goodLabel, pros, TONES.good], [badLabel, cons, TONES.warn]].map(([word, list, tone]) => list.filter(Boolean).length > 0 && (
      <div key={word} className="flex gap-2">
        <dt className={`shrink-0 font-semibold ${tone}`}>{word}</dt>
        <dd className="min-w-0 space-y-0.5">{list.filter(Boolean).map((x, i) => <div key={i}>{x}</div>)}</dd>
      </div>
    ))}
  </dl>
);

// ChoiceCard
//   value, title, text     title in everyday words; text is one short
//                          sentence at most
//   term                   the technical name, small beside the title: "RAID 6"
//   picture                a Drawing, a DriveRow, anything small
//   facts                  [{ label, value, tone, title }]: tone good, warn,
//                          bad, quiet; value may be an element (Levels)
//   badge                  "Recommended": a pill beside the name
//   pros, cons             short lines, shown while the card is chosen;
//                          goodLabel, badLabel the words before them
//   disabled, reason       cannot be chosen now, and why ("at least 3 drives"):
//                          it stays in the list, dimmed, the reason readable
//   row                    lies flat, its facts in columns, for a list of them
//   children               more for the chosen card, under its pros and cons
const ChoiceCard = ({ value, title, term, text, picture, facts = [], badge, pros, cons, goodLabel, badLabel, disabled = false, reason, row = false, tip, className = '', children }) => {
  const g = useContext(Group);
  const id = useId('oui-card-');
  const on = g.multiple ? (g.value || []).includes(value) : g.value === value;
  const off = disabled || g.disabled;
  const pill = badge && <Chips small items={[{ label: badge, status: 'info' }]} />;
  const shown = facts.filter(Boolean);
  const more = on && ((pros || []).length > 0 || (cons || []).length > 0 || children);
  const described = [text && `${id}-t`, disabled && reason && `${id}-r`].filter(Boolean).join(' ') || undefined;
  return (
    <label
      data-choice={value}
      title={tip}
      className={`@container/card relative block min-w-0 p-3 rounded-xl border transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-blue-500 ${on ? ON : OFF} ${
        off ? 'cursor-not-allowed' : `cursor-pointer ${on ? '' : 'hover:bg-gray-200/70 dark:hover:bg-white/10'}`} ${className}`}
    >
      <input
        type={g.multiple ? 'checkbox' : 'radio'} name={g.name} value={value} checked={on} disabled={off}
        aria-labelledby={`${id}-n`} aria-describedby={described}
        onChange={(e) => g.pick(value, e.currentTarget.checked)}
        className="sr-only!"
      />
      {row ? (
        <div className={disabled ? 'opacity-50' : ''}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
            <div className="w-[7.5rem] shrink-0 flex items-center">{picture}</div>
            <div className="min-w-0 flex-1 basis-28">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span id={`${id}-n`} className="text-sm font-semibold text-gray-900 dark:text-white">{title}{term && <span className="font-normal text-xs text-gray-500 dark:text-gray-400"> ({term})</span>}</span>{pill}
              </div>
              {text && <div id={`${id}-t`} className="text-xs text-gray-600 dark:text-gray-300">{text}</div>}
            </div>
            {shown.length > 0 && (
              <div className="grid gap-x-3 gap-y-2 w-full justify-between grid-cols-[var(--narrow)] @min-[34rem]/card:w-auto @min-[34rem]/card:gap-x-4 @min-[34rem]/card:grid-cols-[var(--wide)]"
                style={{ '--narrow': `repeat(${shown.length}, auto)`, '--wide': shown.map((f) => f.width || 'auto').join(' ') }}>
                {shown.map((f) => (
                  <div key={f.label} className="min-w-0" title={f.title}>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400">{f.label}</div>
                    <div className={`text-sm font-medium ${TONES[f.tone] || TONES.plain}`}>{f.value}</div>
                  </div>
                ))}
              </div>
            )}
            {disabled && reason && !shown.length && <div id={`${id}-r`} className="text-xs text-gray-900 dark:text-white">{reason}</div>}
          </div>
        </div>
      ) : (
        <div className={disabled ? 'opacity-50' : ''}>
          {/* Wide: the picture over the name. Narrow (a phone, one card a
              line): beside it. */}
          <div className="flex items-center gap-3 @max-[17rem]/card:block">
            {picture && <div className="shrink-0 -ml-1">{picture}</div>}
            <div className={`min-w-0 flex-1 ${picture ? '@max-[17rem]/card:mt-2' : ''}`}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span id={`${id}-n`} className="text-sm font-semibold text-gray-900 dark:text-white">{title}{term && <span className="font-normal text-xs text-gray-500 dark:text-gray-400"> ({term})</span>}</span>{pill}
              </div>
              {text && <div id={`${id}-t`} className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">{text}</div>}
            </div>
          </div>
          {shown.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-1.5">
              {shown.map((f) => (
                <div key={f.label} className="flex items-start justify-between gap-2 text-xs" title={f.title}>
                  <span className="text-gray-500 dark:text-gray-400">{f.label}</span>
                  <span className={`font-medium text-right ${TONES[f.tone] || TONES.plain}`}>{f.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {disabled && reason && !(row && !shown.length) && <div id={`${id}-r`} className="mt-1.5 text-xs text-gray-600 dark:text-gray-300">{reason}</div>}
      {more && (
        <div className="mt-2.5 pt-2.5 border-t border-gray-200 dark:border-white/10 space-y-2">
          <ProsCons pros={pros} cons={cons} goodLabel={goodLabel} badLabel={badLabel} />
          {children}
        </div>
      )}
    </label>
  );
};

export default ChoiceCard;
