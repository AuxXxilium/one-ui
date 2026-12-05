import { h, Fragment } from 'preact';
import { useState } from 'preact/hooks';
import {
  Button, Icon, IconTile, ToggleSwitch, ACCENT_PRESETS, inputClass, labelClass, hintClass,
} from '../../../src/index';
import { BLOCKS } from './blocks';
import { ICON_NAMES } from './icons';
import { slugs } from './generate';

// The panel on the right: the fields of whatever is picked on the canvas, and
// with nothing picked, the page's and the app's own.

const Section = ({ icon, title, subtitle, actions, children }) => (
  <section className="panel rounded-2xl overflow-hidden">
    <div className="px-3 py-2.5 bg-gray-200/50 dark:bg-gray-900/30 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 min-w-0">
        {icon && <IconTile icon={icon} className="w-8! h-8!" />}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-white truncate">{title}</h3>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex items-center gap-0.5 shrink-0">{actions}</div>}
    </div>
    <div className="p-3 space-y-3">{children}</div>
  </section>
);

// Every icon, to pick one from: the chosen one and its name, the grid below
// it when opened.
const IconPicker = ({ value, onChange, optional }) => {
  const [open, setOpen] = useState(false);
  const [find, setFind] = useState('');
  const names = ICON_NAMES.filter((n) => n.toLowerCase().includes(find.toLowerCase()));
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`${inputClass} flex! items-center gap-2 text-left`}
      >
        {value ? <Icon icon={value} /> : <span className="w-4" />}
        <span className="flex-1 truncate">{value || 'No icon'}</span>
        <Icon icon="chevronDown" size={14} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-1.5 rounded-xl bg-gray-100/70 dark:bg-gray-900/50 p-2 space-y-2">
          <input className={inputClass} placeholder="Find an icon" value={find} onInput={(e) => setFind(e.currentTarget.value)} aria-label="Find an icon" />
          <div className="grid grid-cols-7 gap-1 max-h-44 overflow-y-auto scrollbar-thin">
            {optional && (
              <button type="button" title="No icon" onClick={() => { onChange(''); setOpen(false); }} className="h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-white dark:hover:bg-gray-700">
                <Icon icon="ban" />
              </button>
            )}
            {names.map((n) => (
              <button
                key={n}
                type="button"
                title={n}
                aria-label={n}
                onClick={() => { onChange(n); setOpen(false); }}
                className={`h-8 rounded-lg flex items-center justify-center ${n === value ? 'bg-blue-600 text-on-accent' : 'text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-700'}`}
              >
                <Icon icon={n} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// One field of the inspector, by its type.
const Field = ({ f, value, onChange, pages }) => {
  const id = `insp-${f.key}`;
  const hint = f.hint && <p className={hintClass}>{f.hint}</p>;
  if (f.type === 'toggle') {
    return (
      <div>
        <ToggleSwitch size="sm" checked={!!value} onChange={onChange}><span className="text-sm text-gray-700 dark:text-gray-300">{f.label}</span></ToggleSwitch>
        {hint}
      </div>
    );
  }
  let input;
  if (f.type === 'textarea') {
    input = (
      <textarea
        id={id}
        rows={f.rows || 3}
        spellcheck={!f.mono}
        className={`${inputClass} ${f.mono ? 'font-mono text-xs! leading-5' : ''} resize-y`}
        value={value || ''}
        onInput={(e) => onChange(e.currentTarget.value)}
      />
    );
  } else if (f.type === 'select' || f.type === 'page') {
    const opts = f.type === 'page' ? [['', 'Pick a page'], ...pages.map((p) => [p.id, p.title])] : f.options;
    input = (
      <select id={id} className={inputClass} value={value == null ? '' : value} onChange={(e) => onChange(e.currentTarget.value)}>
        {opts.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
      </select>
    );
  } else if (f.type === 'icon') {
    input = <IconPicker value={value} onChange={onChange} optional />;
  } else {
    input = <input id={id} className={inputClass} value={value == null ? '' : value} placeholder={f.placeholder} onInput={(e) => onChange(e.currentTarget.value)} />;
  }
  return (
    <div>
      <label className={labelClass} htmlFor={f.type === 'icon' ? undefined : id}>{f.label}</label>
      {input}
      {hint}
    </div>
  );
};

const Fields = ({ fields, values, onChange, pages }) => fields
  .filter((f) => !f.show || f.show(values))
  .map((f) => <Field key={f.key} f={f} value={values[f.key]} onChange={(v) => onChange(f.key, v)} pages={pages} />);

// The picked block's fields, the server's under a heading of their own.
export const BlockPanel = ({ block, pages, onProp, onParent, onUp, onDown, onCopy, onDelete }) => {
  const def = BLOCKS[block.type];
  const own = def.fields.filter((f) => f.group !== 'backend');
  const backend = def.fields.filter((f) => f.group === 'backend');
  return (
    <Fragment>
      <Section
        icon={def.icon}
        title={def.label}
        subtitle={def.hint}
        actions={(
          <Fragment>
            {onParent && <Button variant="ghost" size="xs" icon="chevronLeft" iconOnly onClick={onParent}>Pick what holds it</Button>}
            <Button variant="ghost" size="xs" icon="arrowUp" iconOnly onClick={onUp}>Move up (Alt+↑)</Button>
            <Button variant="ghost" size="xs" icon="arrowDown" iconOnly onClick={onDown}>Move down (Alt+↓)</Button>
            <Button variant="ghost" size="xs" icon="copy" iconOnly onClick={onCopy}>Duplicate (Ctrl+D)</Button>
            <Button variant="ghost" size="xs" icon="trash" iconOnly onClick={onDelete} className="text-red-600! dark:text-red-400!">Delete (Del)</Button>
          </Fragment>
        )}
      >
        {own.length ? <Fields fields={own} values={block.props} onChange={onProp} pages={pages} /> : (
          <p className="text-sm text-gray-500 dark:text-gray-400">Nothing to set: drag it where it should go.</p>
        )}
      </Section>
      {backend.length > 0 && (
        <Section icon="server" title="Backend" subtitle="Where it talks to the server">
          <Fields fields={backend} values={block.props} onChange={onProp} pages={pages} />
        </Section>
      )}
    </Fragment>
  );
};

export const PagePanel = ({ project, page, onPage, onLeft, onRight, onCopy, onDelete }) => (
  <Section
    icon={page.icon || 'file'}
    title="This page"
    subtitle={`Its address ends in #${slugs(project)[page.id]}`}
    actions={(
      <Fragment>
        <Button variant="ghost" size="xs" icon="chevronLeft" iconOnly onClick={onLeft}>Earlier in the page list</Button>
        <Button variant="ghost" size="xs" icon="chevronRight" iconOnly onClick={onRight}>Later in the page list</Button>
        <Button variant="ghost" size="xs" icon="copy" iconOnly onClick={onCopy}>Duplicate the page</Button>
        <Button variant="ghost" size="xs" icon="trash" iconOnly onClick={onDelete} disabled={project.pages.length < 2} className="text-red-600! dark:text-red-400!">Delete the page</Button>
      </Fragment>
    )}
  >
    <Fields
      fields={[
        { key: 'title', label: 'Name in the page list', type: 'text' },
        { key: 'icon', label: 'Icon', type: 'icon' },
        { key: 'section', label: 'Under the heading', type: 'text', placeholder: 'None', hint: 'Pages with the same heading are grouped under it in the page list.' },
      ]}
      values={page}
      onChange={onPage}
    />
  </Section>
);

export const AppPanel = ({ project, onApp, onRestart }) => (
  <Section icon="apps" title="The app" subtitle="Its name, colour and server">
    <Fields
      fields={[
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'subtitle', label: 'Line under the name', type: 'text' },
        { key: 'logo', label: 'Letters on the logo', type: 'text', hint: 'One or two.' },
        { key: 'accent', label: 'Colour', type: 'select', options: ACCENT_PRESETS.map((p) => [p.id, p.label]), hint: 'For a first visit. Each visitor can pick another top right, and it is remembered.' },
        { key: 'nav', label: 'Page list', type: 'select', options: [['auto', 'When there is more than one page'], ['always', 'Always'], ['never', 'Never']] },
        { key: 'api', label: 'Server address', type: 'text', placeholder: 'Empty: the server the page is on', hint: 'Put before every address that starts with /. API_BASE in the file.' },
      ]}
      values={project}
      onChange={(k, v) => onApp(k, k === 'logo' ? v.slice(0, 2) : v)}
    />
    <div className="pt-1">
      <Button variant="secondary" size="xs" icon="rollback" onClick={onRestart}>Start again from the sample</Button>
    </div>
  </Section>
);
