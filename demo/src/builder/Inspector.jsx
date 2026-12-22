import { h, Fragment } from 'preact';
import { useState } from 'preact/hooks';
import {
  Button, Icon, IconTile, ToggleSwitch, ACCENT_PRESETS, swatchOf, inputClass, labelClass, hintClass,
} from '../../../src/index';
import { BLOCKS } from './blocks';
import { ICON_NAMES } from './icons';
import { slugs, LANGS } from './generate';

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
  } else if (f.type === 'accent') {
    // The colours as the appearance menu shows them, the one in use ringed.
    input = (
      <div className="flex flex-wrap gap-2.5 p-0.5" role="radiogroup" aria-label={f.label}>
        {ACCENT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={p.id === value}
            title={p.label}
            aria-label={p.label}
            onClick={() => onChange(p.id)}
            className={`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${p.id === value
              ? 'shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]'
              : 'shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]'}`}
            style={{ backgroundColor: swatchOf(p) }}
          />
        ))}
      </div>
    );
  } else {
    input = <input id={id} className={inputClass} value={value == null ? '' : value} placeholder={f.placeholder} onInput={(e) => onChange(e.currentTarget.value)} />;
  }
  return (
    <div>
      <label className={labelClass} htmlFor={f.type === 'icon' || f.type === 'accent' ? undefined : id}>{f.label}</label>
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
  // A Backend heading only over fields it shows: a card's status corner
  // asks for an address only when it comes from the server.
  const backend = def.fields.filter((f) => f.group === 'backend' && (!f.show || f.show(block.props)));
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

export const AppPanel = ({ project, onApp, onUser, onRestart }) => (
  <Section icon="apps" title="The app" subtitle="Its name, colour and server">
    <Fields
      fields={[
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'subtitle', label: 'Line under the name', type: 'text' },
        { key: 'logo', label: 'Letters on the logo', type: 'text', hint: 'One or two.' },
        { key: 'accent', label: 'Colour', type: 'accent' },
        { key: 'colours', label: 'Visitors can pick another colour', type: 'toggle', hint: 'In the appearance choices, kept in their browser. Off: the app is always in this colour.' },
        { key: 'top', label: 'Top right', type: 'select', options: [['user', 'A user menu'], ['look', 'A light and dark button'], ['none', 'Nothing']], hint: 'The user menu holds the appearance choices too, one step in.' },
        { key: 'nav', label: 'Page list', type: 'select', options: [['auto', 'When there is more than one page'], ['always', 'Always'], ['never', 'Never']] },
        { key: 'mark', label: 'Selected page and row marked by', type: 'select', options: [['tile', 'Filled tile: a raised row, its icon filled in its colour'], ['raised', 'Raised: a raised row with a bar down its left edge'], ['bar', 'Left bar: a card-coloured row with a bar'], ['corner', 'A corner in the colour']], hint: 'The page list and the rows of the columns alike.' },
        { key: 'lang', label: 'Language of its own words', type: 'select', options: LANGS, hint: 'The appearance choices, the user menu’s button and the buttons of a question. Your pages say what you write on them.' },
        { key: 'api', label: 'Server address', type: 'text', placeholder: 'Empty: the server the page is on', hint: 'Put before every address that starts with /. API_BASE in the file.' },
      ]}
      values={project}
      onChange={(k, v) => onApp(k, k === 'logo' ? v.slice(0, 2) : v)}
    />
    <div className="pt-1 flex flex-wrap gap-2">
      {project.top === 'user' && <Button variant="secondary" size="xs" icon="user" onClick={onUser}>The user menu</Button>}
      <Button variant="secondary" size="xs" icon="rollback" onClick={onRestart}>Start again from the sample</Button>
    </div>
  </Section>
);

// What one entry of the user menu does, as a button's choices.
const ENTRY_FIELDS = [
  { key: 'label', label: 'Words', type: 'text' },
  { key: 'icon', label: 'Icon', type: 'icon' },
  { key: 'action', label: 'When picked', type: 'select', options: [['page', 'Open a page'], ['link', 'Open a web address'], ['api', 'Call the server'], ['toast', 'Say something']] },
  { key: 'page', label: 'Page', type: 'page', show: (e) => e.action === 'page' },
  { key: 'href', label: 'Address', type: 'text', placeholder: 'https://…', show: (e) => e.action === 'link' },
  { key: 'url', label: 'Call', type: 'text', placeholder: '/api/logout', show: (e) => e.action === 'api' },
  { key: 'method', label: 'As', type: 'select', options: [['POST', 'POST'], ['PUT', 'PUT'], ['PATCH', 'PATCH'], ['DELETE', 'DELETE'], ['GET', 'GET']], show: (e) => e.action === 'api' },
  { key: 'then', label: 'Then go to', type: 'text', placeholder: '/login', hint: 'Opened once the server has answered, say the sign-in page. Empty: stay here.', show: (e) => e.action === 'api' },
  { key: 'message', label: 'It says', type: 'text', show: (e) => e.action === 'toast' || (e.action === 'api' && !e.then), hint: 'In a toast at the foot of the screen.' },
  { key: 'confirm', label: 'Ask first', type: 'text', placeholder: 'Sign out?', show: (e) => e.action !== 'link' },
  { key: 'count', label: 'Number beside it', type: 'text', placeholder: 'None', hint: 'A red pill at its end: what waits there, such as open reports.' },
  { key: 'countField', label: 'Number from the server', type: 'text', placeholder: 'reports', hint: 'A field of what the user menu reads (Read from), in place of the number above.' },
  { key: 'danger', label: 'In red, at the foot', type: 'toggle', hint: 'As Sign out.' },
];

