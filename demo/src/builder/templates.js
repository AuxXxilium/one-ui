import { make, uid } from './blocks';

// The version of the projects this builder writes; migrate.js brings older
// ones up to it.
export const VERSION = 2;

// What a new page starts as, and the app the builder opens with the first
// time: a dashboard and a settings page, so there is something to change.

const fill = (block, slot, kids) => {
  block.slots[slot] = kids;
  return block;
};

const card = (props, kids) => fill(make('card', props), 'body', kids);
const columns = (kids, props) => fill(make('columns', props), 'body', kids);
const header = (props, buttons = []) => fill(make('header', props), 'actions', buttons);

export const TEMPLATES = {
  blank: {
    label: 'Blank',
    icon: 'file',
    hint: 'A header and nothing else',
    page: { title: 'New page', icon: 'file' },
    blocks: (t) => [header({ title: t, subtitle: '', icon: 'file' })],
  },
  dashboard: {
    label: 'Dashboard',
    icon: 'trend',
    hint: 'Figures, a table and a progress bar',
    page: { title: 'Dashboard', icon: 'main' },
    blocks: (t) => [
      header({ title: t, subtitle: 'How things stand today', icon: 'main' }, [
        make('button', { label: 'Refresh', icon: 'refresh', variant: '', action: 'reload' }),
        make('button', { label: 'New order', icon: 'plus', action: 'toast', message: 'A new order was started.' }),
      ]),
      columns([
        make('stat', { label: 'Orders today', value: '128', field: 'orders' }),
        make('stat', { label: 'Revenue (€)', value: '6,420', field: 'revenue' }),
        make('stat', { label: 'New customers', value: '23', field: 'customers' }),
        make('stat', { label: 'Open questions', value: '4', field: 'questions' }),
      ]),
      fill(card({ title: 'Latest orders', subtitle: 'The last few that came in' }, [make('table', { field: '' })]), 'actions', [
        make('segmented', { options: 'All\nPaid\nPending', value: 'All' }),
      ]),
      columns([
        card({ title: 'This month' }, [
          make('progress', { label: 'Monthly goal', value: '64' }),
          make('progress', { label: 'Storage used', value: '38' }),
        ]),
        card({ title: 'Messages' }, [
          make('notice', { tone: 'success', text: 'All payments went through last night.' }),
          make('notice', { tone: 'warning', text: 'Two orders are waiting for payment.' }),
        ]),
      ], { min: 'lg' }),
    ],
  },
  settings: {
    label: 'Settings',
    icon: 'settings',
    hint: 'A form with fields and switches',
    page: { title: 'Settings', icon: 'settings' },
    blocks: (t) => [
      header({ title: t, subtitle: 'How the shop runs', icon: 'settings' }),
      columns([
        card({ title: 'Shop', subtitle: 'Sent to the server when saved' }, [
          fill(make('form', { submit: 'Save', icon: 'check', message: 'Settings saved.' }), 'body', [
            make('input', { label: 'Shop name', name: 'shop_name', value: 'Sample Shop', required: true }),
            make('input', { label: 'Contact email', name: 'email', type: 'email', placeholder: 'shop@example.com', hint: 'Customers write to this address.' }),
            make('select', { label: 'Currency', name: 'currency', options: 'EUR | Euro (€)\nUSD | US dollar ($)\nGBP | Pound (£)', value: 'EUR' }),
            make('switch', { label: 'Email me about new orders', name: 'notify_orders', checked: true }),
            make('switch', { label: 'Weekly summary', hint: 'Every Monday morning', name: 'weekly', checked: false }),
          ]),
        ]),
        card({ title: 'Payment', subtitle: 'What customers can pay with' }, [
          fill(make('form', { submit: 'Save', icon: 'check', message: 'Payment methods saved.' }), 'body', [
            make('checkbox', { label: 'Card', name: 'card', checked: true }),
            make('checkbox', { label: 'PayPal', name: 'paypal', checked: true }),
            make('checkbox', { label: 'Invoice', name: 'invoice', checked: false }),
            make('radios', { label: 'Send invoices', name: 'invoices', options: 'now | At once\nmonth | At the end of the month', value: 'now' }),
          ]),
        ]),
      ], { min: 'lg' }),
    ],
  },
  list: {
    label: 'List',
    icon: 'list',
    hint: 'One big table with its buttons',
    page: { title: 'Customers', icon: 'user' },
    blocks: (t) => [
      header({ title: t, subtitle: 'Everyone who ordered', icon: 'user' }, [
        make('button', { label: 'Export', icon: 'download', variant: '', action: 'toast', message: 'The list was exported.' }),
        make('button', { label: 'Add', icon: 'plus', action: 'toast', message: 'Added.' }),
      ]),
      card({ title: '', subtitle: '' }, [
        make('table', {
          columns: 'Name | name | bold\nEmail | email\nOrders | orders | number\nStatus | status | badge',
          rows: 'Mira Holt | mira@example.com | 12 | Active\nJonas Weber | jonas@example.com | 3 | Active\nAiko Tanaka | aiko@example.com | 7 | Away\nLeo Duarte | leo@example.com | 1 | Blocked',
          empty: 'No customers yet.',
        }),
      ]),
    ],
  },
};

export const newPage = (template, title) => {
  const t = TEMPLATES[template] || TEMPLATES.blank;
  const name = title || t.page.title;
  return { id: uid(), title: name, icon: t.page.icon, section: '', blocks: t.blocks(name) };
};

// One entry of the user menu. action: page, link, api (call the server, then
// maybe go to an address, as Sign out does) or toast. danger: in red, last.
export const menuEntry = (props) => ({
  id: uid(), label: 'Entry', icon: 'chevronRight', action: 'page', page: '', href: '', url: '', method: 'POST', then: '', message: '', confirm: '', danger: false, count: '', countField: '', ...props,
});

// The user menu top right, as Firevisor and Space Nova have it: who is signed
// in, Appearance, the app's entries and Sign out.
export const newUserMenu = (settingsPage = '') => ({
  name: 'Alex Morgan',
  tag: 'Admin',
  subtitle: 'alex@example.com',
  source: '',
  badge: '',
  look: true,
  items: [
    menuEntry({ label: 'My profile', icon: 'user', page: settingsPage }),
    menuEntry({ label: 'Change password', icon: 'key', page: settingsPage }),
    menuEntry({ label: 'Sign out', icon: 'logout', action: 'api', url: '/api/logout', then: '/', danger: true }),
  ],
});

// A project from before a setting existed, with what it did then: the
// appearance button top right, where each visitor could pick a colour.
export const withDefaults = (p) => ({
  top: 'look',
  colours: true,
  mark: 'bar',
  lang: 'en',
  ...p,
  user: p.user || newUserMenu((p.pages.find((x) => /setting/i.test(x.title)) || {}).id || ''),
});

export const starterProject = () => {
  const pages = [newPage('dashboard', 'Dashboard'), newPage('list', 'Customers'), { ...newPage('settings', 'Settings'), section: 'Admin' }];
  return {
    v: VERSION,
    name: 'Sample Shop',
    subtitle: 'Made with One UI',
    logo: 'S',
    accent: 'blue',
    colours: false,
    top: 'user',
    user: newUserMenu(pages[2].id),
    nav: 'auto',
    mark: 'bar',
    lang: 'en',
    api: '',
    pages,
  };
};
