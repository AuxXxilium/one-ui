import { h } from 'preact';
import { useLayoutEffect, useRef, useState } from 'preact/hooks';

// Two sliders that look like ToggleSwitch: a grey track, the accent where it
// is "on", the switch's white 20 px knob. Both are drawn over a real <input
// type="range"> that is invisible but takes the pointer and the keyboard, so
// dragging, a click anywhere on it, the arrow keys, Home/End and a screen
// reader all work as on a native slider. Plain pages get the same two from
// one-ui-plain.css + one-ui-plain.js (input.oui-slider, select.oui-steps).
//
// The input's own thumb is 20 px wide like the knob (one-ui.css,
// .oui-slider-input), so where the browser puts a value is exactly where the
// knob is drawn.

const pctOf = (v, min, max) => (max > min ? Math.min(1, Math.max(0, (Number(v) - min) / (max - min))) : 0);

// Slider: a value anywhere between min and max.
//
//   value, min, max, step     as on an <input type="range">
//   onInput(value)            while dragging (a number)
//   onChange(value)           when let go (optional)
//   format(value)             the text of a value: "2.4 GHz", "45 %"
//   showValue                 true: the value beside the slider (default);
//                             false: only the bubble over the knob while it
//                             moves
//   ends                      true: min and max under the track's ends
//   disabled, className, aria-label / id (passed to the input)
export default function Slider({
  value, min = 0, max = 100, step = 1, onInput, onChange, format = String,
  showValue = true, ends = false, disabled, className = '', ...rest
}) {
  const p = pctOf(value, min, max);
  const text = format(Number(value));
  return (
    <div className={`oui-slider-wrap flex items-center gap-3 ${disabled ? 'opacity-50' : ''} ${className}`}>
      <div className="relative flex-1 min-w-0">
        <div className="relative h-6" style={{ '--p': p }}>
          <span aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600" />
          <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-blue-600"
            style={{ width: 'calc(10px + (100% - 20px) * var(--p))' }} />
          <input
            {...rest}
            type="range"
            className="oui-slider-input peer absolute inset-0 w-full h-full"
            min={min} max={max} step={step} value={value} disabled={disabled}
            aria-valuetext={text}
            onInput={(e) => onInput && onInput(Number(e.currentTarget.value))}
            onChange={(e) => onChange && onChange(Number(e.currentTarget.value))}
          />
          <span aria-hidden="true"
            className="pointer-events-none absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-shadow
              peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800
              peer-active:shadow-md"
            style={{ left: 'calc((100% - 20px) * var(--p))' }} />
          {/* The value over the knob while it moves or has the keyboard. */}
          <span aria-hidden="true"
            className="pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5
              text-xs font-medium tabular-nums bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow
              opacity-0 transition-opacity peer-active:opacity-100 peer-focus-visible:opacity-100"
            style={{ left: 'calc(10px + (100% - 20px) * var(--p))' }}>{text}</span>
        </div>
        {ends && (
          <div aria-hidden="true" className="flex justify-between text-xs tabular-nums text-gray-500 dark:text-gray-400">
            <span>{format(min)}</span><span>{format(max)}</span>
          </div>
        )}
      </div>
      {showValue && (
        <span className="shrink-0 min-w-[3.5rem] text-right text-sm font-medium tabular-nums text-gray-900 dark:text-white">{text}</span>
      )}
    </div>
  );
}

