import { make, uid } from './blocks';

// The version of the projects this builder writes; migrate.js brings older
// ones up to it.
export const VERSION = 2;

// What a new page starts as, and the app the builder opens with the first
// time: an overview, its storage and network, and a settings page, so there
// is something to change.

const fill = (block, slot, kids) => {
  block.slots[slot] = kids;
  return block;
};

const card = (props, kids) => fill(make('card', props), 'body', kids);
const columns = (kids, props) => fill(make('columns', props), 'body', kids);
const section = (props, kids, buttons = []) => fill(fill(make('sectioncard', props), 'body', kids), 'actions', buttons);
const dialog = (props, kids) => fill(make('dialog', props), 'body', kids);
const step = (label, kids) => fill(make('step', { label }), 'body', kids);
// A "+" or a pencil: the glyph alone, its name as the tooltip.
const glyph = (icon, label, opens, variant = '') => make('button', { label, icon, iconOnly: true, variant, action: 'dialog', dialog: opens });
const header = (props, buttons = []) => fill(make('header', props), 'actions', buttons);

export const TEMPLATES = {
  blank: {
    label: 'Blank',
    icon: 'file',
    hint: 'A header and nothing else',
    page: { title: 'New page', icon: 'file' },
    blocks: (t) => [header({ title: t, subtitle: '', icon: 'file' })],
  },
  overview: {
    label: 'Overview',
    icon: 'main',
    hint: 'How it is in one sentence, then network, storage, apps and machines',
    page: { title: 'Overview', icon: 'main' },
    blocks: (t) => [
      header({ title: t, subtitle: 'Everything at a glance', icon: 'main' }, [
        make('bell', { items: 'Backup finished | 10 min ago | ok | 42 GB copied\nPhotos can be updated | 1 h ago | info\nTest of all drives passed | yesterday | ok' }),
        make('menu', { items: 'Check for updates | upgrade | | No updates.\nRestart | refresh | | Restarting. | Restart the server?\nTurn off | power | danger | Turning off. | Turn the server off?' }),
      ]),
      make('statecard', { title: 'Everything is running', note: 'Up for 12 days', rings: 'CPU | 12\nMemory | 41\nTemperature | 48 | 48 °C' }),
      columns([
        section({ title: 'Network', note: 'Connected', tone: 'ok' }, [
          make('path'),
          make('spark', { label: 'Received and sent', value: '48 MB/s' }),
        ]),
        make('volume', { title: 'Storage' }),
      ], { min: 'lg' }),
      columns([
        section({ title: 'Apps' }, [
          make('apps', { items: 'Photos | image | ok\nMusic | music | ok\nBackup | backup | ok\nMail | mail | ok\nCalendar | calendar | ok\nNotes | fileText | warn | Update\nChat | chat | off' }),
        ], [glyph('plus', 'Add an app', 'add-app', 'primary')]),
        section({ title: 'Machines', note: '2 of 3 running' }, [
          make('things', { items: 'web-01 | server | 4 cores · 8 GB | ok\ndesktop | monitor | 6 cores · 16 GB | ok\nbuild-01 | terminal | 8 cores · 16 GB | off' }),
        ]),
      ], { min: 'lg' }),
      dialog({ name: 'add-app', title: 'Add an app', save: 'Add', icon: 'plus', message: 'The app is being added.' }, [
        make('select', { label: 'App', name: 'app', options: 'gallery | Gallery\nwiki | Wiki\nrecipes | Recipes', value: 'gallery' }),
        make('switchtile', { icon: 'power', label: 'Start with the server', note: '', name: 'autostart', checked: true }),
      ]),
    ],
  },
  storage: {
    label: 'Storage',
    icon: 'storage',
    hint: 'Volumes with their drives, controllers with what hangs on them',
    page: { title: 'Storage', icon: 'storage' },
    blocks: (t) => [
      header({ title: t, subtitle: 'Volumes and drives', icon: 'storage' }, [
        glyph('plus', 'New volume', 'new-volume', 'primary'),
        make('menu', { items: 'Test all drives | activity | | The test has started.\nLook for new drives | refresh | | No new drives.' }),
      ]),
      make('statecard', {
        state: 'warning', title: 'One drive needs a look', finding: 'Disk 4 is warm: 52 °C', so: 'Give it more air, or see whether a fan has stopped.', rings: '',
      }),
      columns([
        fill(make('volume', {
          title: 'data', state: 'warn', chips: 'RAID 6; btrfs', used: '56', free: '7 TB free', of: 'of 16 TB', safe: '2 drives may fail.',
          drives: 'Disk 1 | hdd | ok | 8 TB\nDisk 2 | hdd | ok | 8 TB\nDisk 3 | hdd | ok | 8 TB\nDisk 4 | hdd | warn | 8 TB\nSSD 1 | ssd | ok | 1 TB | cache',
        }), 'actions', [glyph('edit', 'Change', 'edit-volume')]),
        make('volume', {
          title: 'media', chips: 'RAID 1; btrfs', used: '31', free: '2.8 TB free', of: 'of 4 TB', safe: '1 drive may fail.',
          drives: 'Disk 5 | hdd | ok | 4 TB\nDisk 6 | hdd | ok | 4 TB',
        }),
      ], { min: 'lg' }),
      section({ title: 'Drives by controller' }, [
        columns([
          make('wired', { note: '6 drives', items: 'Disk 1 | hdd | ok | 31 °C\nDisk 2 | hdd | ok | 32 °C\nDisk 3 | hdd | ok | 31 °C\nDisk 4 | hdd | warn | 52 °C\nDisk 5 | hdd | ok | 34 °C\nDisk 6 | hdd | ok | 33 °C' }),
          make('wired', { icon: 'ssd', label: 'NVMe', note: '2 drives', items: 'SSD 1 | ssd | ok | 41 °C\nSystem | ssd | ok | 38 °C' }),
        ], { min: 'lg' }),
      ]),
      fill(make('stepdialog', { name: 'new-volume', title: 'New volume', message: 'The volume is being created.' }), 'body', [
        step('Name', [
          make('input', { label: 'Name', name: 'volume', placeholder: 'data', required: true, hint: '' }),
          make('choicecards', {
            label: 'How many drives may fail', name: 'protection', value: 'one', min: '140',
            items: 'one | One | guarded | A drive’s worth of space protects the rest | Recommended\ntwo | Two | done | Safer with many drives\nnone | None | fast | All the space, no protection',
          }),
        ]),
        step('Drives', [
          make('checkbox', { label: 'Disk 7, 8 TB', name: 'disk7', checked: true }),
          make('checkbox', { label: 'Disk 8, 8 TB', name: 'disk8', checked: true }),
          make('checkbox', { label: 'Disk 9, 8 TB', name: 'disk9', checked: true }),
          make('notice', { tone: 'warning', text: 'What is on these drives now will be erased.' }),
        ]),
        step('Overview', [make('review', { items: 'Name | {volume} | 1\nMay fail | {protection} | 1\nDisk 7 | {disk7} | 2\nDisk 8 | {disk8} | 2\nDisk 9 | {disk9} | 2' })]),
      ]),
      dialog({ name: 'edit-volume', title: 'data', message: 'Saved.' }, [
        make('input', { label: 'Name', name: 'name', value: 'data', required: true, placeholder: '', hint: '' }),
        make('switchtile', { icon: 'shieldCheck', label: 'Check every month', note: 'Reads everything once and repairs what does not match', name: 'scrub', checked: true }),
      ]),
    ],
  },
  network: {
    label: 'Network',
    icon: 'network',
    hint: 'Whether it is connected, the ports, and who is on it',
    page: { title: 'Network', icon: 'network' },
    blocks: (t) => [
      header({ title: t, subtitle: 'Ports, addresses and devices', icon: 'network' }, [
        make('menu', { items: 'Test the connection | speedtest | | The test has started.\nLook for devices | refresh | | Looking for devices.' }),
      ]),
      make('statecard', { title: 'Connected to the internet', note: 'For 12 days without a break', icon: 'globe', rings: '' }),
      section({ title: 'The way out' }, [make('path', { items: 'Internet | globe | ok | connected\nRouter | router | ok | 192.0.2.1\nLAN 1 | ethernet | ok | full speed | 2.5 Gb/s\nServer | server | ok | | | self' })]),
      columns([
        section({ title: 'LAN 1', chips: '2.5 Gb/s; Automatic address', state: 'ok' }, [
          make('facts', { items: 'IPv4 | 192.0.2.10\nMAC | 02:00:5e:00:53:01' }),
          make('spark', { label: 'Received and sent', value: '48 MB/s' }),
        ], [glyph('edit', 'Change', 'edit-lan')]),
        section({ title: 'LAN 2', note: 'No cable', state: 'stop' }, [
          make('facts', { items: 'IPv4 | none\nMAC | 02:00:5e:00:53:02' }),
        ]),
      ], { min: 'lg' }),
      section({ title: 'Who is connected' }, [make('waymap', {
        items: '1 | Router | router\n2 | This server | server | | | self\n3 | Laptop | monitor | 192.0.2.21\n3 | Phone | smartphone | 192.0.2.22\n3 | Television | tv | 192.0.2.23\n3 | Camera | camera | not reachable | error',
        links: 'Router > This server\nThis server > Laptop\nThis server > Phone\nThis server > Television\nThis server > Camera | error',
      })]),
      dialog({ name: 'edit-lan', title: 'LAN 1', message: 'Saved.' }, [
        make('choicecards', {
          label: 'Address', name: 'address', value: 'auto', min: '180',
          items: 'auto | Automatic | bridge | The router gives one | Recommended\nfixed | Fixed | isolated | Always the one below',
        }),
        make('input', { label: 'IPv4', name: 'ipv4', placeholder: '192.0.2.10', hint: 'For a fixed address only.' }),
      ]),
    ],
  },
  settings: {
    label: 'Settings',
    icon: 'settings',
    hint: 'Fields, choices and switches, saved together',
    page: { title: 'Settings', icon: 'settings' },
    blocks: (t) => [
      header({ title: t, subtitle: 'How the app behaves', icon: 'settings' }),
      fill(make('form', { submit: 'Save', icon: 'check', message: 'Settings saved.' }), 'body', [
        columns([
          section({ title: 'General' }, [
            make('input', { label: 'Name', name: 'name', value: 'server', required: true, placeholder: '', hint: '' }),
            make('select', { label: 'Language', name: 'language', options: 'en | English\nde | Deutsch\nfr | Français\nes | Español\nru | Русский', value: 'en' }),
            make('input', { label: 'Email', name: 'email', type: 'email', placeholder: 'you@example.com', hint: 'Messages go to this address.' }),
          ]),
          section({ title: 'Messages' }, [
            make('switchtile', { icon: 'warning', label: 'Something needs a look', note: 'At once', name: 'mail_problems', checked: true }),
            make('switchtile', { icon: 'backup', label: 'A backup has finished', note: 'After each one', name: 'mail_backup', checked: false }),
            make('switchtile', { icon: 'calendar', label: 'Summary', note: 'Every Monday morning', name: 'mail_weekly', checked: true }),
          ]),
        ], { min: 'lg' }),
        section({ title: 'Updates' }, [make('choicecards', {
          label: '', name: 'updates', value: 'night', items: 'night | At night | | Installed between 2 and 5 | Recommended\nask | Ask first | | A message when there is one\nnever | By hand | | Only when you look for them',
        })]),
      ]),
    ],
  },
  list: {
    label: 'List',
    icon: 'list',
    hint: 'One table, its “+” opens a dialog',
    page: { title: 'Users', icon: 'user' },
    blocks: (t) => [
      header({ title: t, subtitle: 'Who may sign in', icon: 'user' }, [glyph('plus', 'New user', 'new-user', 'primary')]),
      card({ title: '', subtitle: '' }, [
        make('table', {
          columns: 'Name | name | bold\nEmail | email\nGroup | group\nStatus | status | badge',
          rows: 'Alex Morgan | alex@example.com | Admins | Active\nSam Lee | sam@example.com | Family | Active\nGuest | guest@example.com | Guests | Blocked',
          empty: 'No users yet.',
        }),
      ]),
      dialog({ name: 'new-user', title: 'New user', message: 'The user was added.' }, [
        make('input', { label: 'Name', name: 'name', required: true, placeholder: '', hint: '' }),
        make('input', { label: 'Email', name: 'email', type: 'email', placeholder: 'name@example.com', hint: '' }),
        make('select', { label: 'Group', name: 'group', options: 'family | Family\nguests | Guests\nadmins | Admins', value: 'family' }),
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
  const pages = [...['overview', 'storage', 'network'].map((t) => newPage(t)), ...['list', 'settings'].map((t) => ({ ...newPage(t), section: 'Admin' }))];
  return {
    v: VERSION,
    name: 'Sample Server',
    subtitle: 'Made with One UI',
    logo: 'S',
    accent: 'blue',
    colours: false,
    top: 'user',
    user: newUserMenu(pages[4].id),
    nav: 'auto',
    mark: 'tile',
    lang: 'en',
    api: '',
    pages,
  };
};
