import { h } from 'preact';

// A card of a page made of pictures: a short title and, right of it, how it is
// in one or two words or a button. No band and no glyph beside the title: the
// picture under it says what the card is about.
//
//   title    a keyword ("Storage")
//   note     one or two words at the right ("OK", "2 of 4 running")
//   tone     ok, warning, error: the note's colour
//   chips    a Chips under the title
//   actions  buttons in place of the note, or after it
const TONE = { ok: 'text-green-700 dark:text-green-400', warning: 'text-amber-700 dark:text-amber-400', error: 'text-red-600 dark:text-red-400' };

const SectionCard = ({ title, note, tone, chips, actions, children, className = '', ...rest }) => (
  <section aria-label={title} className={`@container min-w-0 rounded-2xl panel p-4 ${className}`} {...rest}>
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-h-8">
      <h3 className="min-w-0 text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
      {(note || actions) && (
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {note && <span className={`text-sm font-medium ${TONE[tone] || 'text-gray-600 dark:text-gray-400'}`}>{note}</span>}
          {actions}
        </div>
      )}
    </div>
    {chips && <div className="mt-1 flex flex-wrap gap-1.5">{chips}</div>}
    <div className="mt-3">{children}</div>
  </section>
);

export default SectionCard;
