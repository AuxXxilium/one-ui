import { h } from 'preact';
import { useState } from 'preact/hooks';
import {
  AppGrid, AppTile, Button, CanList, Card, CardPicture, ChipPicture, Chips, CoreBars, Details, DetailsButton, DeviceName, deviceNames, DrivePicture, FactTile, Facts,
  FanPicture, Figures, FileView, Fold, GlyphButton, GlyphTile, MachinePicture, MonthCalendar, NoticeBell, NotRead, Notice, Page, PageHeader, Pair, PathBar, PathLine,
  PlaceList, ProsCons, Ring, Secret, SectionCard, Shares, Spark, StateCard, SwitchTile, ThermoPicture, ThingRow, TileRows, Timeline, UsageFigures, Waiting,
  WayMap, WiredTiles, toast, loadTone,
} from '../../src/index';
import * as R from './random';

// The two pages of the demo with what a page made of pictures is built from:
// its state first, then what it is about as pictures, exact values behind a
// button. All of it made up; the addresses are those kept for examples.

const MINUTE = 60000;
const HOUR = 60 * MINUTE;
const names = (list) => list.map((c) => <code key={c} className="mr-1.5">{c}</code>);
const Part = ({ title, uses, children, ...rest }) => (
  <Card title={title} subtitle={names(uses)} {...rest}>{children}</Card>
);

const STATES = {
  ok: { title: 'Everything is running', note: 'Last checked 2 minutes ago' },
  warning: { title: 'One drive needs a look', finding: { text: 'Disk 4 is warm: 52 °C', so: 'Give it more air, or see whether a fan has stopped.' } },
  error: { title: 'A drive has failed', finding: { text: 'Disk 2 does not answer', so: 'Put in a new one; the data is still there.', tone: 'error' } },
  busy: { title: 'A drive is being filled again', note: '41 % done, about 3 hours to go' },
  unknown: { title: 'The drives could not be read', note: 'The next try is in a minute' },
};

const now = Date.now();
const NOTICES = [
  { text: 'An update is ready', when: 'now', tone: 'info' },
  { text: 'Backup finished', detail: '42 GB copied', when: '10 min ago', tone: 'ok', at: now - 10 * MINUTE },
  { text: 'Disk 4 is warm', when: '3 h ago', tone: 'warning', at: now - 3 * HOUR },
  { text: 'web-01 was started', when: 'yesterday', tone: 'info', at: now - 26 * HOUR },
];

const APPS = [
  { label: 'Photos', icon: 'image', state: 'ok' }, { label: 'Music', icon: 'music', state: 'ok' }, { label: 'Backup', icon: 'backup', state: 'ok' },
  { label: 'Notes', icon: 'fileText', state: 'warning', note: 'Update', noteTone: 'warning' }, { label: 'Chat', icon: 'chat', state: 'off' }, { label: 'Add', icon: 'plus', dashed: true },
];

const DISKS = [1, 2, 3, 4].map((n) => ({ name: `Disk ${n}`, temp: n === 4 ? 52 : R.int(29, 36), state: n === 4 ? 'warning' : 'ok' }));