// StepSlider: one of a few fixed points, in order (a level, a time). Drawn
// as a long switch: the full-height grey track, the accent up to the knob, a
// dot for every point, the point's name under it.
//
//   items       [{ id, label }] in order, low to high
//   value       the selected id
//   onChange(id)
//   names       'all' (every point's name under it) | 'value' (only the
//               selected one's, beside the slider); default: 'all' up to
//               five points, otherwise 'value'. Names that would run into
//               each other at the width there is fall back to 'value'.
//   disabled, className (outer), aria-label / id (passed to the input)
//
// The track sits on the line of a field beside it: --oui-field-h, 28 px as
// inputClass is, unless the app's fields are of another height.
export function StepSlider({ items, value, onChange, names, disabled, className = '', ...rest }) {
  const n = items.length;
  const idx = Math.max(0, items.findIndex((it) => it.id === value));
  const p = n > 1 ? idx / (n - 1) : 0;
  const want = (names || (n <= 5 ? 'all' : 'value')) === 'all';
  const [crowded, setCrowded] = useState(false);
  const namesRef = useRef(null);
  // The names stay laid out (invisible) when crowded, so a wider window can
  // bring them back.
  useLayoutEffect(() => {
    const box = namesRef.current;
    if (!box) return undefined;
    const check = () => {
      const r = [...box.children].map((c) => c.getBoundingClientRect());
      let hit = false;
      if (r.some((x) => x.width > 0)) for (let i = 0; i + 1 < r.length; i++) if (r[i].right + 8 > r[i + 1].left) hit = true;
      setCrowded(hit);
    };
    check();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(check) : null;
    if (ro) ro.observe(box);
    return () => ro && ro.disconnect();
  }, [want, n, items.map((it) => it.label).join('\n')]);
  const all = want && !crowded;
  const at = (i) => (n > 1 ? `calc(12px + (100% - 24px) * ${i / (n - 1)})` : '12px');
  const label = items[idx] ? items[idx].label : '';
  // The room above and below the 24 px track, to the field's height.
  const pad = 'calc((var(--oui-field-h, 28px) - 24px) / 2)';
  return (
    <div className={`oui-steps-wrap flex items-start gap-2.5 ${disabled ? 'opacity-50' : ''} ${className}`}>
      <div className="relative flex-1 min-w-0" style={{ '--p': p, paddingBlock: pad }}>
        <div className="relative h-6">
          <span aria-hidden="true" className="absolute inset-0 rounded-full bg-gray-300 dark:bg-gray-600" />
          <span aria-hidden="true" className="absolute inset-y-0 left-0 rounded-full bg-blue-600 transition-[width] duration-200"
            style={{ width: 'calc(24px + (100% - 24px) * var(--p))' }} />
          {items.map((it, i) => (
            <span key={it.id} aria-hidden="true"
              className={`absolute top-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full
                ${i <= idx ? 'bg-white/70' : 'bg-gray-500/50 dark:bg-white/30'}`}
              style={{ left: at(i) }} />
          ))}
        </div>
        {want && (
          <div aria-hidden="true" ref={namesRef} className={`relative ${all ? 'h-5 mt-1' : 'h-0 invisible'}`}>
            {items.map((it, i) => (
              <span key={it.id}
                className={`absolute top-0 whitespace-nowrap text-xs ${i === 0 ? '' : i === n - 1 ? '-translate-x-full' : '-translate-x-1/2'}
                  ${i === idx ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
                style={{ left: i === 0 ? '0' : i === n - 1 ? '100%' : at(i) }}>{it.label}</span>
            ))}
          </div>
        )}
        {/* Over the track and the names: a click on a name picks its point. */}
        <input
          {...rest}
          type="range"
          className="oui-slider-input peer absolute top-0 left-0.5"
          style={{ width: 'calc(100% - 4px)', height: all ? 'calc(var(--oui-field-h, 28px) + 24px)' : 'var(--oui-field-h, 28px)' }}
          min={0} max={Math.max(0, n - 1)} step={1} value={idx} disabled={disabled}
          aria-valuetext={label}
          onInput={(e) => { const it = items[Number(e.currentTarget.value)]; if (it && it.id !== value && onChange) onChange(it.id); }}
        />
        <span aria-hidden="true"
          className="pointer-events-none absolute w-5 h-5 rounded-full bg-white shadow transition-[left] duration-200
            peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-gray-800"
          style={{ left: 'calc(2px + (100% - 24px) * var(--p))', top: `calc(${pad} + 2px)` }} />
      </div>
      {!all && (
        <span className="shrink-0 min-w-[3.5rem] text-sm font-medium text-gray-900 dark:text-white" style={{ lineHeight: 'var(--oui-field-h, 28px)' }}>{label}</span>
      )}
    </div>
  );
}
