import { h } from 'preact';

// arc-control's switch: a 44 x 24 track with a white knob, the accent when on.
// The small one is for a toolbar or a text-xs line.
const SIZES = {
  md: { track: 'w-11 h-6', knob: 'w-5 h-5', on: 'translate-x-5' },
  sm: { track: 'w-9 h-5', knob: 'w-4 h-4', on: 'translate-x-4' },
};

// The switch alone, in place of an <input type="checkbox"> in a label the
// caller lays out; onChange gets the input's own event (e.target.checked).
//
// A real checkbox with role="switch", lying invisible OVER the drawn track: a
// click on the switch is a click on the checkbox, inside a label or not, a
// label around it toggles it from its text, and a form reads it like any
// other field. From Ignis.
export const Toggle = ({ checked, disabled, onChange, size = 'md', className = '', ...rest }) => {
  const s = SIZES[size] || SIZES.md;
  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <input
        {...rest}
        type="checkbox"
        role="switch"
        className={`peer absolute inset-0 z-10 m-0 h-full w-full appearance-none opacity-0 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
        checked={!!checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span
        aria-hidden="true"
        className={`block ${s.track} rounded-full transition-colors duration-200 ${checked ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'} ${disabled ? 'opacity-50' : ''} peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0.5 left-0.5 ${s.knob} rounded-full bg-white shadow transition-transform duration-200 ${checked ? s.on : ''} ${disabled ? 'opacity-80' : ''}`}
      />
    </span>
  );
};

// An on/off switch, for settings that apply as soon as they are flipped.
// Picking items from a list stays a checkbox: that is choosing, not switching
// something on (one-ui.css draws those).
//
//   checked, onChange(next), disabled
//   size        'md' (default, a text-sm line) or 'sm' (a toolbar, text-xs)
//   label       what a screen reader announces when no visible text names it
//   children    the switch's name, drawn beside it; the name is clickable too
const ToggleSwitch = ({ checked, onChange, disabled, label, size = 'md', className = '', children }) => {
  const toggle = (
    <Toggle
      size={size}
      checked={checked}
      disabled={disabled}
      aria-label={children ? undefined : label}
      className={children ? '' : className}
      onChange={(e) => { if (onChange) onChange(e.currentTarget.checked); }}
    />
  );
  if (!children) return toggle;
  return (
    <label className={`inline-flex items-start gap-3 ${size === 'sm' ? 'text-xs' : 'text-sm'} text-gray-700 dark:text-gray-300 ${disabled ? 'cursor-default' : 'cursor-pointer'} ${className}`}>
      {toggle}
      {/* pt-0.5 sets the first line level with the knob; a second line, a
          hint under the name, runs on below. */}
      <span className="min-w-0 pt-0.5 select-none">{children}</span>
    </label>
  );
};

export default ToggleSwitch;