export const Pictures = () => {
  const [state, setState] = useState('ok');
  const [wifi, setWifi] = useState(true);
  const [guests, setGuests] = useState(false);
  const [details, setDetails] = useState(false);
  const cpu = R.int(8, 30);
  return (
    <Page>
      <PageHeader icon="image" title="Pictures & states" subtitle="Pages that say how it is before they say anything else">
        <NoticeBell items={NOTICES} store="oneui-demo-notices" onAll={() => toast('The longer history opens here.', 'info')} />
      </PageHeader>

      <StateCard key={state} state={state} {...STATES[state]}
        actions={<DetailsButton onClick={() => setDetails(true)} />}
        rings={[
          { key: 'cpu', label: 'CPU', pct: cpu, tone: loadTone(cpu) }, { key: 'memory', label: 'Memory', pct: 41, tone: loadTone(41) },
          { key: 'storage', label: 'Storage', pct: 88, tone: loadTone(88) },
        ]} />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <span className="text-sm text-gray-600 dark:text-gray-400">{names(['StateCard'])}as it is when it is</span>
        {Object.keys(STATES).map((s) => <Button key={s} variant={s === state ? 'primary' : 'secondary'} icon={{ ok: 'check', warning: 'warning', error: 'error', busy: 'refresh', unknown: 'help' }[s]} onClick={() => setState(s)}>{s}</Button>)}
      </div>
      {details && (
        <Details onClose={() => setDetails(false)}>
          <Facts title="System" items={[['Model', 'Example 4-bay'], ['Processor', '8 cores, 3.2 GHz'], ['Memory', '32 GB'], ['Up for', '12 days'], ['Hottest', '52 °C', { tone: 'warn' }]]} />
          <Facts title="Network" items={[['IPv4', '192.0.2.10'], ['MAC', '02:00:5e:00:53:01', { mono: true }]]} />
        </Details>
      )}

      <Pair>
        <SectionCard title="Network" note="Connected" tone="ok">
          <PathLine large points={[
            { id: 'net', icon: 'globe', label: 'Internet', state: 'ok', detail: 'connected' }, { id: 'router', icon: 'router', label: 'Router', state: 'ok', detail: '192.0.2.1' },
            { id: 'me', icon: 'server', label: 'This server', state: 'ok', note: '2.5 Gb/s', self: true },
          ]} />
          <div className="mt-3"><Spark label="Received and sent" height={56} points={24} series={[
            { key: 'in', tone: 'text-blue-500', values: Array.from({ length: 24 }, (_, i) => 10 + i + R.int(0, 14)) }, { key: 'out', tone: 'text-green-500', values: Array.from({ length: 24 }, () => R.int(2, 9)) },
          ]} /></div>
        </SectionCard>
        <SectionCard title="data" chips={<Chips joined small items={[{ label: 'RAID 6' }, { label: 'btrfs' }]} />} state="warn" actions={<GlyphButton icon="edit" label="Change" onClick={() => toast('A dialog opens here.', 'info')} />}>
          <div className="flex flex-wrap items-center gap-6">
            <Ring size={92} pct={56} value="56%" tone={loadTone(56)} />
            <div className="flex-1 min-w-52"><Figures items={[{ label: 'free', value: '7 TB' }, { label: 'may fail', value: '2 drives', tone: 'ok' }, { label: 'hottest', value: '52 °C', sub: 'Disk 4', tone: 'warn' }]} /></div>
          </div>
        </SectionCard>
      </Pair>

      <Part title="What hangs on what" uses={['WiredTiles', 'DrivePicture']} icon="controller">
        <WiredTiles icon="controller" label="SATA controller" note="4 drives">
          {DISKS.map((d) => (
            <div key={d.name} className={`rounded-xl px-3 py-2.5 flex items-center gap-3 bg-white dark:bg-gray-900/40 oui-state-edge ${d.state === 'ok' ? 'oui-state-ok' : 'oui-state-warn'}`}>
              <DrivePicture kind="hdd" state={d.state} width={36} />
              <span><span className="block text-sm font-semibold text-gray-900 dark:text-white">{d.name}</span><span className="text-xs text-gray-600 dark:text-gray-400">{d.temp} °C</span></span>
            </div>
          ))}
        </WiredTiles>
      </Part>

      <Part title="Who is connected with whom" uses={['WayMap']} icon="network">
        <WayMap label="The network" columns={[
          [{ id: 'net', icon: 'globe', label: 'Internet', state: 'ok' }],
          [{ id: 'me', icon: 'server', label: 'This server', detail: '192.0.2.10', self: true }],
          [
            { id: 'laptop', icon: 'monitor', label: 'Laptop', detail: '192.0.2.21' }, { id: 'phone', icon: 'smartphone', label: 'Phone', detail: '192.0.2.22' },
            { id: 'camera', icon: 'camera', label: 'Camera', detail: 'not reachable', state: 'error', detailTone: 'error' },
          ],
        ]} links={[{ from: 'net', to: 'me', state: 'ok' }, { from: 'me', to: 'laptop', state: 'ok' }, { from: 'me', to: 'phone', state: 'ok' }, { from: 'me', to: 'camera', state: 'error' }]} />
      </Part>

      <Pair>
        <Part title="Apps" uses={['AppGrid', 'AppTile']} icon="apps">
          <AppGrid>{APPS.map((a) => <AppTile key={a.label} {...a} onClick={() => toast(`${a.label} opens here.`, 'info')} />)}</AppGrid>
        </Part>
        <Part title="Machines" uses={['ThingRow', 'GlyphTile']} icon="server">
          <div className="space-y-2">
            <ThingRow icon="server" tone="on" label="web-01" note="4 cores · 8 GB" actions={<GlyphButton icon="more" label="More" />} />
            <ThingRow icon="monitor" tone="warning" mark="warning" label="desktop" note="Asks for a restart" noteTone="warning" actions={<Button icon="refresh" variant="secondary">Restart</Button>} />
            <ThingRow icon="terminal" tone="off" dim label="build-01" note="8 cores · 16 GB" actions={<Button icon="start">Start</Button>} />
            <div className="flex flex-wrap gap-2 pt-1">
              <GlyphTile icon="wifi" /><GlyphTile icon="shieldCheck" tone="on" /><GlyphTile icon="thermometer" tone="warning" mark="warning" /><GlyphTile icon="hardDrive" tone="error" mark="error" /><GlyphTile icon="music" hue="#8b5cf6" /><GlyphTile icon="refresh" spin />
            </div>
          </div>
        </Part>
      </Pair>

      <Part title="On or off" uses={['SwitchTile', 'TileRows']} icon="power">
        <TileRows min={240}>
          <SwitchTile icon="wifi" label="Wireless" note={wifi ? 'Two devices are connected' : 'Off'} checked={wifi} onChange={setWifi} />
          <SwitchTile icon="user" label="Guests" note={guests ? 'They reach the internet only' : 'Nobody else gets in'} checked={guests} onChange={setGuests} />
          <SwitchTile icon="shield" label="Firewall" note="Always on here" checked disabled onChange={() => {}} />
        </TileRows>
      </Part>

      <Part title="Machines, cards, fans and temperatures" uses={['MachinePicture', 'CardPicture', 'ChipPicture', 'FanPicture', 'ThermoPicture']} icon="monitor">
        <div className="flex flex-wrap items-center justify-around gap-6">
          <MachinePicture state="run" os="windows" width={150} />
          <MachinePicture state="run" os="linux" width={150} />
          <MachinePicture state="off" width={150} />
          <CardPicture fans={2} />
          <ChipPicture />
          <FanPicture rpm={1240} state="ok" /><FanPicture rpm={0} state="error" /><FanPicture rpm={null} />
          <ThermoPicture celsius={34} state="ok" /><ThermoPicture celsius={71} state="warning" /><ThermoPicture celsius={92} state="error" />
        </div>
      </Part>

      <Pair>
        <div className="space-y-2"><div className="px-1 text-sm text-gray-600 dark:text-gray-400">{names(['Waiting'])}while the first answer is on its way</div><Waiting rows={1} /></div>
        <div className="space-y-2"><div className="px-1 text-sm text-gray-600 dark:text-gray-400">{names(['NotRead'])}when there is none</div><NotRead title="The network could not be read" error="The server did not answer." retry={() => toast('Asked again.', 'info')} /></div>
      </Pair>
    </Page>
  );
};

