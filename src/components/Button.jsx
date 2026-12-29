import { h, createContext, cloneElement, toChildArray } from 'preact';
import { useContext, useRef } from 'preact/hooks';
import { Icon, ICONS } from '../icons';

const BASE = 'font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800 disabled:opacity-50 disabled:cursor-not-allowed';

// No button has a border: each is a fill that steps darker on hover.
const VARIANTS = {
  // text-on-accent rather than white: white on the Amber preset is 1.67:1.
  primary: 'bg-blue-600 hover:bg-blue-700 text-on-accent shadow-xs focus-visible:ring-blue-500',
  // A light tint rather than white, which on a white card would vanish.
  secondary: 'bg-gray-200/70 hover:bg-gray-200 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white focus-visible:ring-gray-500',
  success: 'bg-green-600 hover:bg-green-700 text-white focus-visible:ring-green-500',
  danger: 'bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500',
  warning: 'bg-yellow-600 hover:bg-yellow-700 text-white focus-visible:ring-yellow-500',
  // The accent-coloured secondary. The name is from when it was outlined.
  outline: 'bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500',
  // Kept for the call sites that ask for it by name: an outline button that
  // holds an icon on its own.
  icon: 'bg-blue-100 hover:bg-blue-200/70 text-blue-700 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 dark:text-blue-400 focus-visible:ring-blue-500',
  // No fill until hovered, for a row of quiet actions.
  ghost: 'text-gray-600 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/10 focus-visible:ring-gray-500',
};

// sm is the default and sets the scale for the whole interface: a page whose
// buttons were larger than the ones people use most felt oversized.
const SIZES = {
  xs: 'px-2 py-0.5 text-xs',
  sm: 'px-2.5 py-1 text-sm',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-sm',
};

// Buttons that say it with their glyph alone, by rule rather than one by one
// (from Ignis): <IconOnly.Provider value={(glyph, name) => true}>. A button
// inside whose glyph the rule accepts shows only the glyph, its name the
// tooltip and the accessible name; any other keeps its words, and so does one
// without a glyph. isPlainAction (icons.jsx) is Ignis's rule: Refresh with the
// arrows, Delete with the bin, any Add with the plus. Default false: every
// button keeps its words. Modal sets it back to false for a dialog, where a
// button's words are the choice being made.
export const IconOnly = createContext(false);

const textOf = (kids) => toChildArray(kids)
  .map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : ''))
  .join('').replace(/\s+/g, ' ').trim();

// A glyph's own margin was for the name beside it.
const bare = (g) => (typeof g.props?.className === 'string'
  ? cloneElement(g, { className: g.props.className.replace(/(^|\s)m[lrxse]-\S+/g, ' ').trim() })
  : g);

// icon: a name from ICONS (or a glyph) drawn before the label. With iconOnly
// the button shows just the icon, and its text becomes the tooltip and the
// label a screen reader announces.
//
//   keepLabel   keeps its words whatever the IconOnly rule says: a weighty
//               one-off action (Apply and reboot, Shut down), or words that
//               are the information
//   iconSize    the glyph's, in px, where the size's own does not fit
//   gap         false: no space of its own between the parts, for children
//               that bring their own (<Icon className="mr-1.5" /> Save)
const Button = ({
  children, variant = 'primary', size = 'sm', icon, iconOnly = false, keepLabel = false, gap = true, spin = false, iconSize: wanted,
  className = '', ...props
}) => {
  const rule = useContext(IconOnly);
  // Busy, a button's glyph turns into the spinner: it keeps the choice its
  // resting glyph made, rather than growing its name for a second.
  const chosen = useRef(false);
  const kids = toChildArray(children);
  const glyphs = icon ? [] : kids.filter((c) => c && typeof c === 'object');
  const drawn = icon ? [typeof icon === 'string' ? ICONS[icon] : icon] : glyphs.map((g) => g.props?.icon).map((i) => (typeof i === 'string' ? ICONS[i] : i));
  const name = textOf(children);
  if (typeof rule === 'function' && drawn.length && drawn.every(Boolean) && !drawn.includes(ICONS.spinner)) {
    chosen.current = drawn.every((i) => rule(i, name));
  }
  const byRule = !iconOnly && !keepLabel && !!rule && !!name && (typeof rule === 'function' ? chosen.current : drawn.length > 0);
  const alone = iconOnly || byRule;

  const own = {};
  if (byRule) {
    own['aria-label'] = props['aria-label'] || name;
    own.title = props.title || name;
  } else if (iconOnly && typeof children === 'string') {
    own['aria-label'] = props['aria-label'] || children;
    own.title = props.title || children;
  }
  const iconSize = wanted || (alone ? (size === 'xs' ? 14 : 16) : size === 'xs' ? 12 : 14);
  // As tall as a button with words; the same shape for every one of them.
  const sizeClass = byRule || (iconOnly && size === 'sm') ? 'h-7 px-2 text-sm'
    : `${SIZES[size] || SIZES.sm} ${iconOnly ? (size === 'xs' ? 'px-1.5!' : 'px-2!') : ''}`;
  return (
    <button
      type="button"
      className={`${BASE} ${gap ? 'gap-1.5' : ''} ${VARIANTS[variant] || VARIANTS.primary} ${sizeClass} ${className}`}
      {...props}
      {...own}
    >
      {icon && <Icon icon={icon} size={iconSize} className={spin ? 'shrink-0 animate-spin' : 'shrink-0'} />}
      {byRule ? glyphs.map(bare) : !iconOnly && children}
    </button>
  );
};

export default Button;
