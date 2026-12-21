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
  columns3: {
    label: 'Settings in three columns',
    icon: 'layoutSidebar',
    hint: 'Sections, their views, the settings: as on a phone',
    page: { title: 'Settings', icon: 'settings' },
    blocks: () => {
      const shell = make('colshell', { side: true, sideTitle: 'Settings', listTitle: 'General' });
      const pane = (name, kids) => fill(make('colpane', { name }), 'body', kids);
      const group = (props) => make('colgroup', props);
      shell.slots.side = [
        group({ items: 'General | settings | gray | | general\nNetwork | network | blue | 2 | network\nStorage | storage | violet | 61% | storage', selected: '1' }),
        group({ caption: 'People', items: 'Users | user | green | 3 | users\nNotifications | notifications | amber | 1 | notify', selected: '' }),
      ];
      shell.slots.list = [
        pane('general', [group({ title: 'General', items: 'About | about | gray | | about\nDate and time | clock | blue | Berlin | time\nLanguage | globe | green | English | language', selected: '1' })]),
        pane('network', [group({ title: 'Network', items: 'Adapters | ethernet | blue | 2 up | adapters\nFirewall | lock | red | On | firewall', selected: '1' })]),
        pane('storage', [group({ title: 'Storage', items: 'Disks | disks | violet | 4 | disks\nBackup | backup | green | Last night | backup', selected: '1' })]),
        pane('users', [group({ title: 'Users', items: 'Alex Morgan | user | green | Admin | about\nSam Lee | user | green | | about\nGuest | user | gray | Off | about', selected: '1' })]),
        pane('notify', [group({ title: 'Notifications', items: 'Email | notifications | amber | 1 to check | about', selected: '1' })]),
      ];
      shell.slots.main = [
        pane('about', [
          card({ title: 'About', subtitle: 'This system' }, [
            columns([
              make('tile', { label: 'Name', value: 'office-01' }),
              make('tile', { label: 'Version', value: '1.1.4' }),
              make('tile', { label: 'Up for', value: '12 days' }),
            ], { min: 'sm' }),
          ]),
        ]),
        pane('time', [
          card({ title: 'Date and time' }, [
            fill(make('form', { submit: 'Save', icon: 'check', message: 'Saved.' }), 'body', [
              make('select', { label: 'Time zone', name: 'zone', options: 'Europe/Berlin\nEurope/London\nAmerica/New_York', value: 'Europe/Berlin' }),
              make('switch', { label: 'Set the clock from the internet', name: 'ntp', checked: true }),
            ]),
          ]),
        ]),
        pane('language', [card({ title: 'Language' }, [make('radios', { label: 'The app speaks', name: 'lang', options: 'en | English\nde | Deutsch\nfr | Français', value: 'en' })])]),
        pane('adapters', [
          make('statuscard', { title: 'eth0', subtitle: '1 Gbit/s · 192.168.1.20', state: 'run' }),
          make('statuscard', { title: 'eth1', subtitle: 'No cable', state: 'pause' }),
        ]),
        pane('firewall', [card({ title: 'Firewall' }, [make('switch', { label: 'Firewall on', name: 'firewall', checked: true })])]),
        pane('disks', [card({ title: 'Disks' }, [make('progress', { label: 'Used', value: '61' })])]),
        pane('backup', [fill(make('statuscard', { title: 'Backup', subtitle: 'Every night at 2:00', state: 'busy' }), 'body', [make('text', { text: 'Copying 1,204 files.' })])]),
      ];
      return [shell];
    },
  },
  machines: {
    label: 'Machine list',
    icon: 'server',
    hint: 'Machines with state and rings, one picked in detail',
    page: { title: 'Machines', icon: 'server' },
    blocks: () => {
      const shell = make('colshell', { side: false, listTitle: 'Machines' });
      const pane = (name, kids) => fill(make('colpane', { name }), 'body', kids);
      const detail = (props, kids) => fill(make('detail', props), 'body', kids);
      const facts = (a, b, c) => columns([
        make('tile', { label: 'CPU', value: a }), make('tile', { label: 'Memory', value: b }), make('tile', { label: 'Disk', value: c }),
      ], { min: 'sm' });
      shell.slots.list = [
        make('machines', { selected: '0' }),
        make('colgroup', { caption: 'More', items: 'Templates | layers | gray | 3 | overview\nNetworks | network | blue | 2 | overview', selected: '' }),
      ];
      shell.slots.main = [
        pane('overview', [
          columns([
            make('stat', { label: 'Running', value: '2' }),
            make('stat', { label: 'Paused', value: '1' }),
            make('stat', { label: 'Stopped', value: '1' }),
          ], { min: 'sm' }),
          card({ title: 'Load', subtitle: 'All machines together' }, [
            columns([make('ring', { label: 'CPU', value: '55' }), make('ring', { label: 'Memory', value: '52', sub: '31 of 60 GB' })], { min: 'sm' }),
          ]),
        ]),
        pane('web-01', [detail({}, [facts('23%', '3.3 of 8 GB', '41 GB')])]),
        pane('db-01', [detail({ title: 'db-01', subtitle: 'Ubuntu 24.04 · 8 vCPU · 32 GB' }, [facts('87%', '20 of 32 GB', '410 GB')])]),
        pane('win11', [detail({
          title: 'win11', subtitle: 'Windows 11 · 4 vCPU · 16 GB', state: 'pause',
          actions: 'Resume | start | primary | Resuming.\nStop | stop | | Stopping.\nDelete | trash | danger | Deleted.',
        }, [make('notice', { tone: 'warning', text: 'Paused since 09:12.' })])]),
        pane('backup', [detail({
          title: 'backup', subtitle: 'Debian 13 · 2 vCPU · 4 GB', state: '',
          actions: 'Start | start | primary | Starting.\nDelete | trash | danger | Deleted.',
        }, [make('text', { text: 'Stopped.', tone: 'muted' })])]),
      ];
      return [shell];
    },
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
    mark: 'raised',
    lang: 'en',
    api: '',
    pages,
  };
};
