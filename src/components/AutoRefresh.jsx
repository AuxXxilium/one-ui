import { h } from 'preact';
import { useState } from 'preact/hooks';
import Button from './Button';
import { Toggle } from './ToggleSwitch';
import { t } from '../i18n';

// Auto-refresh for a page whose figures move - a monitor, a queue, a log - as
// arc-control's pages have it, from Firevisor: a switch named Auto-refresh and
// a Refresh button beside it, for the page header. Off, the page polls nothing
// and shows its last reading until Refresh is pressed.
//
//   const [live, setLive] = useAutoRefresh('monitor');
//   useVisiblePoll(load, 5000, live);
//   <PageHeader …><AutoRefresh on={live} onChange={setLive} onRefresh={load} every={5} /></PageHeader>
//
// useAutoRefresh remembers the choice per page in this browser: how one
// person likes to read a page. On by default.
// `prefix` for an app that keeps it under a key of its own.
export const useAutoRefresh = (page, initial = true, prefix = 'oneui_autorefresh') => {
  const key = `${prefix}:${page}`;
  const [on, setOn] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? saved === 'on' : initial;
    } catch (e) {
      return initial;
    }
  });
  const set = (next) => {
    setOn(next);
    try { localStorage.setItem(key, next ? 'on' : 'off'); } catch (e) { /* this visit only */ }
  };
  return [on, set];
};

//   on, onChange(next)   the switch
//   onRefresh            one reading now; leave it out for no button
//   busy                 a reading is under way: the arrows turn, the button waits
//   every                the polling interval in seconds, for the tooltip
//   label, refreshLabel, everyLabel  the words, for an app in another language
//                        (everyLabel(seconds) the tooltip)
const AutoRefresh = ({ on, onChange, onRefresh, busy = false, every, label = t('Auto-refresh'), refreshLabel = t('Refresh'), everyLabel = (n) => t('Updating every {n}s', { n }) }) => (
  <div className="flex items-center gap-2">
    <label
      className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none"
      title={every ? everyLabel(every) : undefined}
    >
      <Toggle checked={on} onChange={(e) => onChange(e.currentTarget.checked)} />
      <span>{label}</span>
    </label>
    {onRefresh && (
      <Button variant="secondary" icon="refresh" spin={busy} onClick={onRefresh} disabled={busy}>
        {refreshLabel}
      </Button>
    )}
  </div>
);

export default AutoRefresh;