// ---------------------------------------------------------------- figures

const DAY = 86400;
const FILES = [
  { key: 'photos', name: 'Photos', dir: true, kind: 'folder', mtime: now / 1000 - DAY },
  { key: 'plan', name: 'Plan.pdf', kind: 'pdf', size: 2.4e6, mtime: now / 1000 - 400 },
  { key: 'song', name: 'Morning.flac', kind: 'audio', size: 31e6, mtime: now / 1000 - 9 * DAY },
  { key: 'film', name: 'Holiday.mp4', kind: 'video', size: 1.1e9, mtime: now / 1000 - 40 * DAY, badge: 'shared' },
];
const nameOf = deviceNames([{ dev: 'nvme0n1', name: 'Example SSD 1 TB' }, { dev: 'nvme1n1', name: 'Example SSD 1 TB' }, { dev: 'sda', name: 'Example HDD 8 TB' }]);

export const FiguresPage = () => {
  const [marked, setMarked] = useState(new Set());
  const [day, setDay] = useState(new Date());
  const cores = Array.from({ length: 12 }, (_, i) => ({ id: i, kind: i < 8 ? 'P-cores' : 'E-cores', pct: R.int(2, 96), off: i === 11 }));
  return (
    <Page>
      <PageHeader icon="trend" title="Figures & files" subtitle="Values as bars and lines, what happened, folders" />
      <Pair>
        <Part title="Memory" uses={['UsageFigures']} icon="memory">
          <UsageFigures total={32} rest="free" items={[
            { id: 'used', label: 'Used', text: '12.4 GB', value: 12.4, tone: 'bg-blue-500', large: true }, { id: 'cache', label: 'Cache', text: '9.1 GB', value: 9.1, tone: 'bg-violet-500' },
            { id: 'free', label: 'Free', text: '10.5 GB', value: 10.5, large: true },
          ]} />
        </Part>
        <Part title="Who has how much" uses={['Shares']} icon="swap">
          <Shares total={32} items={[{ id: 'a', label: 'web-01', value: 8, text: '8 GB' }, { id: 'b', label: 'desktop', value: 12, text: '12 GB' }]} rest={{ label: 'Free', text: '12 GB' }} />
        </Part>
        <Part title="Cores" uses={['CoreBars']} icon="cores"><CoreBars cores={cores} /></Part>
        <Part title="In short" uses={['FactTile', 'Figures']} icon="info">
          <div className="space-y-4">
            <FactTile icon="cpu" caption="Processor" value="8 cores" pills={[{ label: '3.2 GHz' }, { label: '48 °C' }]} wrap />
            <Figures items={[{ label: 'Running', value: 4 }, { label: 'Stopped', value: 1 }, { label: 'Hottest', value: '61 °C', sub: 'Disk 4', tone: 'warn' }]} />
            <Figures tiles items={[{ label: 'Clock', icon: 'gauge', hue: 'text-blue-500', value: '3.2 GHz', title: 'At most 4.7 GHz' }, { label: 'Memory', icon: 'memory', hue: 'text-purple-500', value: '12 GB', title: 'Of 32 GB' }, { label: 'Hottest', icon: 'thermometer', hue: 'text-cyan-500', value: '61 °C', sub: 'Disk 4', tone: 'warn' }, { label: 'Power', icon: 'zap', hue: 'text-amber-500', value: '34 W' }]} />
          </div>
        </Part>
        <Part title="Exact values" uses={['Facts', 'Secret', 'DeviceName']} icon="list">
          <Facts items={[
            ['IPv4', '192.0.2.10'], ['MAC', <Secret key="mac" value="02:00:5e:00:53:01" what="MAC" />], ['Serial', <Secret key="sn" value="EXAMPLE-0001" what="Serial" />],
            ['System drive', <DeviceName key="d1" of={nameOf('nvme0n1')} />], ['Second drive', <DeviceName key="d2" of={nameOf('nvme1n1')} />],
          ]} />
        </Part>
        <Part title="What happened" uses={['Timeline']} icon="history"><Timeline items={NOTICES} /></Part>
        <Part title="Can and cannot" uses={['CanList', 'ProsCons']} icon="check">
          <div className="space-y-4">
            <CanList items={[
              { id: 'h264', ok: true, label: 'H.264 video', note: 'Plays everywhere', word: 'GPU' }, { id: 'av1', ok: false, label: 'AV1 video', word: 'CPU, slower' }, { id: 'hdr', ok: null, label: 'HDR', note: 'Not tried yet' },
            ]} />
            <ProsCons pros={['Any two drives may fail.', 'Can grow by one drive at a time.']} cons={['Two drives of space go to the protection.']} />
          </div>
        </Part>
        <Part title="A month" uses={['MonthCalendar']} icon="calendar">
          <div className="max-w-sm mx-auto"><MonthCalendar now={new Date()} day={day} onDay={setDay} marks={(d) => d.getDate() % 9 === 4} /></div>
        </Part>
      </Pair>

      <Part title="A list folded away" uses={['Fold']} icon="chevronRight">
        <Fold title="In use" count={2} defaultOpen><div className="space-y-2"><ThingRow icon="image" tone="on" label="Photos" note="Since 12 days" /><ThingRow icon="music" tone="on" label="Music" note="Since 3 days" /></div></Fold>
        <Fold title="Installed, not running" count={1} badges={[{ label: '1 update', status: 'info' }]}><ThingRow icon="chat" tone="off" dim label="Chat" note="Stopped" /></Fold>
      </Part>

      <Part title="A folder" uses={['PlaceList', 'PathBar', 'FileView']} icon="folder">
        <div className="flex max-lg:flex-col gap-4">
          <PlaceList className="lg:w-56 shrink-0" path="/data/shared" onGo={(p) => toast(p, 'info')} folders={async () => []}
            sections={[{ id: 'places', label: 'Places', rows: [{ path: '/data/shared', label: 'Shared', sub: '7 TB free', icon: 'folder', pct: 56 }, { path: '/usb', label: 'USB stick', sub: '12 GB free', icon: 'usb', pct: 80 }] }]} />
          <div className="min-w-0 flex-1">
            <FileView rows={FILES} selected={marked} onSelect={setMarked} onOpen={(r) => toast(`${r.name} opens here.`, 'info')} lookKey="oneui_demo_files"
              menuOf={() => [{ key: 'F2', label: 'Rename', icon: 'rename', main: true, onClick: () => toast('Renamed.') }, { key: 'Delete', label: 'Delete', icon: 'trash', tone: 'danger', main: true, onClick: () => toast('Deleted.') }]}
              actions={<Button icon="folderPlus" onClick={() => toast('A new folder.', 'info')}>New folder</Button>}
              address={<PathBar path="/data/shared" parent="/data" crumbs={[{ label: 'Shared', path: '/data/shared' }]} onNavigate={(p) => toast(p, 'info')} />} />
          </div>
        </div>
      </Part>
      <Notice tone="info">What is shown elsewhere in the demo: drives and layouts, choices and steps on <b>Forms &amp; settings</b>, the mainboard and path on <b>Buttons &amp; badges</b>, the photo viewer and the music player on <b>Tables &amp; lists</b>.</Notice>
    </Page>
  );
};
