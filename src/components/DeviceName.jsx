import { h } from 'preact';

// A drive or a network adapter by what it is ("Samsung SSD 990 PRO 2TB"), not
// by the system's name for it (nvme0n1), which is in the tooltip (the owner,
// 2026-12-26). Two of the same kind each carry the system's name in small.
//
//   const nameOf = deviceNames(drives.map((d) => ({ dev: d.name, name: d.model })));
//   <DeviceName of={nameOf('nvme0n1')} />
//   nameOf('nvme0n1').text      the same in one string, for a chart's legend

const tidy = (s) => {
  const x = String(s || '').replace(/\((R|TM|C)\)/gi, '').replace(/\s+/g, ' ').trim();
  return /^unknown$/i.test(x) ? '' : x;
};
// nvme0n1p3 -> nvme0n1, sata1p3 -> sata1, sda3 -> sda.
const whole = (dev) => String(dev).replace(/^(nvme\d+n\d+|mmcblk\d+|sata\d+|sas\d+)p\d+$/, '$1').replace(/^([svx]+d[a-z]+)\d+$/, '$1');

// list: { dev, name, short } of each device; short is what stands for dev where
// it is shown (nvme0). The answer finds a partition's and "nvme0" for nvme0n1 (or the other way) too.
export const deviceNames = (list) => {
  const all = (list || []).filter((x) => x && x.dev).map((x) => ({ dev: String(x.dev), name: tidy(x.name), short: x.short || String(x.dev) }));
  const count = {};
  all.forEach((x) => { if (x.name) count[x.name] = (count[x.name] || 0) + 1; });
  return (dev) => {
    const key = whole(dev);
    const x = all.find((y) => y.dev === key) || all.find((y) => /^nvme\d+$/.test(key) && y.dev.startsWith(`${key}n`))
      || all.find((y) => y.dev === key.replace(/^(nvme\d+)n\d+$/, '$1')) || { short: String(dev) };
    if (!x.name) return { dev: String(dev), short: x.short, name: x.short, twin: false, known: false, text: x.short };
    const twin = count[x.name] > 1;
    return { dev: String(dev), short: x.short, name: x.name, twin, known: true, text: twin ? `${x.name} (${x.short})` : x.name };
  };
};

//   of      an answer of deviceNames
//   title   the tooltip in place of "name · dev"
//   plain   inside a button or a row that is pressed: no stop of its own for the
//           keyboard. Without it a touch or the Tab key shows the system's name.
//   wrap    a long name goes on in a second line, in place of "..."
const DeviceName = ({ of, title, plain = false, wrap = false, className = '' }) => (
  <span className={`oui-device group/dev inline-flex items-baseline gap-1.5 min-w-0 max-w-full rounded-sm ${wrap ? 'flex-wrap' : ''} ${className}`}
    title={title || [of.name, of.name !== of.dev && of.dev].filter(Boolean).join(' · ')} tabIndex={plain || !of.known ? undefined : 0}>
    <span className={wrap ? 'min-w-0 wrap-anywhere' : 'truncate'}>{of.name}</span>
    {of.known && (of.twin || !plain) && (
      <span className={`shrink-0 font-mono font-normal text-[11px] text-gray-500 dark:text-gray-400 ${of.twin ? '' : 'hidden group-focus/dev:inline'}`}>{of.short}</span>
    )}
  </span>
);

export default DeviceName;