// The user menu's entries: each a row to open, move or delete.
const Entries = ({ items, pages, onItems, onAdd }) => {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-1.5">
      {items.map((it, i) => (
        <div key={it.id} className="rounded-xl bg-gray-100/70 dark:bg-gray-900/40">
          <div className="flex items-center gap-0.5 pl-2.5 pr-1 py-1">
            <button
              type="button"
              aria-expanded={open === it.id}
              onClick={() => setOpen(open === it.id ? null : it.id)}
              className={`flex-1 min-w-0 flex items-center gap-2 py-1 text-left text-sm ${it.danger ? 'text-red-600 dark:text-red-400' : 'text-gray-800 dark:text-gray-100'}`}
            >
              {it.icon ? <Icon icon={it.icon} size={14} className={it.danger ? '' : 'text-gray-500 dark:text-gray-400'} /> : <span className="w-3.5" />}
              <span className="truncate">{it.label || 'Entry'}</span>
            </button>
            <Button variant="ghost" size="xs" icon="arrowUp" iconOnly disabled={i === 0} onClick={() => onItems((list) => list.splice(i - 1, 0, list.splice(i, 1)[0]))}>Move up</Button>
            <Button variant="ghost" size="xs" icon="arrowDown" iconOnly disabled={i === items.length - 1} onClick={() => onItems((list) => list.splice(i + 1, 0, list.splice(i, 1)[0]))}>Move down</Button>
            <Button variant="ghost" size="xs" icon="trash" iconOnly onClick={() => onItems((list) => list.splice(i, 1))} className="text-red-600! dark:text-red-400!">Delete</Button>
          </div>
          {open === it.id && (
            <div className="px-2.5 pb-3 pt-1 space-y-3">
              <Fields fields={ENTRY_FIELDS} values={it} pages={pages} onChange={(k, v) => onItems((list) => { list[i][k] = v; }, `entry:${it.id}:${k}`)} />
            </div>
          )}
        </div>
      ))}
      <Button variant="secondary" size="xs" icon="plus" onClick={() => setOpen(onAdd())}>Entry</Button>
    </div>
  );
};

// The user menu top right: who it shows, where that comes from, and what is
// in it.
export const UserPanel = ({ project, onUser, onItems, onAdd, onApp }) => {
  const u = project.user;
  return (
    <Fragment>
      <Section icon="user" title="User menu" subtitle="Top right: who is signed in, and their menu" actions={<Button variant="ghost" size="xs" icon="apps" iconOnly onClick={onApp}>The app’s settings</Button>}>
        <Fields
          fields={[
            { key: 'name', label: 'Name', type: 'text', hint: 'Shown until the server says who is signed in.' },
            { key: 'tag', label: 'Tag beside it', type: 'text', placeholder: 'None', hint: 'Such as Admin.' },
            { key: 'subtitle', label: 'Line under the name', type: 'text', placeholder: 'None' },
            { key: 'badge', label: 'Number on the disc', type: 'text', placeholder: 'None', hint: 'What waits for them, shown before the menu is opened. From the server: its "badge".' },
            { key: 'look', label: 'Appearance in the menu', type: 'toggle', hint: 'Light or dark, solid or glass, one step in.' },
          ]}
          values={u}
          onChange={onUser}
        />
        <div>
          <span className={labelClass}>Entries</span>
          <Entries items={u.items || []} pages={project.pages} onItems={onItems} onAdd={onAdd} />
        </div>
      </Section>
      <Section icon="server" title="Backend" subtitle="Who is signed in">
        <Fields
          fields={[{ key: 'source', label: 'Read from', type: 'text', placeholder: '/api/me', hint: 'Answers { "name", "tag", "subtitle", "badge" }, which replace the ones above. Empty: they are shown as written.' }]}
          values={u}
          onChange={onUser}
        />
      </Section>
    </Fragment>
  );
};
