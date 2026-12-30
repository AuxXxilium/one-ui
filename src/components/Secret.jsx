import { h } from 'preact';
import { useState } from 'preact/hooks';
import { Icon } from '../icons';
import { t } from '../i18n';

// A serial number, a MAC address, a key: what identifies a device or opens
// something is never open on the screen by itself. Dots, and a switch that
// shows it. Give it no title with the value in it.
//
//   value      what is behind the dots; nothing: nothing is drawn
//   what       its word, for the switch ("Serial")
const DOTS = '••••••••';
const Eye = ({ shown, onClick, what, showLabel, hideLabel }) => (
  <button type="button" aria-pressed={shown} onClick={(e) => { e.stopPropagation(); onClick(); }}
    aria-label={`${shown ? hideLabel : showLabel}${what ? `: ${what}` : ''}`} title={shown ? hideLabel : showLabel}
    className={`shrink-0 grid place-items-center w-7 h-7 -my-1 rounded-lg transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 ${shown ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>
    <Icon icon="eye" size={15} />
  </button>
);

export const Secret = ({ value, what, showLabel = t('Show'), hideLabel = t('Hide'), className = '' }) => {
  const [shown, setShown] = useState(false);
  if (value === null || value === undefined || value === '') return null;
  return (
    <span data-secret={shown ? 'shown' : 'hidden'} className={`inline-flex items-center gap-1 max-w-full ${className}`}>
      <span className="min-w-0 wrap-anywhere">{shown ? value : DOTS}</span>
      <Eye shown={shown} onClick={() => setShown(!shown)} what={what} showLabel={showLabel} hideLabel={hideLabel} />
    </span>
  );
};

// The same for a longer text with such values in it: find is a RegExp (g)
// whose first group, or whole match, is one of them.
export const SecretText = ({ text, find, what, showLabel = t('Show'), hideLabel = t('Hide'), className = '' }) => {
  const [shown, setShown] = useState(false);
  const covered = String(text || '').replace(find, (m, g) => (typeof g === 'string' ? m.replace(g, DOTS) : DOTS));
  return (
    <div className="min-w-0" data-secret={shown ? 'shown' : 'hidden'}>
      {covered !== text && <div className="flex items-center justify-end gap-1 mb-1 text-xs text-gray-600 dark:text-gray-400">{what}<Eye shown={shown} onClick={() => setShown(!shown)} what={what} showLabel={showLabel} hideLabel={hideLabel} /></div>}
      <pre className={className}>{shown ? text : covered}</pre>
    </div>
  );
};

// A field for one: covered once it has been filled in and left.
export const SecretInput = ({ value, what, showLabel = t('Show'), hideLabel = t('Hide'), onFocus, onBlur, className = '', ...rest }) => {
  const [shown, setShown] = useState(false);
  const [here, setHere] = useState(false);
  return (
    <span className="relative block" data-secret={shown || here || !value ? 'shown' : 'hidden'}>
      <input value={value} className={`${className} ${value ? 'pr-9!' : ''}`} style={value && !shown && !here ? { WebkitTextSecurity: 'disc' } : undefined}
        {...rest}
        onFocus={(e) => { if (!value) setHere(true); if (onFocus) onFocus(e); }} onBlur={(e) => { setHere(false); if (onBlur) onBlur(e); }} />
      {value ? <span className="absolute right-1 inset-y-0 grid place-items-center"><Eye shown={shown} onClick={() => setShown(!shown)} what={what} showLabel={showLabel} hideLabel={hideLabel} /></span> : null}
    </span>
  );
};

export default Secret;
