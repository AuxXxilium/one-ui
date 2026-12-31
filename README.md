# One UI

**A UI to rule them all.**

One UI gives every app the same cards, buttons, colours and dark mode, so moving between them feels like using one product.

> **Not related to Samsung.** This One UI is a separate project from Samsung's One UI Android skin; the two only share a name. It is not affiliated with, endorsed by or based on Samsung, and it does not copy or follow Samsung's design.

### ▶ [Open the live demo](https://auxxxilium.github.io/one-ui/demo/)

The demo shows every element filled with made-up sample content. Use the sun/moon button in the top right to try light and dark, the five colours and the glass look. There is also a [plain HTML version](https://auxxxilium.github.io/one-ui/demo/plain.html).

### ▶ [Build your own app](https://auxxxilium.github.io/one-ui/demo/?page=builder)

The [page builder](#page-builder): drag elements onto your pages, then copy the code or download one HTML file - a whole working frontend that only needs the address of your backend.

![The overview page of the demo](docs/renders/overview-light.png)

---

## Credits: required

One UI is **developed by [AuxXxilium](https://github.com/AuxXxilium)** and **designed by [Fulcrum](https://github.com/FulcrumCode)**.

> **If you use One UI, all of it or any part, you must name both AuxXxilium and Fulcrum** somewhere your users can see it, such as an About page, a footer or the sidebar. Removing or hiding the credit is not allowed. See [NOTICE](NOTICE).

You don't have to write the credit yourself:

- The ready-made layout (`AppShell`) already shows it at the bottom of the sidebar.
- `<Credits />` draws the credit block, e.g. on your About page (see [Credits](#credits)).
- In plain HTML, copy the `oui-credits` line from [Plain HTML](#plain-html-no-build-step).

---

## Contents

- [What it looks like](#what-it-looks-like)
- [Two ways to use it](#two-ways-to-use-it)
- [Light, dark, colour and glass](#light-dark-colour-and-glass)
- [Wallpapers and the desktop](#wallpapers-and-the-desktop)
- [Languages](#languages)
- [App icons](#app-icons)
- [The elements](#the-elements) (and [the columns layout](#columns))
- [Plain HTML (no build step)](#plain-html-no-build-step)
- [Page builder](#page-builder)
- [What is in this folder](#what-is-in-this-folder)
- [Changing the demo and the pictures](#changing-the-demo-and-the-pictures)

---

## What it looks like

| Light | Dark |
|---|---|
| ![Light](docs/renders/overview-light.png) | ![Dark](docs/renders/overview-dark.png) |
| **Glass, light** | **Glass, dark, amber** |
| ![Glass light](docs/renders/overview-glass-light.png) | ![Glass dark](docs/renders/overview-glass-dark.png) |

It also works on a phone. The whole page scrolls as one, so nothing hides behind the browser's toolbar, and the pages are in a compact menu that opens from a round button in the bottom right corner. That button shows how many notifications are waiting, in red when something needs attention. Wide tables scroll sideways inside their card, nothing makes the page wider than the screen, and typing into a field does not zoom in.

<img src="docs/renders/phone.png" alt="The demo on a phone" width="260"> <img src="docs/renders/phone-menu.png" alt="The page menu on a phone" width="260">

---

## Two ways to use it

| You are building… | Use | You get |
|---|---|---|
| An app with **Preact and Tailwind** | the **preset** in `src/` | Ready-made components: `<Card>`, `<Button>`, `<Modal>` … |
| A **plain web page** with no build step | the **plain version** in `plain/` | One CSS file and one small script. You write normal HTML with `oui-` classes. |

Both look the same and remember the same settings, so a plain page opened next to an app changes colour with it.

### Preact + Tailwind

**1. Add One UI to your stylesheet**, after Tailwind:

```css
@import 'tailwindcss' source(none);
@source '.';
@import '../node_modules/one-ui/src/one-ui.css';
```

One UI tells Tailwind where its own components are, so you don't need to add anything else.

**2. Build your app with the layout and a few pieces:**

```jsx
import { h } from 'preact';
import { useState } from 'preact/hooks';
import { AppShell, PageHeader, Card, Button, useTheme } from 'one-ui';

const NAV = [
  { id: 'home',     label: 'Overview', icon: 'main' },
  { id: 'tasks',    label: 'Tasks',    icon: 'list',     section: 'Work' },
  { id: 'settings', label: 'Settings', icon: 'settings', section: 'Account' },
];

export default function App() {
  const theme = useTheme();                 // light/dark, colour and glass, remembered
  const [page, setPage] = useState('home');

  return (
    <AppShell title="My App" subtitle="Hello there" logo="logo.png"
              theme={theme} nav={NAV} active={page} onSelect={setPage}>
      <PageHeader icon="main" title="Overview" subtitle="Everything at a glance">
        <Button icon="refresh" variant="outline">Refresh</Button>
      </PageHeader>
      <Card title="Welcome" icon="info">Your content goes here.</Card>
    </AppShell>
  );
}
```

That is a complete app: title bar, sidebar, appearance menu, credit line and a page.

> One UI needs `preact` (10.19 or newer) and `tailwindcss` (4.1 or newer). Each file imports `h`, so it works with both ways of building Preact JSX (`pragma: 'h'` and the automatic runtime).

### Plain HTML

```html
<link rel="stylesheet" href="one-ui-plain.css">
<script src="one-ui-plain.js"></script>
```

Then write ordinary HTML with the classes listed under [Plain HTML](#plain-html-no-build-step).

---

## Light, dark, colour and glass

The sun/moon button opens the **appearance menu**. It has three settings (four with the menu's look), and each one is remembered in the browser. In an app with sign-in, the same settings are in the user menu instead (see [User menu](#user-menu)).

<img src="docs/renders/appearance-menu.png" alt="The appearance menu" width="720">

| Setting | Choices | What it does |
|---|---|---|
| **Mode** | Light · Dark | The whole interface turns dark or light. On a first visit it follows the computer's own setting. |
| **Surface** | Solid · Glass | **Glass** makes every box slightly see-through, with a soft blur behind it, over a stronger coloured background. |
| **Color** | Red · Blue · Amber · Graphite · Pastel Green | The highlight colour: buttons, the current page, links, progress bars. |

| **Menu** | One UI · Corner · Simple | How the page list and the lists beside it mark where you are. **One UI**: a bar and a tint in the group's colour, the name in it too. **Corner**: a thin line round the upper left corner in that colour. **Simple**: a grey step with a filled tile. Only in an app that asks for it, see below. |

Status colours **never** change with the highlight: green always means good and red always means a problem.

**Another colour?** Add an entry to `ACCENT_PRESETS` in `src/theme.js`, with its shades from 50 to 950 like the five that are there. It shows up in the menu by itself.

**In code:** `useTheme()` does all of this for you. Pass it options if your app already stores the settings under other names, or uses a different starting colour:

```js
// Let people choose the menu's look too (One UI unless they pick another):
const theme = useTheme({ menuKey: 'menuStyle' });

// Keep the names an app already stores its settings under, and start on amber:
const theme = useTheme({ accentKey: 'myapp_accent', darkKey: 'myapp_dark', defaultAccent: 'amber' });

// Start new visitors on glass:
const theme = useTheme({ defaultGlass: true });
```

**Only one glass box:** `<Card glass>` makes just that card see-through, even when the rest of the app is solid.

**Menus:** a box that floats over the page - a drop-down, a right-click menu, a popover - takes `panel panel-menu` instead of `panel`. Under glass it is clearer than the boxes around it, so it does not turn into a flat white sheet over a light card. Mark its hover rows and dividers with a tint (`bg-black/5 dark:bg-white/10`) rather than a grey, which would lay a solid bar across the glass. The appearance menu is built this way, and so is every `MenuButton` (see [ContextMenu](#contextmenu)): its button carries `aria-expanded`, so the card it sits in is lifted above the ones after it while the menu is open.

| **Card menu, glass, light** | **Card menu, glass, dark, amber** |
|---|---|
| ![Card menu in light glass](docs/renders/menus-glass-light.png) | ![Card menu in dark glass](docs/renders/menus-glass-dark.png) |

**A box that marks itself with an inset shadow** - a line down one side, say - draws it on an `::after` covering the box (`relative after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_…]`). Under glass the tint and blur are a layer over everything the box itself draws, and a shadow on the box would come out washed.

---

## Wallpapers and the desktop

Two more settings join the appearance menu when an app asks for them: a **wallpaper** behind everything, and the **layout**, Classic or Desktop.

| Desktop, light | Desktop, glass, dark, northern lights |
|---|---|
| ![The desktop](docs/renders/desktop-light.png) | ![The desktop in dark glass](docs/renders/desktop-glass-dark.png) |
| **Wallpaper under the classic layout** | **Choosing a wallpaper** |
| ![A wallpaper under the classic layout](docs/renders/wallpaper-classic.png) | ![The wallpapers in the appearance menu](docs/renders/wallpaper-picker.png) |

```jsx
import { AppShell, useTheme, useWallpaper, useLayout } from 'one-ui';

const PAGES = { home: Home, tasks: Tasks, settings: Settings };

export default function App() {
  const theme = useTheme();
  const wallpaper = useWallpaper();   // the wallpaper, remembered
  const layout = useLayout();         // Classic or Desktop, remembered
  const [page, setPage] = useState('home');
  const Page = PAGES[page];

  return (
    <AppShell title="My App" theme={theme} wallpaper={wallpaper} layout={layout}
              renderPage={(id) => { const P = PAGES[id]; return <P />; }}
              nav={NAV} active={page} onSelect={setPage}>
      <Page />
    </AppShell>
  );
}
```

That is all an app adds. `children` is still the classic layout's page; `renderPage(id)` draws any page by its id, for the desktop's windows.

### Wallpapers

Ten to choose from, shown as small pictures in the appearance menu: the **soft wash** (One UI's usual background, the default), **Accent** (follows the colour picker), five pictures drawn in the browser - **Northern lights**, **Mountains**, **Waves**, **Dunes**, **Embers** - and the gradients **Dusk**, **Mist** and **Graphite**. **Your own…** takes a picture from the computer: it is scaled down to at most 2560 × 1600 and kept in the browser.

The pictures are drawn as SVG when first shown, so they are sharp on any screen and add a few KB, not megabytes of image files.

Over a picture, the title bar, the sidebar and each page header get a frosted background of their own, so their words stay readable on a bright or busy wallpaper. Cards are unchanged; with Surface on Glass, the picture shows through them.

`useWallpaper({ key, pictureKey })` takes other storage names, e.g. one per signed-in user. `wallpapers()` lists the presets and `wallpaperOf(id)` gives one, for drawing a wallpaper somewhere yourself.

### Desktop

With the layout on **Desktop**, every page opens in a **window** of its own on the wallpaper, several side by side. It needs a window at least 1024 pixels wide; on a narrower one the classic layout shows and the choice is greyed out.

- **Windows** move by their title bar and resize from every edge and corner. Dragged against the left or right edge they fill that half, against the top the whole screen, into a corner a quarter; double-click the title bar to maximise. Each has minimise, maximise and close, and the page inside lays itself out for the window's width, not the screen's.
- **The taskbar** across the top: the app's button opens a **launcher** with every page, searchable and grouped like the sidebar. The open windows follow as tabs (click the one in front to minimise it, middle-click to close), then the user menu, a **clock** that opens a calendar, and Show desktop.
- **Icons** on the desktop open their page. Drag them around, drag a page out of the launcher onto the desktop, rename one with F2, remove one with Delete.
- **Right-click** anything: the desktop (icon size, arrange, wallpaper, show desktop, close all), an icon, a taskbar tab or a title bar (open, minimise, halves, add to desktop, pin to taskbar, close).
- **Keys:** Alt+Shift+W closes the window in front, Alt+Shift+M minimises it, Alt+Shift+D shows the desktop.
- Open windows, their places, the icons and the pinned apps are **remembered** in the browser.

| The launcher | Icons on the Mountains wallpaper |
|---|---|
| ![The launcher](docs/renders/desktop-launcher.png) | ![Desktop icons](docs/renders/desktop-mountains.png) |

Inside a window the title bar already shows the page's icon and name, so `PageHeader` leaves them out there and keeps the subtitle, a warning and the buttons. A page can ask with `useContext(InWindow)`.

**More options** go in AppShell's `desktop`:

| Option | Meaning |
|---|---|
| `storageKey` | Where the desktop is remembered, `'oneui_desktop'` by default. Use one per user in an app with sign-in. |
| `defaultIcons` | The pages on a new desktop. All of them by default. |
| `onHelp` | `(id) => …`: adds a **?** to every window and Help to its menus. |
| `onClockSettings` | Adds a "Date and time settings" button under the calendar. |
| `logo` | A smaller logo for the taskbar than the title bar's. |
| `openRef` | A ref the desktop puts its `open(id)` in, so the app can open a window itself. |
| `text` | The words, for an app in another language. |
| `store` | `{ read, write, subscribe }` in place of `storageKey`, for an app that keeps the desktop on its server. |
| `glyph` | `(app, size) => …`, for icons of another kind than One UI's. A page's `color` (a hex value) colours its tile. |
| `appItems`, `desktopItems` | More entries for a page's menu and for the desktop's own. |
| `notices` | What the app has to say, over everything at the top. |
| `brand`, `clock={false}`, `showDesktopButton={false}` | The launcher's button drawn by the app; the bar without its clock or its Show desktop button. |

`<Clock>` is the bar's clock with its calendar on its own: `locale`, `time`, `firstDay`, a `note` under the date, days that can be picked and marked (`calendar={{ day, onDay, marks, onMonth }}`), and children under the month. `<TopBar start end>` is the bar itself, for an app whose classic layout should have the same one.

`<Desktop apps={NAV} renderApp={…} />` also works on its own, without AppShell. Then put the [credit](#credits-required) in its `footer`.

---

## Languages

The elements speak English, German, French, Spanish, Russian and Turkish, and an app can do the same with
`one-ui/i18n`: the English text is the key, the other languages are files loaded when one is used, the
appearance menu offers the choice. Without `startLang()` everything is English. How to translate an app, step by step, with the
tools that find, wrap and check its texts: [docs/I18N.md](docs/I18N.md).

## App icons

Every Arc app's icon starts from the same **flat icon**: a slate rounded square with a white symbol and one red detail. One script turns it into one of three finished styles. The symbol itself is never redrawn: it is lifted out of the flat icon exactly, so every style keeps the artwork pixel for pixel.

Each picture shows the same four icons on white, on a dark background and on a colourful wallpaper.

| Style | Looks like |
|---|---|
| **Flat** (the source) | ![Flat](docs/renders/app-icon-flat.png) |
| **Frosted** | ![Frosted](docs/renders/app-icon-frosted.png) |
| **Frosted 3D** | ![Frosted 3D](docs/renders/app-icon-frosted-3d.png) |
| **Glyph 3D** | ![Glyph 3D](docs/renders/app-icon-glyph-3d.png) |

| Style | What it is | Use it when |
|---|---|---|
| `frosted` | The square as frosted glass: see-through, milky, with a fine grain, a glow along the edges and a bright rim. The wallpaper shows through. | The icon sits on a desktop or a dark menu. |
| `frosted-3d` | The same glass, with the symbol standing off it and the square showing its thickness, with a soft shadow under it. | As above, with more depth. |
| `glyph-3d` | No square: the symbol alone and larger, with a white face in a slate outline over a dark side and a small shadow. | The icon also appears on **white**: menus, window title bars, Package Center. Glass turns pale on white and the white symbol fades with it, so this is the style the Arc apps use. |

**Making one:**

```bash
python icons/app-icon.py --style glyph-3d my-app-flat.png -o my-app.png
python icons/app-icon.py --style frosted  my-app-flat.png -o my-app.png
```

- The script needs Python 3 with **Pillow** and **NumPy** (`pip install pillow numpy`).
- `--style` is `frosted`, `frosted-3d` or `glyph-3d` (the default).
- `--fill` sets how much of the icon the symbol fills in `glyph-3d`, as a share. The default is `0.72`.
- The source must be a **flat** icon in the template: 1280 × 1280 px, a 1024 px square with rounded corners, the slate gradient, a white symbol and red details. **Keep the flat file.** A finished icon can't be used as the source again.

---

## The elements

Each element below has a picture, what it is for, and the shortest code that uses it. Icons are given **by name**, e.g. `icon="refresh"`. The [Icons](#icons) section lists them all.

### AppShell

**The whole frame of an app:** the title bar at the top, the page list on the left and your page on the right, on the soft coloured background. Start here.

```jsx
<AppShell title="My App" subtitle="Plan your projects" logo="logo.png"
          theme={useTheme()} nav={NAV} active={page} onSelect={setPage}>
  …your page…
</AppShell>
```

| Option | Meaning |
|---|---|
| `title`, `subtitle`, `logo` | The app's name in the title bar. `logo` is a picture address, or anything you want to show. |
| `theme` | What `useTheme()` gives you. Adds the appearance menu. |
| `nav`, `active`, `onSelect` | The pages in the sidebar, which one is open, and what to do when one is clicked. |
| `actions` | Extra buttons in the title bar, next to the appearance menu. |
| `account` | Who is signed in. Adds the **user menu** to the top right, in place of the sun/moon button; see [User menu](#user-menu) below. |
| `credits` | The One UI credit at the bottom of the sidebar, or at the bottom of the page on a phone. On by default. Only turn it off if you show `<Credits />` somewhere else. |
| `overlays` | The [toasts](#toast), the [lightbox and the music player](#lightbox-and-music-player), which every page reaches with `toast()` and `openMedia()`. On by default; `false` if your app places them itself. |
| `text` | The frame's own words, for an app in another language: `{ pages, openMenu, closeMenu, sidebarNames, sidebarIcons }`. |
| `mediaText` | The words of the lightbox and the player, for an app in another language. |
| `wallpaper` | What `useWallpaper()` gives you: the wallpaper, and the choice of it in the appearance menu. See [Wallpapers](#wallpapers). |
| `layout`, `renderPage` | What `useLayout()` gives you, and `(id) => page`: the choice of Classic or Desktop, and the windows. See [Desktop](#desktop). |
| `desktop` | More options for the desktop. |

On a computer or tablet the pages are in the sidebar and the page scrolls on its own beside it. On a phone (under 768 pixels wide) the whole page scrolls as one, and the pages are in a compact menu above a round button in the bottom right corner. The button sits below dialogs, so it never covers their buttons. The title bar and the bottom of the page leave room for the notch and the home bar.

#### User menu

For an app people sign in to. The top right shows the user's initials on a coloured circle, with their name and a small arrow beside it (only the circle on a phone). Clicking it opens:

- a card with the circle, the name, a `tag` (such as Admin), a `subtitle` (such as the e-mail address) and, as `extra`, anything else you want there, such as a level or how much storage is used,
- **Appearance**, showing the colour in use. It turns the menu into the light/dark, solid/glass and colour settings, with a ‹ back to the menu,
- your own entries, each `{ label, icon, onClick }`, with an optional `count` (a number waiting there, such as open reports) as a red pill at its end,
- entries with `tone: 'danger'`, such as Sign out, last and in red.

```jsx
const account = {
  name: 'Alex Morgan',
  tag: 'Admin',
  subtitle: 'alex@example.com',
  extra: <ProgressBar value={0.34} />,
  items: [
    { label: 'My profile', icon: 'user', onClick: () => setPage('profile') },
    { label: 'Change password', icon: 'lock', onClick: openPasswordDialog },
    { label: 'Sign out', icon: 'logout', tone: 'danger', onClick: signOut },
  ],
};

<AppShell title="My App" theme={useTheme()} nav={NAV} active={page} onSelect={setPage} account={account}>
```

Only `name` is needed. `badge` is a number on the circle, such as open reports, so it shows before the menu is opened; give the entry it belongs to the same `count`. `initials` overrides the letters in the circle (normally the first letters of the first and last name) and `label` the button's name for screen readers ("Account").

| The menu | Appearance, from the menu | Dark, amber |
|---|---|---|
| ![The user menu](docs/renders/account-menu.png) | ![Appearance in the user menu](docs/renders/account-appearance.png) | ![The user menu, dark](docs/renders/account-menu-dark.png) |

### Sidebar

**The page list.** `AppShell` already includes it; use it on its own only if you build your own frame.

Each page in the list is `{ id, label, icon }`. Add `section: 'Hardware'` to put it under a heading; headings fold away when clicked, and that is remembered. Add `href: 'https://…'` to make it a link that opens in a new tab (it gets a small ↗).

Add `badge` to show **notification bubbles** after a page's name, in the sidebar and in the phone's page menu:

```jsx
{ id: 'inbox', label: 'Inbox', icon: 'notifications', badge: 3 }                              // one bubble in the accent colour
{ id: 'alerts', label: 'Alerts', icon: 'warning', badge: { n: 2, tone: 'danger', title: '2 alerts' } }
{ id: 'jobs', label: 'Jobs', icon: 'list', badge: [{ n: 4 }, { n: 1, tone: 'success' }] }      // several side by side
```

The tones are the accent colour (no tone), `danger` (red, for something that needs attention), `success` (green) and `quiet` (grey, for something that is just busy). A count of 0 shows nothing. When the sidebar is narrowed to icons, a page with bubbles gets a dot on its icon instead: red, or the accent colour if all its bubbles are quiet. A folded section shows the dot next to its heading. On a phone, the round menu button adds up the bubbles: only the red ones while there are any (then it is red and pulses), otherwise all but the quiet ones.

The current page is a white pill with its icon on a tile filled in the accent, the glyph in the accent's contrast colour; no bar and no edge, since an edge means [something is wrong](#state). Its label keeps the colour every row has. With `mark="raised"` the pill is a translucent step deeper than the ground instead, as the columns layout's selected row; with `mark="corner"` (on `AppShell`: `navMark="corner"`) it is marked by a line round its upper left corner in the accent colour instead. The ☰ button shrinks the sidebar to icons only. The sidebar ends after its last entry; only one longer than the window reaches its foot and scrolls.

### PageHeader

**The top of every page:** a coloured icon tile, the page title, a line under it, and the page's own buttons on the right.

![Page headers and buttons](docs/renders/components-amber.png)

```jsx
<PageHeader icon="list" title="Tasks" subtitle="12 open, 3 due today"
            warning="Two tasks are overdue.">
  <Button icon="plus">New task</Button>
</PageHeader>
```

`warning` is optional and shows in amber with a ⚠ icon. Buttons placed inside stay grouped on the right and wrap on small screens.

| Option | Meaning |
|---|---|
| `onHelp` | Adds a **?** button after the page's buttons, for the page's help. Explanations someone reads once belong there rather than on the page every time. `helpLabel` is its tooltip ("Help"). |
| `tabs` | The way to the page's other views, a `<PageTabs>` or `<Segmented>`, drawn right under the header: the page's name first, then its siblings. |

```jsx
<PageHeader icon="list" title="Tables & lists" subtitle="Rows of things"
            onHelp={() => setHelp(true)}
            tabs={<PageTabs value={view} onChange={setView} items={VIEWS} />}>
  <AutoRefresh on={live} onChange={setLive} onRefresh={load} />
</PageHeader>
```

<img src="docs/renders/page-help.png" alt="A page's help, opened from the ? in its header" width="720">

### Card

**The white box everything sits in.** It can have a title bar with an icon, a short description and buttons on the right.

```jsx
<Card title="Tasks" subtitle="3 of 5 done" icon="check"
      actions={<Button size="xs" variant="secondary" icon="plus">Add</Button>}>
  …content…
</Card>
```

| Option | Meaning |
|---|---|
| `title`, `subtitle`, `icon` | The title bar. Leave them out for a plain box. |
| `actions` | Buttons on the right of the title bar. |
| `pills` | The card's state (`<Chips>`, a `<StatusBadge>`), on the right before `actions`. A subtitle that is a `<Chips>` row is taken as the pills. |
| `flush` | No padding round the content, for a toolbar or a table that runs edge to edge. |
| `fill` | As tall as the box around it, for cards side by side of the same height. |
| `iconTone` | Colours the icon to show a state, e.g. `"text-red-500"` for failed. `iconSpin` makes it turn. |
| `glass` | Makes only this card see-through. |
| `state` | Something is [wrong](#state): `"warn"` or `"error"`. |
| `overflow="visible"` | Lets a drop-down menu stick out of the card instead of being cut off. Under glass the card is lifted above the cards after it while the menu is open, so they do not cover it - when the menu is a `<details>`, or its button carries `aria-expanded="true"`. |

#### State

**What is wrong with a thing, at a glance:** an even, gentle tint over its card, amber or red, and a dot of that colour beside the title. Set `state` on a `Card`, an `InfoTile` or a `SectionCard`, or `data-oui-state` on any box with rounded corners (the tint alone; put a `StateDot` beside its name).

| `state` | Colour | For |
|---|---|---|
| `warn` (or `pause`) | amber | paused, or needs a look |
| `error` | red | failed, or found something |
| any other, or none | nothing | |

```jsx
<Card title="web-01" subtitle="2 vCPU · 4 GB" icon="monitor" state={vm.failed ? 'error' : ''}>…</Card>
<InfoTile label="Free memory" value="1.2 GB" state={free < 0.1 ? 'warn' : ''} />
```

The words on the card always say what it is; the colour never stands alone. A `StateCard` has the tint and its coloured glyph, no dot. Rows of a list or a menu have the dot alone.

**A card that holds a group of like things** (drives, arrays, volumes, network ports) speaks for all of them: `state={cornerOf(states)}` is the worst of them. The things in it take `cornerIn(state)`, their own, so one sees which it is. One thing is tinted for one fault: a card holding a tinted thing keeps its own ground and has the dot alone.

**Runs, off, busy** have no tint. The thing says so itself: its picture, a word, its switch, its Start and Stop. Only where nothing else does, and only for something that runs or protects and can be off, a `StateDot` stands beside the name: `run` green, `stop` grey, `busy` blue and breathing, with an accessible name (`says` for your own words). `SectionCard` takes it as `dot`; `SwitchTile` and `ThingRow` as `state`, with `warn` and `error` too.

```jsx
<SectionCard title="immich" dot={running ? 'run' : 'stop'}>…</SectionCard>
<h3>web-01 <StateDot state="busy" says="Starting" /></h3>
```

### TabbedCard

**A card with two or more views**, switched by clicking the title bar. The view you are not looking at still shows its short description, so "2 away" is visible without switching.

```jsx
<TabbedCard value={view} onChange={setView} tabs={[
  { id: 'details', title: 'Project details', subtitle: 'Project Apollo', icon: 'info' },
  { id: 'team',    title: 'Team',            subtitle: '2 away',         icon: 'user' },
]}>
  {view === 'details' ? <Details /> : <Team />}
</TabbedCard>
```

### InfoTile and TILE

**One fact in a small grey box:** a small label above a value. Use them for order numbers, names and dates.

```jsx
<InfoTile label="Order" value="ORD-20418" />
<InfoTile label="Customer" value="Mira Holt" mono={false} />
```

Values are shown in a typewriter font, which suits codes and numbers. Use `mono={false}` for normal words. `tone` colours the value, `extra` puts a quieter note after it, `truncate` keeps both on one line. `FactTile` is the same with a glyph in front (`icon`), a status dot on it (`badge`), a small `caption` above the `value`, and a button when it has an `onClick`. Its `pills` (items like Chips') stand in one small pill at the right end of the caption's line, or without a `caption` right behind the value: `<FactTile icon="hardDrive" value="Samsung SSD 990 PRO 2TB" pills={[{ label: 'NVMe' }, { label: '1.8 TB' }]} />`. `TILE` is the same grey box as a class, for your own content: `<div className={`${TILE} p-3`}>…</div>`.

### Button

**Seven looks and four sizes**, with or without an icon.

```jsx
<Button>Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="danger" icon="trash">Delete</Button>
<Button variant="ghost" icon="gear" iconOnly>Settings</Button>
```

| `variant` | Use it for |
|---|---|
| `primary` *(default)* | The main action on a page or dialog. One per area. |
| `secondary` | Everything else: Cancel, Close, Back. |
| `outline` | An action in the highlight colour that is less loud than primary, e.g. Refresh. |
| `ghost` | Quiet actions in a row, e.g. the small buttons on a table line. |
| `success` · `warning` · `danger` | Actions with a clear outcome: Start, Force, Delete. |

| Option | Meaning |
|---|---|
| `size` | `xs`, `sm` *(default)*, `md`, `lg`. `sm` is right almost everywhere. |
| `icon` | An icon in front of the text. Add `spin` to make it turn while something is working. |
| `iconOnly` | Shows only the icon. The text becomes the tooltip and what screen readers say. |
| `keepLabel` | Keeps the words where buttons show their icon alone by rule (below). |
| `gap={false}` | No gap of its own, when the children bring theirs. |
| `disabled` | Greys the button out. |

**No empty icon boxes.** A name nothing draws leaves an empty box, without any error. `node node_modules/one-ui/bin/check-icons.mjs src` goes through an app's files and lists every icon that is not there; put it in front of the app's build.

**Icon alone by rule, not one by one.** Inside `<IconOnly.Provider value={(glyph, name) => …}>` a button whose icon says it all shows only the icon; its name becomes the tooltip. `isPlainAction(glyph, name, tr)` is a ready rule: Refresh with the arrows, Delete with the bin, any Add with the plus, and never a check mark or an arrow on a longer name. `tr` turns the English names into the app's language.

```jsx
<IconOnly.Provider value={(glyph, name) => isPlainAction(glyph, name, tr)}><App /></IconOnly.Provider>
```

Buttons in a dialog always keep their words.

### StatusBadge

**A small coloured word that says how something is.**

```jsx
<StatusBadge status="success" label="Done" />
<StatusBadge status="error" label="Overdue" title="Was due on 12 October" />
```

`status` is `success` (green), `warning` (yellow), `error` (red), `info` (highlight colour) or left out (grey). `title` adds hover text for details that don't fit in one word.

### Segmented

**Choose one view out of a few.** The chosen one is lifted out as a white pill, a number can follow each choice, and an `icon` can stand before it.

```jsx
<Segmented value={filter} onChange={setFilter} items={[
  { id: 'all',   label: 'All',   count: 67 },
  { id: 'open',  label: 'Open',  count: 6 },
  { id: 'done',  label: 'Done',  disabled: true },
]} />
```

### PageTabs

**The views of one page, across the top.** Use these when one sidebar entry has several screens, e.g. Summary, Activity, Files. The open one is white with a coloured line under it.

```jsx
<PageTabs value={tab} onChange={setTab} items={[
  { id: 'summary',  label: 'Summary',  icon: 'main' },
  { id: 'activity', label: 'Activity', icon: 'activity' },
  { id: 'files',    label: 'Files',    icon: 'file', count: 12 },
]} />
```

With `bar` they are the bar `GroupedList` has for a short list: entries of 44 px side by side on a ground as wide as the boxes under it, the open one marked as the menu's look says (One UI, Corner, Simple), in the colour of `tone`, the page's group. Left and right move between them; what does not fit goes on in a second line. `ground="inset"` is for a dialog or a card, and an item may have `glyph`, `title` and `disabled`. Needs `columns.css`. A page that takes only this part imports it as `one-ui/components/PageTabs`.

### SideTabs

**A box whose view is switched by small tabs on its side**, like the index tabs on the side of a binder. Each tab shows its icon; hovering one slides it out and a small label names it. The open one stays out in the box's colour, and the box's title bar names it.

![Side tabs, glass, dark](docs/renders/side-tabs-dark.png)

```jsx
const [view, setView] = useState('status');

<SideTabs side="left" value={view} onChange={setView} tabs={[
  { id: 'status',  label: 'Status',  icon: 'activity',  subtitle: 'Running for 12 days' },
  { id: 'storage', label: 'Storage', icon: 'hardDrive', subtitle: '3 volumes' },
  { id: 'alerts',  label: 'Alerts',  icon: 'warning',   count: 2, tone: 'danger' },
]}>
  {view === 'status' ? <Status /> : view === 'storage' ? <Storage /> : <Alerts />}
</SideTabs>
```

| Option | Meaning |
|---|---|
| `side` | `'right'` *(default)* or `'left'`. |
| `size` | `'sm'` *(default)*: small tabs with only the icon. `'lg'`: larger tabs with the icon and the name turned on their side, written down the tab: top to bottom on the right, bottom to top on the left. |
| `tabs` | `{ id, label, icon, subtitle, count, tone, disabled }`. `count` is a bubble on the tab, red with `tone: 'danger'`. |
| `title`, `subtitle`, `icon`, `actions` | The box's title bar. Left out, it shows the open tab's label, subtitle and icon. `header={false}` for none. |
| `glass`, `bodyClass`, `className` | As on Card. |

The tabs have their own narrow column beside the box. The first one starts where the box's content starts, just under its title bar, and the box is always at least as tall as its tabs, so nothing reaches past it or over the boxes around it. The open tab curves into the box's edge, so it reads as part of the box. Up and Down switch tabs from the keyboard. On a phone, or in a narrow desktop window, there is no room beside the box, so the tabs become a row above it.

**As subtabs:** put SideTabs under PageTabs. The page tab picks the section, the side tabs pick the view inside it. The demo's **Buttons & badges** page shows all three uses.

> **Segmented, PageTabs, SideTabs or TabbedCard?** PageTabs switch the **whole page**. SideTabs switch **one box**, with room for more views, or serve as a page tab's **subtabs**. TabbedCard switches **one card** between two or three views named in its title bar. Segmented filters or sorts **what is inside** a card.

### ToggleSwitch

**An on/off switch** for settings that take effect immediately, with no Save button.

![Forms and switches](docs/renders/forms-dark-green.png)

```jsx
<ToggleSwitch checked={enabled} onChange={setEnabled} label="Email updates" />
<ToggleSwitch checked={compact} onChange={setCompact}>Compact rows</ToggleSwitch>
<ToggleSwitch size="sm" checked={live} onChange={setLive}>Live</ToggleSwitch>
```

`label` is read out by screen readers when there is no visible text beside it. Text placed inside is drawn beside the switch and can be clicked too. `size="sm"` is the small one, for a toolbar. `<Toggle checked onChange={(e) => …} />` is the switch alone, a real checkbox underneath, for a label you lay out yourself.

**Switch or checkbox?** A switch turns something on or off. Picking items from a list - who can edit, which files to delete - stays a checkbox.

### Slider and StepSlider

**Two sliders that look like the switch:** a grey track, the accent up to the knob, the switch's white knob. Under each is a real (invisible) range input, so dragging, clicking anywhere on the track, the arrow keys, Home and End and screen readers all work as on a native slider.

```jsx
<Slider value={volume} onInput={setVolume} format={(v) => `${v} %`} aria-label="Volume" />
<Slider value={clock} min={0.8} max={5.2} step={0.1} onInput={setClock} format={(v) => `${v.toFixed(1)} GHz`} ends />

<StepSlider
  value={level}
  onChange={setLevel}
  items={[{ id: 'info', label: 'Info' }, { id: 'normal', label: 'Normal' }, { id: 'error', label: 'Error' }]}
  aria-label="Notify me from"
/>
```

`Slider` is for **any value in a range**. The value stands beside it (`showValue={false}` leaves only the bubble over the knob while it moves); `ends` writes the lowest and highest value under the track's ends. `onInput` fires while dragging, `onChange` when let go.

`StepSlider` is for **one of a few fixed points, in order**: a level, a time. It is drawn as a long switch with a dot for each point. Up to five points, every name stands under the track; with more, or when the names would run into each other at the width there is, only the picked one stands beside it (`names="all"` or `names="value"` decides it yourself). Its track sits on the line of a field beside it (`--oui-field-h`, 28 px, for an app whose fields are of another height).

**StepSlider or Segmented?** Points that are steps on one scale (low to high, short to long) are a StepSlider. Choices that are simply different (List, Grid) stay a Segmented or a drop-down.

### Names of apps

`one-ui/appNames` knows about a hundred self-hosted apps: `glyphOf(name, image)` is the icon for one (`package` when unknown), `properName('home-assistant')` its proper name (empty when unknown), `hueFor(name)` its colour, the same on every page, and `imageName('vaultwarden/server')` what an image is called.

### AutoRefresh

**Auto-refresh for a page whose figures move**, as arc-control has it: a switch named Auto-refresh and a Refresh button, for the page header. Off, the page asks for nothing and keeps its last reading until Refresh is pressed. `useAutoRefresh` remembers the choice per page in the browser; it is on by default.

```jsx
const [live, setLive] = useAutoRefresh('monitor');
useVisiblePoll(load, 5000, live);

<PageHeader icon="activity" title="Monitor">
  <AutoRefresh on={live} onChange={setLive} onRefresh={load} busy={loading} every={5} />
</PageHeader>
```

`every` (seconds) goes into the tooltip; `busy` turns the arrows and holds the button. `label`, `refreshLabel` and `everyLabel` change the words.

### Form fields

Text fields, drop-downs and checkboxes use three ready-made class strings, so every form looks the same. Fields are exactly as tall as a button, so they line up on one row.

```jsx
import { inputClass, labelClass, hintClass } from 'one-ui';

<label className={labelClass}>Display name</label>
<input className={inputClass} value={name} onInput={…} />
<p className={hintClass}>This is how others see you.</p>
```

You can also write `class="field"` instead of `inputClass`; it looks the same.

**Checkboxes and radio buttons** are drawn by One UI, as arc-control draws them: a grey box like a field, filled with the highlight colour when ticked. The tick turns dark on the light colours (Amber, Pastel Green), like the text on a primary button. Nothing to add: every `<input type="checkbox">` and `type="radio"` gets it. Sliders take the highlight colour too.

### CopyField

**A value with a copy button,** e.g. a share link or a key; a click on the value copies it too. The button shows a tick for a moment afterwards (words of your own: `copyLabel`, `copiedLabel`, `failedLabel`), and it also works on plain `http://` addresses where many copy buttons fail.

```jsx
<CopyField label="Share link:" value="https://example.com/share/4f9a2c" />
```

`copyText('…')` is the same copying on its own, for your own buttons.

### TimePicker

**A time of day, picked on two wheels.** The field opens a small panel (on a phone, a sheet from the bottom) with hour and minute wheels that spin like the reels of a slot machine: they run round endlessly (after 23 comes 00), snap to a value and can be swiped, scrolled with the mouse wheel, tapped or moved with the arrow keys. A time can also be typed (`730`, `7:30`, `07.30` or `7`, then Enter), and **Now** takes the current time.

```jsx
const [start, setStart] = useState('08:30');

<TimePicker value={start} onChange={setStart} label="Starts at" />
<TimePicker value={end} onChange={setEnd} step={15} start="17:00" label="Ends at" />
```

| Option | Meaning |
|---|---|
| `value`, `onChange` | The time as `'HH:MM'` (24 hours), or `''` for none. |
| `step` | Minutes per step of the minute wheel: 1, 5 (the default), 10, 15, 20 or 30. |
| `start` | The time the wheels show while none is set. `'07:00'` by default. |
| `clearable` | A **Clear** button while a time is set. On by default. |
| `label` | The field's name for screen readers. |
| `text` | The words in the panel, for an app in another language: `{ hour, minute, now, clear, done, type }`. |

| Computer | Phone |
|---|---|
| ![The time picker](docs/renders/time-picker.png) | <img src="docs/renders/time-picker-phone.png" alt="The time picker on a phone" width="260"> |

### Modal

**A dialog over the page.** Escape, the ✕ or a click outside closes it. With one dialog over another, Escape closes the top one. On a phone it takes the whole screen.

![A confirmation dialog](docs/renders/dialog-confirm.png)

```jsx
// To show something:
<Modal isOpen={open} onClose={close} title="Project Apollo">…</Modal>

// A form: Save alone at the bottom, the ✕ is the Cancel:
<Modal isOpen={open} onClose={close} title="Edit the user" saves
       onConfirm={save} confirmLabel="Save">…</Modal>

// To ask before doing something (gives Cancel + your button):
<Modal isOpen={open} onClose={close} title="Delete this file?" size="sm"
       message="It will be removed for good."
       onConfirm={remove} confirmLabel="Delete" confirmVariant="danger" confirmIcon="trash" />

// To say it worked (small, closes itself after 2 seconds):
<Modal isOpen={open} onClose={close} type="success" title="Done" message="Saved." />
```

| Option | Meaning |
|---|---|
| `size` | `sm`, `md` *(default)*, `lg`, `xl`, or `full` for a log or a console. |
| `footer` | Your own buttons for the bottom bar. By default there is none: the ✕ closes, and no second button says the same. |
| `onConfirm`, `confirmLabel`, `confirmVariant`, `confirmIcon` | Turns the bottom bar into Cancel + a confirm button. Both carry an icon beside their word: Cancel an x, the confirm button `confirmIcon` (a check unless you give the action's own, e.g. `trash` for Delete). When `onConfirm` returns a promise the button waits for it, and a second click does nothing. |
| `saves` | The dialog is a form: the confirm button stands alone at the bottom, and the ✕ is the Cancel. Without it the dialog is a question. |
| `confirmDisabled` | The confirm button off, for a form still incomplete. |
| `headerExtra`, `hideClose` | Controls beside the title; no ✕, for a header with a Cancel of its own. |
| `still` | No fading in, where it takes the place of another dialog. |
| `scrollBody={false}` | For content that manages its own height. |
| `cancelLabel`, `closeLabel`, `successLabel` | The words, for an app in another language. |

A long dialog scrolls inside. When it holds a list that scrolls by itself (`overflow-y-auto`), such as files to pick from, the dialog grows to fit and only the list scrolls, so there is never one scrollbar beside another.

<img src="docs/renders/dialog-list.png" alt="A dialog with a list that scrolls on its own" width="720">

### StepDialog

**A "create" or "set up" with several decisions, in two to four steps.** The header shows where one stands; a step that is done can be pressed to go back, and on a phone only the current one and "2 of 4" are left. Enter goes on, so somebody who knows what they want is through in seconds. It never presses a button that erases something. One simple setting stays a plain Modal.

```jsx
const steps = [
  { id: 'name', label: 'Name', problem: name ? '' : 'It needs a name.' },
  { id: 'check', label: 'Review' },
];

<StepDialog isOpen={open} onClose={close} title="Create volume" steps={steps} step={step} onStep={setStep}
  onFinish={create} finishLabel="Erase and create" finishVariant="danger" info={bar}>
  {step === 0 ? fields : review}
</StepDialog>
```

`problem` is what is still missing: Next stays pressable and says it. `info` stays beside the buttons on every step (a CapacityBar). `ReviewList` lists what was decided, each line with a button back to its step. `words` carries the app's language, `StepLine` is the line alone.

Where one dialog leads to another, as in a setup assistant: `onBack` makes the first step's left button Back instead of Cancel, `still` leaves out the fading in, `footer` puts your own buttons there on a page that is no step (work under way, how it went), and `finished` ticks every step. `brief` shows the steps' numbers alone, for names too long for the line.

### ChoiceCard

**A choice of consequence as cards:** a picture, a name, one short sentence, and the same facts on every card so they can be compared. They are real radio buttons (or checkboxes with `multiple`). What cannot be chosen stays in the list, dimmed, with the reason. A plain list of values stays a select. `title` is in everyday words, `term` the technical name beside it.

```jsx
const facts = [{ label: 'Snapshots', value: 'No' }];
const pros = ['Runs everywhere'];
const picture = <Drawing name="blocks" />;

<ChoiceGroup label="File system" note="Cannot be changed later" value={fs} onChange={setFs} min={210}>
  <ChoiceCard value="ext4" title="ext4" text="Simple and proven" badge="Recommended" picture={picture} facts={facts} pros={pros} />
  <ChoiceCard value="zfs" title="ZFS" picture={picture} disabled reason="Not on this system" />
</ChoiceGroup>
```

`min` is a card's least width; without it the cards lie flat under one another (`row`).

### Levels

**How fast something is, as a mark:** ++ + o − −−. The pills have one width, so they line up from card to card; the word is the tooltip and what a screen reader says. `LevelLegend` explains them once a page. They are ratings against something you name, not measurements.

```jsx
<Levels items={[{ label: 'Read', level: 2 }, { label: 'Write', level: -1 }]} />
<LevelLegend lead="Compared with one single drive" />
```

### CapacityBar

**Where the space of several drives goes:** usable, protection, left over.

```jsx
<CapacityBar label="Space" parts={[
  { label: 'Usable', value: 16, text: '16 TB', tone: 'use' },
  { label: 'For protection', value: 8, text: '8 TB', tone: 'safe' },
]} />
```

### Drawing and DriveRow

**Small line drawings that say what a choice does,** in the accent and in light and dark. `DRAWINGS` lists the names: file systems and networks, machines and folders, and for apps power, WiFi, sync directions, the way home from outside, passwords, web pages, cameras, television, schedules and the empty page of each kind of app. `DriveRow` draws drives with four blocks each, a row of blocks for each stripe, in the colours of the CapacityBar: `parity` blocks of protection in each row, `copies` for a mirror, and `how` for joined end to end (`chain`) or each on its own (`apart`). `DriveLegend` says once what the two colours are. `Empty` takes a drawing as `picture`, with a `title` and the first `action`.

```jsx
<Drawing name="bridge" />
<DriveRow drives={4} parity={2} />
<DriveRow drives={3} how="chain" />
```

### Toast

**A short confirmation at the bottom middle of the screen, for three seconds.** "Saved.", "Link copied." A click dismisses it early, and at most three show at once.

| **Glass, light** | **Solid, dark, amber** |
|---|---|
| ![A toast in light glass](docs/renders/toast-glass-light.png) | ![A toast, solid dark](docs/renders/toast-dark.png) |

```jsx
import { toast } from 'one-ui';

toast('Saved.');                     // with a green tick
toast('4 files synced.', 'info');    // a neutral note, in the highlight colour
```

`AppShell` already shows them; an app with its own frame puts `<Toaster />` in once. `<Toaster position="top" top>` shows them at the top middle and above a modal `<dialog>` too; `setToastTimes({ ms, max })` says how long one stays and how many show. `<ToastProgress icon title detail pct />` as a child is something under way, with its bar. **Errors are not toasts:** one that vanishes is easily missed, so an error stays on the page beside what failed, as a `<Notice tone="error">`. `useNotice()` does both for a form: a confirmation becomes a toast, an error `{ ok: false, text }` is kept for the page to show.

```jsx
const [error, setNotice] = useNotice();
setNotice('Saved.');                                         // a toast
setNotice({ ok: false, text: 'A display name is needed.' }); // kept in error
{error && <Notice tone="error">{error.text}</Notice>}
```

### RestartScreen

**What the page shows while the server restarts or shuts down.** Show it after the confirmation: it covers the page, says what is happening and checks every few seconds whether the server answers. A restart waits until the server has gone down *and* come back, then reloads the page; reloading earlier would only show the old version on its way out. If nothing happens for two minutes, or it is not back after ten, it says so and offers Reload. A shutdown only waits for the server to stop answering.

<img src="docs/renders/restart.png" alt="The restart screen" width="720">

```jsx
const [restarting, setRestarting] = useState(null);

<Modal isOpen={ask} onClose={…} title="Restart the server?" size="sm"
       onConfirm={() => { api.restart(); setRestarting('restart'); }} confirmLabel="Restart" confirmIcon="refresh" />
{restarting && <RestartScreen kind={restarting} name="The server" />}
```

| Option | Meaning |
|---|---|
| `kind` | `'restart'` *(default)* or `'shutdown'`. |
| `name` | What is restarting, for the words: "The server is restarting…". |
| `check` | `async () => true` while the server answers. By default it asks for the page's own address. |
| `onBack` | What happens once it is back; reloads the page by default. |
| `text` | Other words, for an app in another language. |

### Notice

**A message in a coloured box.** Optional close button.

![Notices in dark glass](docs/renders/dialogs-dark.png)

```jsx
<Notice tone="warning">Three tasks are due tomorrow.</Notice>
<Notice tone="error" title="Not saved" onClose={hide}>The file could not be saved.</Notice>
```

`tone` is `info` (highlight colour), `success`, `warning` or `error`. Each tone has its own icon, or you can choose one with `icon`.

### Loading, Empty and ProgressBar

![A table, loading and empty states](docs/renders/tables-graphite.png)

```jsx
<Loading message="Loading files…" />               // a spinner; size 6, 8, 10 or 16
<Empty icon="file">No files in this folder yet.</Empty>
<ProgressBar value={0.42} />                        // 0.42 means 42 %
<ProgressBar value={0.91} tone="bg-red-500" />      // a status colour instead of the highlight
```

Use these instead of writing your own, so waiting and "nothing here" look the same on every page.

### ContextMenu

**A right-click menu.** It opens at the pointer, moves itself back inside the window near an edge, and opens upward when there is no room below. Up and Down move between the items, Escape closes it, and so does a click elsewhere, scrolling or resizing. It is clearer glass than the cards, like every menu.

| **Glass, light, red** | **Solid, dark, graphite** |
|---|---|
| ![Right-click menu in light glass](docs/renders/context-menu-glass-light.png) | ![Right-click menu, solid dark](docs/renders/context-menu-dark.png) |

```jsx
const [menu, setMenu] = useState(null);

<Card onContextMenu={(e) => {
  e.preventDefault();
  e.stopPropagation();              // so the page's own menu does not replace it
  setMenu({ x: e.clientX, y: e.clientY, title: 'Project Granite', items: [
    { label: 'Rename', icon: 'edit', onClick: rename },
    { label: 'Share link', icon: 'link', onClick: share },
    'separator',
    { label: 'Delete', icon: 'trash', danger: true, onClick: remove },
  ] });
}}>…</Card>

<ContextMenu menu={menu} onClose={() => setMenu(null)} />
```

An item is `{ label, onClick, icon, danger, disabled, title }`, or `'separator'` for a line between groups. Picking one closes the menu before its action runs, so a dialog it opens is not drawn under the menu. Leave an item out with `canEdit && { … }`: empty entries are skipped. Opened from the keyboard the first item is marked, and Escape gives the focus back.

**For a list of rows** one menu does for all, on a right-click and on a long press:

```jsx
const { onContextMenu, onLongPress, contextMenu } = useContextMenu();

<tr onContextMenu={onContextMenu(() => itemsOf(row))} {...onLongPress(() => itemsOf(row))}>…</tr>
{contextMenu}
```

- **A second menu:** `{ label: 'Move to', icon: 'swap', items: [ … ] }` opens beside the entry on hover, a click or →, and ← goes back. It flips to the left near the right edge.
- **A ticked entry:** `checked: true` or `false` shows a tick in the icon column while it is on.
- **The "…" button:** `<MenuButton items={items} />` opens the same list from a button. Right-click is invisible, so give rows both: build the items once and hand them to each. Its menu is fixed to the window, so a card or a table that scrolls sideways does not cut it off, and it opens upward near the bottom. With `text="3 of 5"` it is a drop-down with words; items with `checked` and `stay: true` make a list to tick that stays open.

```jsx
const items = [
  { label: 'Open', icon: 'external', onClick: open },
  { label: 'Starred', checked: starred, onClick: toggleStar },
  { label: 'Move to', icon: 'swap', items: FOLDERS.map((f) => ({ label: f, onClick: () => move(f) })) },
  'separator',
  { label: 'Delete', icon: 'trash', danger: true, onClick: remove },
];

<tr onContextMenu={(e) => { e.preventDefault(); setMenu({ x: e.clientX, y: e.clientY, items }); }}>
  …
  <td><MenuButton items={items} label="Actions for Logo.svg" /></td>
</tr>
```

| **A second menu, glass, dark** | **A row's "…" menu** |
|---|---|
| ![A submenu in dark glass](docs/renders/submenu-glass-dark.png) | ![A table row's menu](docs/renders/row-menu-light.png) |

**Turn the browser's menu off** where an app has its own: `useNoBrowserMenu()` once, in the app. Right-click then opens the app's menu where it has one, and does nothing anywhere else. Text fields keep the browser's menu, for paste and spelling. The demo does this: its **Menus** page has a menu on each card and one for the page, and right-clicking anywhere else does nothing.

### FileView

**A file browser.** From Ignis's Files page: `PlaceList` is the places at the left with their folders, `FileView` one folder as a list or as tiles, `PathBar` its address and search. A click opens, the checkbox, Ctrl, Shift and Space mark, a right-click or a long press opens the menu, and what is marked has its actions in a bar. The app says what the entries are and what can be done with them:

```jsx
<FileView columns="users" rows={rows} selected={selected} onSelect={setSelected}
  onOpen={(row) => (row.dir ? go(row.path) : false)}
  menuOf={(marked) => [{ label: 'Delete', icon: 'trash', key: 'Delete', main: true, danger: true, onClick: () => remove(marked) }]}
  address={<PathBar path={path} parent={parent} crumbs={crumbs} onNavigate={go} filter={text} onFilter={setText} />} />
```

`kind` names the glyph and its colour (`FILE_KINDS`: folder, disk, iso, machine, image, pdf ...; `kinds` adds an app's own). `users` says who uses a file and shows in a column, or under the name where there is no room. `words` takes the words in another language.

### Lightbox and music player

**Pictures and videos open over the page, music plays in a small player.** From Firevisor's Storage and Drive. The lightbox shows the name and "3 of 12", the one before and after at the sides, and Download and Close; Escape closes it and the arrow keys step. The player docks at the bottom left, keeps playing while people go on to other pages, and moves on to the next piece by itself.

| Lightbox | Music player, glass, dark |
|---|---|
| ![The lightbox](docs/renders/lightbox.png) | ![The music player](docs/renders/music-player.png) |

```jsx
import { openMedia, mediaKindOf } from 'one-ui';

const items = files.map((f) => ({ name: f.name, url: f.url, kind: mediaKindOf(f.name) }));
<button onClick={() => openMedia(items, i)}>{files[i].name}</button>
```

An item is `{ name, url, kind, download }`, where `kind` is `image`, `video` or `audio` and `download` is another address for the Download button. The list may hold every kind, as a folder does: a picture opens with the folder's other pictures and videos beside it, a piece of music starts the player with the rest of the music queued after it; anything else is skipped. `mediaKindOf(name)` tells the kind from a file name.

`AppShell` already includes both, the player beside the sidebar so the credit stays visible. An app with its own frame puts `<MediaViewer />` and `<MiniPlayer />` in once. `text` on either (or `mediaText` on `AppShell`) changes the words.

### Chips

**A row of figures as badges**, in place of a sentence: "7 online" green, "1 away" yellow, "↓ 6.6 MB/s" in the highlight colour.

```jsx
<Chips items={[
  { label: '7 online', status: 'success' },
  away > 0 && { label: `${away} away`, status: 'warning' },   // left out when false
  { label: 'Admin', tone: 'bg-violet-100 text-violet-800' },
]} />

// The figures of ONE thing, as one pill:
<Chips joined items={[{ label: '11 GB free', status: 'success' }, { label: '50 GB in all' }]} />
<Chips joined items={[{ label: '6.6 MB/s', icon: 'arrowUp', flip: true, status: 'info' }, { label: '790 KB/s', icon: 'arrowUp', status: 'info' }]} />
```

`joined` puts the figures of one thing in one pill, divided by thin lines; separate things stay separate pills. An item takes `status` (like StatusBadge), `icon` (`flip` turns it over), `mono` for a code, `tone` for a colour of its own that is not a status, and `title`. `small` is the size for a box's title line. `tile` gives a joined pill a fill that shows on the grey of a `TILE`.

### Fold

**A group of a list, folded away until it is wanted**: what most visits do not come for. Its caption is the button and says how many it holds; `badges` (items like Chips') stay in sight while it is closed, so nothing that needs someone is hidden by folding.

```jsx
<Fold title="Runtimes" count={5} store="my-app-runtimes" badges={[updates > 0 && { label: `${updates} updates`, status: 'warning' }]}>
  {rows}
</Fold>
```

`store` remembers open or closed in the browser, `defaultOpen` is what a first visit gets, and `forceOpen` shows it open without changing that: a search with a hit inside.

### Ring

**A share of a whole, as a dial**, the same one StatsWidget draws. Green, then amber from 70 % and red from 90 %.

```jsx
<Ring label="Storage" pct={39} />
<Ring label="Not measured" pct={null} />                               // a dash, never 0
<Ring label="Cores given" pct={148} tone="text-blue-500" sub="of 16" size={64} />
```

`tone` replaces the warning colours where a high figure is normal. Above 100 the ring is full and the figure says how far. `value` replaces the text inside, `format` writes the figure in the app's language.

![Chips and rings](docs/renders/components-amber.png)

### BoardView

**A mainboard, drawn, with what is in it.** Lines lead from the processor, the slots and the connectors to each device's name, with its readings as pills under it. In a box narrower than 440 px the drawing stands alone.

```jsx
const cpu = { type: shortCpu(model), pills: [{ text: '2.3 GHz' }, { text: '84 °C', tone: 'warn' }] };
const lan = { key: 'eth0', type: shortNic({ vendor, device }, driver), name: 'eth0', pills: [{ text: '10 Gb/s' }] };
const ram = { type: 'DDR5 5600 MT/s', pills: [{ text: '32 GB' }] };
const press = { drives: openDisks };

<BoardView cpu={cpu} graphics={[...]} cards={[...]} ports={[lan]} nvme={[...]} memory={ram} drives={[...]}
  more={(n) => `and ${n} more`} onMore={press} />
```

A device is `{ key, type, name, title, onClick, pills }`: `type` is shown, `name` (which one it is) is in the tooltip. Long lists end in one line with the number of the others, and the NVMe drives move to the right when the left is full. `shortCpu`, `shortGpu` and `shortNic` turn the system's long names into short ones. `BoardDrawing` is the picture alone; `drawing` puts your own in its place, with `lineClass` for the colour of the lines and `at` for where they end.

`board` is the mainboard's name, over the middle of the drawing; `shortBoard(vendor, model)` makes it from what the firmware says.

With `large` the drawing and the names are bigger where the box has the room (620 px). With `list` a narrow box, a phone, shows the devices with their readings as a list under the drawing instead of leaving them out; `BoardList` is that list alone.

### StateCard

| Pictures & states | Figures & files |
|---|---|
| ![The demo's page of pictures and states](docs/renders/pictures-dark.png) | ![The demo's page of figures and files](docs/renders/figures-light.png) |

**The head of a page:** how it is in one plain sentence, the worst finding with what it means, the button that puts it right, and up to four rings. `state` is `ok`, `warning`, `error`, `busy`, `unknown` (something could not be read: never green) or `quiet` (nobody looks).

```jsx
<StateCard state="ok" title="Your NAS is running"
  finding={{ tone: 'warning', text: '1 device has no driver', so: 'It cannot be used until one is there.' }}
  actions={<Button onClick={openDrivers}>Show</Button>}
  rings={[{ key: 'mem', label: 'Memory', pct: 22, value: '22%' }, { key: 'disk', label: 'Storage', pct: 61, value: '61%', onClick: openStorage }]} />
```

### Timeline

**What happened lately, or what comes next,** newest first: `{ id, tone, text, detail, when, onClick }`, `tone` being `ok`, `warning`, `error`, `info` or `off`. `empty` is what stands there while there is nothing.

### SectionCard

A card of such a page: a keyword as title, at its right one or two words for how it is
(`note` with `tone` ok, warning, error) or `actions`, no band and no glyph beside the title.

```jsx
<SectionCard title="Network" note="Connected" tone="ok"><PathLine large points={way} /></SectionCard>
```

### Facts

**What stands behind "All details":** exact values as label and value, one column or two where there is room. A value that is empty is left out with its label. `least` (px) is for many short ones, such as the clock of every thread: as many columns as fit.

```jsx
<Facts title="Link" items={[['Speed', '2.5 Gb/s'], ['Duplex', 'half', { tone: 'warn' }], ['MAC', mac, { mono: true }]]} />
```

### Spark

The last readings as small filled lines without axes, the figures beside it. Each series has its `values` (null where nothing was read) and a `tone`; `max` fixes the top of the scale.

### FanPicture

**A fan that turns,** faster with a higher `rpm`; at 0 it stands still, without a reading it is dashed.

### CoreBars

**The threads of a CPU as upright bars,** filled by their load; one that is off is an empty dashed frame. They always fill the width. `kind` groups them ("P-cores", "E-cores"): the groups stand beside each other in one row, each with the same share, as long as no bar gets narrower than 12 px; else under each other, each over the whole width. Many bars take more rows. `tone` colours bars that are not a load (core temperatures), `onClick` makes each a button. With `value` each bar has its figure under it (`short`: the same for a narrow bar), with `sub` a second one, and is at least 18 px wide. `name` stands small over it (the thread's number).

### ThermoPicture

**A temperature as a thermometer:** filled between `from` and `to` (15 and 100 °C), coloured by `state` (`ok`, `warning`, `error`); without a reading it is dashed. The figure stands beside it.

### Figures

**The readings of a card as a row:** a big value with its word under it, sharing the whole width. `items`: `{ label, value, sub, title, tone }`; one without a value is left out. `sub` is what more there is to say, in a small pill beside the word (`"CPU 1"`, `"limited"`); without room beside the word it is in the tooltip alone, so all figures of a row stay equally high. A limit (`"of 105 W"`) goes into `title`. With `tiles` each reading stands on its own ground with a small coloured picture (`icon`, `hue`): for the readings under a page's state sentence. `large` is how many of them, from the first, are large; the others stand in the size of text beside them.

### AppTile

**An app as on a home screen:** its own picture (`image`) or a glyph in its colour (`icon`, `hue`), the name and a mark for its state. No `state` means not known, and no mark. `AppGrid` lays them out.

### FillList, FillBox, FillPick

Cards side by side that use their height. The row is as high as the card that
needs the most; the others put more of their own content into it instead of a
hole. Each is a box in a column: the card is `flex flex-col` and stretched by
its grid.

```jsx
const [shown, setShown] = useState(list.length);

<section className="flex flex-col">
  <header>Adapters {list.length > shown && <Button>{list.length - shown} more</Button>}</header>
  <FillList min={2} tile={200} onShown={setShown}>{list.map((a) => <Tile key={a.id} {...a} />)}</FillList>
</section>
```

- `FillList` shows as many of its children as fit, never fewer than `min`. What
  matters most comes first; `onShown(shown, all)` is for the number in the
  head. With all of them shown the rows grow up to `grow` times and share the
  rest. A child with `data-full` has a row to itself, the last one shown gets
  `data-last`, `as="ul"` makes it a list.
- `FillBox` draws one thing larger: `children(extra)` gets the px it may add
  to its height (`rows` times, at most `most`), for example
  `<PathLine large size={48 + extra} />`.
- `FillPick` takes several ways to show a thing, the fullest first, and shows
  the first one that fits; the last one is what the card needs.

What a card needs is its `min-height`, everything beyond hangs in it without
giving it height. So filling never makes a card higher, and what is measured
does not depend on what is shown. In a card with nothing beside it there is no
height to fill: give `min` what it should show.

### PathLine

**The way from here to there,** with a state for each point: `ok`, `warning`, `error`, `off` (not on this way) or `unknown`, which is never green.

```jsx
<PathLine label="Way to the internet" points={[
  { id: 'me', icon: 'server', label: 'This device', state: 'ok', says: 'Cable connected' },
  { id: 'net', icon: 'globe', label: 'Internet', state: 'unknown', says: 'Not checked' },
]} />
```

With `large` the points are big tiles, for a card that is about the way: `self` marks this device in the accent, `note` stands under the line to a point ("2.5 Gb/s"), `line` is that line's own state where it differs from the point's, and `onClick` makes a point a button. `size` is the width of those tiles in px (48).

### WayMap

**Who is connected with whom, from left to right:** columns of points and lines between them, such as home network, LAN or NAT, and the machines. A line's `state` colours it; `off` is grey and dashed. On a phone the words of the first columns stand under their pictures. From 28 rem on the map stands in the middle of its card, with three columns the middle one exactly there; where points of the last column have an `extra`, that column reaches the right edge instead.

```jsx
<WayMap label="Network" columns={[
  [{ id: 'home', icon: 'network', label: 'Home network' }],
  [{ id: 'lan', icon: 'network', label: 'LAN', detail: 'eth0', self: true }, { id: 'nat', icon: 'shield', label: 'NAT' }],
  [{ id: 'a', icon: 'disks', label: 'Windows 11', detail: '10.0.0.51' }, { id: 'b', icon: 'disks', label: 'Debian', detail: 'Off', state: 'off' }],
]} links={[{ from: 'home', to: 'lan' }, { from: 'home', to: 'nat' }, { from: 'lan', to: 'a' }, { from: 'nat', to: 'b', state: 'off' }]} />
```

### Shares

**A whole and who has how much of it:** one bar in the parts' colours with its legend. `total` leaves the rest grey, `rest` names it. `hueOf(i)` gives the same colours to other pictures of the same things.

### UsageFigures

**What a memory is made of:** a slim bar, the figures that matter in large and the others smaller, each part with its colour. They spread evenly over the card's height; give the `SectionCard` around it `fill`.

```jsx
<SectionCard title="Memory" fill>
  <UsageFigures label="Memory" total={64} rest="free" items={[
    { id: 'used', label: 'Programs', value: 20, text: '20 GB', tone: 'bg-purple-500', large: true },
    { id: 'free', label: 'Free', value: 18, text: '18 GB', tone: 'bg-gray-300 dark:bg-white/15', large: true },
    { id: 'cache', label: 'Cache', value: 26, text: '26 GB', tone: 'bg-purple-300 dark:bg-purple-800' },
    { id: 'total', label: 'Total', text: '64 GB' },
  ]} />
</SectionCard>
```

### MachinePicture, CardPicture, ChipPicture

A machine as the screen it has (its system while it runs, a power sign on a dashed frame while it is off), a graphics card, and a chip for graphics inside the processor.

### Page, Details, SwitchTile, ThingRow, CanList

What a page made of pictures shares: `Page` and `Pair` lay it out, `Waiting` and `NotRead` stand in for it, `Details` holds the exact values behind `DetailsButton`. `SwitchTile` is a thing that is on or off, `ThingRow` a thing with its actions, `CanList` what something can and cannot do.

`GlyphButton` is the button of a card's head or of a row: its symbol alone, the words (`label`) the tooltip and the accessible name, `more` what no symbol can say (`"+1"`). One symbol for one meaning in every app: `info` details, `refresh` look again, `activity` statistics, `gear` settings or the page where it is set, `history` over time, `storage` a drive's health, `chevronRight` show it where it belongs, `external` in a new tab, `fileText` the log. Save, the answers in a dialog, the button that puts a finding right and whatever restarts or erases keep their words.

### Secret, SecretText, SecretInput

**A serial number, a MAC address or a key** is never open on the screen by itself: dots and a switch that shows it. `Secret` is the value alone, `SecretText` a longer text with such values in it (`find`), `SecretInput` a field.

```jsx
<Facts items={[['MAC', <Secret value={mac} what="MAC" />, { mono: true }]]} />
```

### DriveTile

**A real drive with how it is:** a spinning disk (`hdd`) and an SSD drawn differently, the state as colour and, where something is wrong or under way, a mark. `state` is `ok`, `warning`, `error`, `busy`, `off` or `unknown` (nobody has asked it), `free` draws it dashed. `DrivePicture` is the picture alone; four tiles fit in a row on a phone.

```jsx
<DriveTiles label="Drives of media">
  <DriveTile kind="hdd" state="ok" name="SATA 1" lines={['7.3 TB', '34 °C']} says="Fine" />
  <DriveTile kind="ssd" state="error" name="M.2 1" lines={['932 GB', { text: 'Read errors', tone: 'bad' }]} />
</DriveTiles>
```

### DeviceName

**A drive or an adapter by what it is**, not by the system's name for it. That one is in the tooltip, and a touch or the Tab key shows it; where two are the same, each has it in small.

```jsx
const nameOf = deviceNames(drives.map((d) => ({ dev: d.name, name: d.model })));
<DeviceName of={nameOf('nvme0n1')} />          // Samsung SSD 990 PRO 2TB
nameOf('nvme0n1').text                         // one string: "Samsung SSD 990 PRO 2TB (nvme0n1)" for one of two
```

`plain` is for a name inside a button, `wrap` lets a long one go on in a second line. A device without a name of its own keeps the system's.

### TileRows

**Tiles in rows that are always full.** As many across as fit, and never one alone under the others: five with room for four become three and two, the shorter row's tiles wider.

```jsx
<TileRows min={208}>{drives.map((d) => <FactTile key={d.name} label={d.name} value={d.model} />)}</TileRows>
```

### NoticeBell

**The bell in the header, and what happened lately behind it,** as a Timeline. The number counts what is new since the last look and concerns the person: warnings, errors and whatever says `counts`. Routine is only in the list.

```jsx
<NoticeBell store="my-app-notices" onOpen={reload} onAll={() => go('history')}
            items={[{ id: 1, at: 1767000000000, tone: 'error', text: 'Backup failed', when: 'Today, 03:10', onClick: () => go('backup') }]} />
```

### WiredTiles

**What hangs on what:** a head at the top (a disk controller, a switch) and its tiles below, each joined to it by a line. The tiles stand in two columns, the first half in the first, each with its own line down its left side from the head, which reaches over both; on a phone in one. Head and tiles stand in a box of their own. Without tiles only the head stands there.

```jsx
<WiredTiles icon="controller" label="LSI SAS3008" note={5} min={240}>{drives.map((d) => <DriveBox key={d.name} d={d} />)}</WiredTiles>
```

### StatsWidget

**A small live reading in the bottom-right corner**, from Firevisor's host widget. Closed it is one button. Open it shows up to three dials (shares of a whole: CPU, memory, storage), tiles of paired rates (network down and up, disk read and write), a bar per volume and one figure in the title bar, such as the hottest sensor. Whether it is open is remembered.

| **Solid, light** | **Solid, dark** |
|---|---|
| ![Widget, solid light](docs/renders/widget-solid-light.png) | ![Widget, solid dark](docs/renders/widget-solid-dark.png) |
| **Glass, light** | **Glass, dark, amber** |
| ![Widget, glass light](docs/renders/widget-glass-light.png) | ![Widget, glass dark](docs/renders/widget-glass-dark.png) |

It only draws: your app fetches the numbers and passes them in. Fetch only while it is open, and only while the page is on screen - `useVisiblePoll` does both, and waits for each answer before asking again. A monitor should not cost the machine it watches.

```jsx
const [open, setOpen] = useState(false);
const [s, setS] = useState(null);
useVisiblePoll(async () => { if (open) setS(await api.stats()); }, 5000, open, open);

<StatsWidget
  title="Host"
  open={open}
  onOpenChange={setOpen}
  loading={!s}
  badge={s && { text: `${s.temp}°C`, title: 'CPU package' }}
  rings={s ? [{ label: 'CPU', pct: s.cpu }, { label: 'Memory', pct: s.mem }, { label: 'Storage', pct: s.disk }] : []}
  rates={s ? [
    { label: 'Network', items: [{ key: '↓', value: s.rx, tone: 'bg-blue-500' }, { key: '↑', value: s.tx, tone: 'bg-violet-500' }] },
    { label: 'Disk', items: [{ key: 'Read', value: s.read, tone: 'bg-green-500' }, { key: 'Write', value: s.write, tone: 'bg-amber-500' }] },
  ] : []}
  bars={s ? s.volumes.map((v) => ({ label: v.name, pct: v.pct, detail: `${formatBytes(v.free)} free` })) : []}
/>
```

| Option | Meaning |
|---|---|
| `rings` | Up to three dials: `{ label, pct, value }`. `value` is the text inside, `pct` with a % by default. |
| `rates` | Tiles of two rates each: `{ label, items: [{ key, value, tone, text }] }`. `value` is bytes per second, shown with `formatRate`; `null` shows a dash, for "no second reading yet". Both bars in a tile share one scale: the largest rate it has shown since the widget opened. |
| `bars` | One line each: `{ label, pct, detail, title }`. |
| `badge` | One figure in the title bar: `{ text, title }`. |
| `loading`, `error` | "Reading…", or the error text in red. |
| `open`, `onOpenChange` | Open or closed, from your app. Leave `open` out and the widget keeps it itself, remembered under `storageKey`. |
| `glass` | Makes only this widget see-through, like `<Card glass>`. |
| `className` | Where it sits; `fixed bottom-4 right-4 z-40` by default. |

Dials and volume bars are green, then amber from 70 % and red from 90 %: status colours, never the highlight, so a dial never reads as healthy at 95 %. Its tracks and the title-bar figure are tints, so under glass they do not lay solid bars across it. `formatRate` and `formatBytes` are exported too.

### Columns

The layout Ignis uses since 2026-12-20, like macOS System Settings and iPhone Settings: the sections (optional), a list, the content. Plain CSS with `oui-` classes, so an app that does not use the Tailwind preset can use it as well; it needs Preact, the accent variables and `.dark` on `<html>`. Apps on `AppShell` are unchanged.

```jsx
import { ColumnsShell, ItemList, GroupedList, DetailTop, ActionRow, UsageRings, stateEdge, useColumns } from 'one-ui/columns';
import 'one-ui/columns.css';

<ColumnsShell list={<GroupedList title="Arc AI" groups={[{ items: views }]} value={view} onPick={setView} />} listTitle="Arc AI">
  {content}
</ColumnsShell>
```

- `ColumnsShell` - `side` (the sections, optional), `list`, the content as children. Measures its own width, so it follows a window: below `narrowBelow` (768 px) one column at a time (a row opens the next level; the back button, the browser's Back and a swipe from the left edge go up a level), below `railBelow` (1100 px) the sections as glyphs alone. The list is never collapsible. `useColumns()` gives `{ narrow, rail, view, show, back }`. The list has no title of its own while a sections column with names stands beside it, or with `named` (the app's own header or window bar already names it): its first row starts at the top; its `aria-label` keeps the name. On the icon rail and on a phone the title stays. A list carries no actions: "+" for a new thing stands top right in the page header of its "All ..." page, with the page's other actions, at every width.
- `GroupedList` - views as groups of rows (`{ label?, items: [{ id, label, sub?, status?, icon?, glyph?, hue? }] }`) with a short status on the right; as the sections column pass `next="list"`. With `bar` a short list of fixed views (one group, at most `BAR_MAX` = 5 rows, nothing above or below it) carries `.oui-col-bar`, and a frame that marks the box holding it with `.oui-bar-room` shows it from 768 px up as a bar over the page: the rows side by side, the first one on the edge of the boxes under it, left and right arrows as well.
- `ItemList` - things that run: an "All" row first, each thing with its state `dot` (`run`, `pause`, `error`, `busy`, `stop`), a line of what it has (`sub`) and its rings (`end`, e.g. `<UsageRings running cpu mem />`: while it runs always both, CPU left and RAM right; a value not measured yet or never reported is an empty grey ring, `cpuNote` / `memNote` saying why in the tooltip, so nothing jumps when it comes; `variant="card"` for a thing's card, the name and figure beside each ring and a dash while not known, `format` for the figure in the app's locale), a filter once the list is long, other views below.
- `GlyphTile`, `HUES` - a glyph on a neutral tile in one of six muted hues (`blue green red amber violet gray`); the selected row's tile is filled in the row's hue (the accent where the row has none), the glyph in a contrasting colour.
- `ColumnContent` - for a page that knows its list itself: it hands the list out from inside, and whoever holds the page puts it where the list goes. In a window of the [desktop](#desktop) it stands on the left inside the window without any more to do (names, glyphs alone or one level at a time, by the window's width). An app with a frame of its own holds it with `createColumnSlot()`, `<ColumnHost.Provider value={{ slot }}>` and `<ColumnSlot slot={slot} />`.
- `DetailTop` (a thing's views as tabs first, the page's controls at the end), `ActionRow` (its actions in one row that never wraps; show the glyphs alone when `useColumns().narrow`).
- The selected row (the navigation mark, the same in the sections, the lists, the tablet rail and the phone's drill-down): a step deeper than the ground and its glyph tile filled; no bar and no edge, since an edge means something is wrong. A row without a glyph gets the step alone.
- `stateEdge(state)` - the classes of a card's [tint](#state) for `warn` and `error`, nothing for any other. A row (`NavRow`, a `GroupedList` item) with such a `state` has a dot after its name.

`npm test` checks the layout in headless Chrome (`test/columns.test.mjs`), the controls and the desktop (`test/components.test.mjs`), and the page builder's column elements, from the palette to the file it writes at 1700, 900 and 393 px (`test/builder.test.mjs`, after `npm run build`). `test/parts.test.mjs` does the same for its cards, pictures, figures and dialogs, and checks that a design made before them opens and is written exactly as it was.

### Tables

**Put `data-table` on any table** for the One UI look: a quiet grey header, roomy rows and a tint under the row the mouse is over. On a phone, a table that is too wide scrolls sideways inside its card.

```jsx
<table className="data-table w-full text-sm">
  <thead><tr><th>Name</th><th>Status</th></tr></thead>
  <tbody><tr><td>Brand guide.pdf</td><td><StatusBadge status="success" label="Shared" /></td></tr></tbody>
</table>
```

### Icons

![All icons](docs/renders/icons.png)

There are 120 line icons, all drawn the same way so they sit well together and take the colour of whatever they are in. Use them by name:

```jsx
<Icon icon="refresh" />                        // 16 px, in the text colour
<Icon icon="warning" size={20} className="text-amber-500" />
<IconTile icon="user" />                       // on a small white tile, as in card titles
<IconTile icon="success" tone="text-green-600" />
<IconLabel icon="download">Download</IconLabel>   // icon + text with the right gap
```

An app adds its own, or redraws one, with `Object.assign(ICONS, { … })` before it renders; every component then uses its drawings. The names are shown in the picture above and on the demo's **Icons** page. Every component's `icon` option takes the same names.

### Credits

**The required credit, ready-made.**

![The About page with credits](docs/renders/about-dark.png)

```jsx
<Credits />                       // the full block for an About page
<Credits compact />               // two short lines, for a footer
<Credits extra={[{ label: 'Made for', name: 'Sample Shop', href: 'https://example.com' }]} />
```

`extra` adds your own lines above the One UI ones.

---

## Plain HTML (no build step)

For pages without Preact or Tailwind. Link the two files and write normal HTML:

```html
<link rel="stylesheet" href="one-ui-plain.css">
<script src="one-ui-plain.js"></script>
```

| Light | Dark, glass, amber |
|---|---|
| ![Plain light](docs/renders/plain-light.png) | ![Plain dark](docs/renders/plain-dark-glass.png) |

Headings, paragraphs, links, `code`, form fields, checkboxes and radio buttons are styled as soon as the file is linked. For everything else, add these classes:

| Class | What it is |
|---|---|
| `oui-page` | Centres the page at a comfortable width. |
| `oui-header` › `oui-header-title`, `oui-header-actions` | The page heading with its buttons on the right. Put an `oui-icon-tile` with an icon inside the title. |
| `oui-card` › `oui-card-header`, `oui-card-body` | A card with a title bar. Add `oui-glass` for a see-through card. |
| `oui-tile` › `oui-tile-label`, `oui-tile-value` | One fact in a grey box. |
| `oui-stat` › `oui-stat-label`, `oui-stat-value` | A big number in a grey box. |
| `data-oui-state="ok"` / `"warn"` / `"error"` / `"busy"` / `"stop"` | Its [state](#state): `warn` and `error` a gentle tint; on a card with a title bar each a dot after the title. |
| `oui-btn` + `oui-btn-primary` / `-outline` / `-success` / `-warning` / `-danger` / `-ghost` | Buttons. A plain `oui-btn` is the grey one, `-ghost` has no fill until hovered. Add `oui-btn-icon` for a square button with only an icon. |
| `oui-badge` + `oui-badge-success` / `-warning` / `-error` / `-info` | Status words. |
| `oui-chips` | Badges inside it join into one pill, for the figures of one thing. |
| `oui-dot` + `oui-dot-success` / `-warning` / `-error` / `-busy` | A small status dot. |
| `oui-notice` + `oui-notice-success` / `-warning` / `-error` | Message boxes. |
| `oui-segmented` | A row of `<button>`s; give the chosen one `aria-selected="true"`. |
| `oui-tabs` · `oui-tab-panel` | [PageTabs](#pagetabs): a row of `<button role="tab" aria-controls="…">`, sharing the width and going on in a second row where they do not fit; `oui-tab-count` is a number beside a name. The script shows the panel a tab names and hides the others. |
| `oui-switch` | Turns a checkbox into an on/off switch. |
| `oui-setting` | A `<label>` with a setting's name (and an `oui-hint` under it) on the left and an `oui-switch` on the right. |
| `oui-slider` › `oui-slider-row`, `oui-slider-value` | A range input with the switch's look: `<div class="oui-slider-row"><input type="range" class="oui-slider" min="0" max="100" value="40" data-unit=" %"><output class="oui-slider-value"></output></div>`. The script fills the accent up to the knob and writes the value and `data-unit` into the `<output>` as it moves. |
| `oui-steps` | Turns a `<select>` into a step slider: one of its options, in order, drawn as a long switch with a dot for each and the names under it (only the picked one beside it with more than five, or when they do not fit; `data-names="all"` or `"value"` decides it). The select stays the form's field, with its value and `change` event as before. Needs the script, which draws it; the page builder writes the drawing out too. |
| `oui-check` · `oui-choices` | A checkbox or radio with its words beside it; several of them under one label. |
| `oui-label` · `oui-hint` | A field's label on something that is not a `<label>`; the line under a field that explains it. |
| `oui-progress` | A progress bar: `<div class="oui-progress"><span style="width:40%"></span></div>` |
| `oui-ring` › `oui-ring-dial`, `oui-ring-label`, `oui-ring-sub` | A [Ring](#ring): `<div class="oui-ring" style="--p: 64"><span class="oui-ring-dial">64%</span><span class="oui-ring-label">CPU</span></div>`. Green; add `oui-ring-warn` (70 and up), `oui-ring-error` (90 and up) or `oui-ring-accent`. |
| `oui-table` | A table with the One UI look. Put it in an `oui-table-wrap` so a wide one scrolls sideways on a phone; `oui-num` right-aligns a column of figures. |
| `oui-menu` › `oui-menu-panel` | A drop-down that needs no script: a `<details>` with the button as its `<summary>`. `oui-swatch` is a round colour to pick in it, `oui-modes` › `oui-mode` two choices side by side (Light · Dark), `oui-menu-item` an entry (`oui-menu-item-danger` in red), `oui-menu-rule` a line between entries. |
| `oui-user` · `oui-avatar` · `oui-user-card` | The user menu as an `oui-menu`: the initials on an accent disc and the name, and a card of who is signed in at the top of it, with an `oui-tag` such as Admin. The page builder writes one. |
| `oui-count` | A number waiting (open reports) as a red pill: at the end of an `oui-menu-item`, or inside the `oui-avatar` as the badge on the disc. |
| `oui-dialog` › `oui-dialog-actions` | A `<dialog>` as [Modal](#modal) draws it: one readable surface, near white in light mode also under glass. `OneUI.confirm()` makes one. |
| `oui-stack` · `oui-grid` · `oui-row` | Spacing: cards stacked, cards in columns, items in a row. |
| `oui-muted` · `oui-small` · `oui-mono` | Grey text, small text, typewriter text. |
| `oui-credits` | The credit line. **Required**, see [Credits](#credits-required). |

The script applies the remembered mode, colour and surface before the page appears, so it never flashes white. It also lets the page change them:

```js
OneUI.setDark(true);
OneUI.setAccent('amber');   // red, blue, amber, graphite, green
OneUI.setGlass(true);
OneUI.toast('Saved.');      // 3 seconds at the bottom middle; add 'info' for a neutral note
await OneUI.confirm('Delete this?', { ok: 'Delete', danger: true });   // true or false
```

If the app next to it stores its settings under other names, tell the script:

```html
<script src="one-ui-plain.js" data-accent-key="myapp_accent" data-dark-key="myapp_dark"
        data-default-accent="amber"></script>
```

`data-default-accent` is the colour for a first visit. For a page that always has its own colour, whatever a visitor picked elsewhere on the site, use `data-accent="amber"` instead.

The full example is [demo/plain.html](demo/plain.html).

### A whole app on one page

`oui-app` on the `<body>` lays a page out as `AppShell` does: the title bar across the top, the page list down the left and the page beside it, scrolling in its own column. On a phone the page list becomes a row of pills under the title bar.

```html
<body class="oui-app">
    <header class="oui-titlebar">
        <div class="oui-brand"><span class="oui-logo">S</span><div><h2>Sample Shop</h2><p>Made with One UI</p></div></div>
    </header>
    <aside class="oui-sidebar">
        <nav class="oui-nav">   <!-- a card-coloured pill with a bar; "oui-nav oui-nav-tile": a step deeper with the icon on a filled tile (the navigation mark of the columns and Ignis); "oui-nav oui-nav-raised": a step deeper with the bar; "oui-nav oui-nav-corner": a corner -->
            <a href="#dashboard" aria-current="page"><svg>…</svg>Dashboard</a>
            <div class="oui-nav-section">Admin</div>
            <a href="#settings"><svg>…</svg>Settings</a>
        </nav>
        <p class="oui-credits">…</p>
    </aside>
    <main class="oui-main">
        …the page…
        <p class="oui-credits oui-main-credits">…</p>
    </main>
</body>
```

The credit is there twice: at the foot of the page list, and at the foot of the page on a phone, where the page list has no foot. With no page list, `oui-app oui-app-single` gives the page the whole width. The [page builder](#page-builder) writes all of this for you.

---

## Page builder

### ▶ [Open the page builder](https://auxxxilium.github.io/one-ui/demo/?page=builder)

A drag-and-drop designer for One UI, in the demo. Make your pages from One UI's elements, then take the result away as **one HTML file**: a whole working frontend in the plain version, with nothing to install or build. All that is left is to tell it where your backend is.

![The page builder](docs/renders/builder.png)

- **Build:** drag elements from the left onto the page (or click one to add it after what is picked), drag them around, and set them up on the right. Right-click anything on the page for its menu: add, cut, copy, paste, duplicate, move or delete. Pages come from templates (overview, storage, network, settings, list, settings in three columns, machine list) and get a page list down the left. Undo with Ctrl+Z, and see the page at desktop, tablet or phone width.
- **The app's frame:** click the title bar for the app's settings: its name, logo letters and colour (picked from the swatches, and shown on the page at once), whether visitors may pick another colour, and what sits top right. That is a **user menu** as in [User menu](#user-menu) (the initials and name; opened, who is signed in, Appearance one step in, your entries and a red Sign out), a light and dark button, or nothing. Click the user menu to change who it shows and its entries; each entry opens a page or an address, says something, or calls the server and then goes on, as Sign out does. Who is signed in can come from the server too, say `/api/me` answering `{ "name", "tag", "subtitle" }`.
- **Take it away:** **Download** saves the app as one file with One UI written into it, so it works wherever it is opened. **Code** shows the same file to copy, or only one page's markup to paste into a page of your own; **Preview** opens it in a new tab. The builder keeps your project in the browser.
- **Import:** brings a design back to change it: a file the builder wrote (from any version of it, brought up to date as it opens), the project as JSON (**Code** ▸ The project), or One UI markup without a project in it, such as one page's markup from **Code**, which is rebuilt into elements from its `oui-` classes; what is no element of the builder's is kept as your own HTML, and the builder says which parts those are. Pick a file, drop it on the box, or paste the text. Pages alone are added to the app; a whole app takes the place of the one open (Ctrl+Z brings that back).
- **More of One UI:** page tabs (the views of a page across the top, each tab with its own elements), rings, chips, the user menu's badge on the disc and a count beside an entry, a question asked first in a One UI dialog, and the app's own words (the appearance choices, the user menu's button, the dialog's buttons) in English, German, French, Spanish or Russian.
- **State:** a card, a figure or a fact can carry a [state](#state), set by hand or read from the server: the word it answers with (running, paused, failed, starting, stopped, or ok, warn, error, busy, stop) picks the colour: a tint where something is wrong, a dot after a card's title. In **The app**, the page list can mark the current page with a corner instead of a bar.
- **Cards, pictures and figures:** the parts a page made of pictures is built from, drawn by One UI's own components, so they look in the builder as they do in an app. **Cards:** a **State** (how it is in one sentence, what is wrong and what puts it right, with rings beside it), a **Section**, a **Volume** with its drives and the SSD cache beside them, **Wired tiles** (a controller and what hangs on it, in two columns), **Things**, a **Tabbed card**, **Side tabs**, a **Fold** and an **Empty page**. **Pictures:** drives, a drive layout, a mainboard, a way map, a path, app tiles, a machine, a graphics card, fans, thermometers and the small drawings. **Data:** figures, facts, usage, shares, a capacity bar, core bars, a trend line, speed marks, a timeline, a file list, a value to copy and one that stays covered until asked for. **Forms** and **Actions** have choice cards, a switch tile, a "…" menu and a bell. Lists are typed one a line, the values split by `|`; the field says in which order. A file with any of these also carries their stylesheet and script, a file without them does not.
- **Dialogs:** a **Dialog** holds fields and one button at its bottom; a **Step dialog** goes through two to four steps to an overview whose pencils lead back. On the canvas they stand open in the page so you can fill them; in the file a button set to **Open a dialog** opens the one with that name. With **Send to** set, its fields go to the server and it closes once they are taken.
- **Columns:** the [columns layout](#columns) as elements of its own (the **Columns** group): a **Column shell** (sections | list | content, the sections as glyphs alone on a tablet, one column at a time on a phone with a back button naming the level before, Back and a swipe from the left edge going up one), a **Grouped list** (rows with a glyph tile and a short status on the right), a **Machine list** (an "All" row with the count, each machine with its state dot, a line of what it has and CPU and RAM rings while it runs, a filter from four machines), an **Icon tile** in one of the six muted hues, a **Detail view** (the views as tabs first, the card with its state, the actions in one row under it that never wraps) and a **Status card** for something that runs. A row's **opens** names a **Column view**: picking the row shows that view and hides the ones beside it, so sections open their lists and rows their content. The picked row carries the navigation mark: a step deeper than the ground with its glyph tile filled in the row's hue (no bar, no edge), which the page list carries too. **The app** ▸ Selected page and row marked by picks the mark for both: **Filled tile** (the default for new projects), **Raised** (a step deeper with a bar in the row's hue down its left edge), **Left bar** (a card-coloured row with the bar, the loaders' old mark) or **A corner**; the file carries it as `oui-mark-…` on `<body>` and `oui-nav-tile` / `oui-nav-raised` / `oui-nav-corner` on the page list, and projects saved before keep their mark. The canvas lays the shell out for the width it is seen at; on the phone a row or a back button on the canvas goes where it would go in the file. The templates **Settings in three columns** and **Machine list** start a page with them. A file with a column element carries `columns.css` and the script that switches the columns.
- **Link your backend:** set the server's address once (it is `API_BASE` in the file), then pick what reads from it or sends to it. A table, a figure, a progress bar, a state, facts or a volume reads JSON from its address when its page is shown, and again every few seconds if you ask; a form sends its fields as JSON and can fill them first; a button can call the server. Each address is an ordinary `data-` attribute on its element, and the file's script says what it does, so changing it later by hand is easy too. The **?** in the builder explains it with examples.

| The file it makes | On a phone |
|---|---|
| ![The app the builder made, dark, glass, amber](docs/renders/builder-app-dark-glass.png) | <img src="docs/renders/builder-app-phone.png" alt="The same app on a phone" width="260"> |

The file carries the One UI credit at the foot of its page list, as the [NOTICE](NOTICE) asks.

---

## What is in this folder

```
src/                  The preset (Preact + Tailwind)
  one-ui.css            colours, dark mode, scrollbars, and the parts in css/
  css/                  surfaces (glass), controls, tables, desktop: each also on its own
  columns.jsx, .css     the columns layout
  theme.js              the five colours and the light/dark/glass switches
  useTheme.js           all of the above for a Preact app, remembered
  useVisiblePoll.js     poll only while the page is on screen
  useNewBuild.js        whether a newer build of the app is installed, and a reload onto it
  lazyPage.js           a page in a file of its own, loaded when opened or once the app is idle
  useWallpaper.jsx      the wallpaper, remembered, for AppShell
  useLayout.js          Classic or Desktop, remembered, for AppShell
  wallpapers.js         the wallpapers, drawn
  toast.js              toast(): the queue the Toaster draws
  media.js              openMedia(): what the lightbox and the player show
  styles.js             inputClass, labelClass, hintClass
  icons.jsx             the icons, Icon, IconTile, IconLabel
  components/           AppShell, Sidebar, AppearanceMenu (and SettingsMenu, the gear), PageHeader, PageTabs, SideTabs, Card,
                        TabbedCard, Button, StatusBadge, Chips, Fold, Ring, ToggleSwitch,
                        AutoRefresh, Segmented, Modal, Toaster, CopyField, TimePicker,
                        Feedback (Loading, Empty, Notice, ProgressBar), ContextMenu
                        (and MenuButton), FileView, PlaceList, MediaViewer, MiniPlayer, StatsWidget,
                        RestartScreen, AccountMenu, Clock, TopBar, Credits
  components/desktop/   Desktop, Window, Taskbar
  index.js              everything, from one place: import { Card } from 'one-ui'
plain/                The plain version
  one-ui-plain.css      the stylesheet
  one-ui-plain.js       the theme script (built from entry.js, don't edit it)
icons/                App icons
  app-icon.py           a flat icon to frosted, frosted 3D or glyph 3D
demo/                 The live demo: index.html and plain.html, built demo.js and demo.css
  src/                  the demo's sources, with its sample data
  src/builder/          the page builder: its elements (blocks.js, parts.jsx), the canvas, and the file it writes
docs/renders/         The pictures in this README
NOTICE                The credit requirement
```

---

## Changing the demo and the pictures

```bash
npm install
npm run build     # builds demo/demo.js and demo.css; open demo/index.html
npm run render    # builds, then takes new pictures for docs/renders (needs Chrome or Edge)
```

The demo's content is made up and different on every load. Add `?seed=7` to the address to get the same content every time; the pictures use seed 42. The address can also choose what is shown, e.g. `index.html?page=forms&dark=1&accent=green&glass=1`. On the Menus page `&menu=1` opens a card's "…" menu (`&sub=1` its second menu too) and `&ctx=1` a right-click menu; `&widget=1` opens the host widget and `&widget=0` leaves it out. `&toast=1` shows a toast on the Dialogs page, `&help=1` the Overview's help, and on the Tables page `&rowmenu=1` opens a row's menu, `&media=image` the lightbox and `&media=audio` the music player. `&wallpaper=mountains` picks a wallpaper, `&layout=desktop` shows the desktop, `&windows=tables,overview` opens those windows on a fresh desktop and `&open=launcher` the launcher. `&restart=restart` (or `shutdown`) on the Dialogs page shows the restart screen. `?page=builder` opens the page builder.

**The live demo** at https://auxxxilium.github.io/one-ui/demo/ is the `demo/` folder exactly as it is in the repository: GitHub Pages serves the `main` branch, with this README as the start page. So after changing anything in `src/`, `plain/` or `demo/src/`, run `npm run build` and commit the rebuilt `demo/demo.js`, `demo/demo.css` and `plain/one-ui-plain.js` with your change.

---

## License

GPL-3.0. The credit requirement in [NOTICE](NOTICE) applies to every use.

**One UI, developed by [AuxXxilium](https://github.com/AuxXxilium), designed by [Fulcrum](https://github.com/FulcrumCode).**
