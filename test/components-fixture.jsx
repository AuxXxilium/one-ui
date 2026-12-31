import { h, render } from 'preact';
import { useState } from 'preact/hooks';
import {
  Button, IconOnly, isPlainAction, Modal, ToggleSwitch, Toggle, Card, Segmented, StepSlider, MenuButton, useContextMenu,
  Fold, Toaster, ToastProgress, toast, Desktop, Clock, PageTabs, lazyPage, TileRows, WiredTiles, NoticeBell, Chips, DeviceName, FactTile, deviceNames, StepDialog, ReviewList, ChoiceCard, ChoiceGroup, CapacityBar, Levels, LevelLegend, Drawing, DriveRow, DRAWINGS, DriveTile, DriveTiles, PathLine, FillList, FillBox, FillPick, Empty, BoardView, shortCpu, shortGpu, shortNic, Facts, Figures, Spark, CoreBars, FanPicture, ThermoPicture, DrivePicture, StateCard, StateDot, SectionCard, Timeline, AppTile, AppGrid, WayMap, Secret, SecretText, SecretInput, Shares, UsageFigures, MachinePicture, CardPicture, ChipPicture, Page as LookPage, SwitchTile, ThingRow, CanList, NotRead, FileView, PathBar, PlaceList,
} from '../src/index';
import { ColumnContent, GroupedList, useColumnHost } from '../src/columns';
import { applyAccent, applyDark } from '../src/theme';

// The controls and the desktop, for test/components.test.mjs: ?view=desktop
// the window manager, else the controls.
const q = new URLSearchParams(location.search);
applyAccent('blue');
applyDark(false);
const log = (x) => { window.LOG = [...(window.LOG || []), x]; };

const de = { Refresh: 'Neu laden', Close: 'Schließen', Next: 'Weiter' };
const tr = (s) => de[s] || s;
const rule = (glyph, name) => isPlainAction(glyph, name, tr);

const Controls = () => {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  const [form, setForm] = useState(false);
  const [ticked, setTicked] = useState(['a', 'b']);
  const [on, setOn] = useState(false);
  const [step, setStep] = useState('b');
  const [view, setView] = useState('one');
  const { onContextMenu, contextMenu } = useContextMenu({ label: 'Aktionen' });
  const items = [
    { label: 'One', icon: 'edit', onClick: () => log('one') },
    { label: 'Two', onClick: () => log('two') },
    { label: 'More', items: [{ label: 'Deep', onClick: () => log('deep') }] },
  ];
  return (
    <div style="padding:20px">
      <IconOnly.Provider value={rule}>
        <Button id="b-refresh" icon="refresh">Neu laden</Button>
        <Button id="b-check" icon="refresh">Nach Updates suchen</Button>
        <Button id="b-keep" icon="refresh" keepLabel>Neu laden</Button>
        <Button id="b-save" icon="check">Speichern</Button>
      </IconOnly.Provider>
      <Button id="b-plain" icon="refresh">Refresh</Button>
      <Button id="b-square" icon="refresh" iconOnly>Refresh</Button>
      <Button id="open" onClick={() => setOuter(true)}>Open</Button>
      <label id="lab"><Toggle checked={on} onChange={(e) => setOn(e.currentTarget.checked)} /> label</label>
      <ToggleSwitch checked={on} onChange={setOn} label="switch" />
      <span id="on">{String(on)}</span>
      <div style="width:220px;overflow:hidden" id="clip"><MenuButton items={items} label="Mehr" /></div>
      <div id="row" onContextMenu={onContextMenu(() => items)}>row</div>
      {contextMenu}
      <div style="--oui-field-h:30px;width:300px" id="steps"><StepSlider items={[{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }]} value={step} onChange={setStep} /></div>
      <Card id="card" title="Title" subtitle={<Chips items={[{ label: '3 up' }]} />} actions={<Button>Act</Button>}>body</Card>
      <Segmented items={[{ id: 1, label: 'x', icon: 'edit' }]} value={1} onChange={() => {}} />
      <div id="fold"><Fold title="Runtimes" count={2} store="t-fold" badges={[{ label: '1 update', status: 'warning' }, false]}><p id="folded">inside</p></Fold></div>
      <div id="fold-forced"><Fold title="Found" forceOpen><p id="forced">inside</p></Fold></div>
      <div id="bar" style="width:260px"><PageTabs bar tone="green" label="Views" value={view} onChange={setView} items={[
        { id: 'one', label: 'One', icon: 'edit', count: 2 }, { id: 'two', label: 'Two', icon: 'refresh' }, { id: 'three', label: 'A long third name' }]} /></div>
      <Button id="toast" onClick={() => { toast('Saved'); toast('Broken', 'error'); }}>Toast</Button>
      <Toaster position="top" top>{q.get('busy') ? <ToastProgress icon="upload" title="big.iso" pct={40} position="top" /> : null}</Toaster>
      <Modal isOpen={outer} onClose={() => setOuter(false)} title="Outer" cancelLabel="Abbrechen" closeLabel="Zu" confirmLabel="Los"
        onConfirm={() => { log('confirm'); return new Promise((r) => { window.settle = r; }); }}>
        <IconOnly.Provider value={rule}><Button id="in" icon="refresh" onClick={() => setInner(true)}>Neu laden</Button></IconOnly.Provider>
        <Modal isOpen={inner} onClose={() => setInner(false)} title="Inner" closeLabel="Zu">inner</Modal>
      </Modal>
      <Button id="form" onClick={() => setForm(true)}>Form</Button>
      <Modal isOpen={form} onClose={() => setForm(false)} title="Form" closeLabel="Zu" saves confirmLabel="Sichern" onConfirm={() => { log('saved'); setForm(false); }}>form</Modal>
      <div id="pick"><MenuButton text={`${ticked.length} of 2`} label="Lines" items={['a', 'b'].map((x) => ({ label: x, stay: true, checked: ticked.includes(x), onClick: () => setTicked(ticked.includes(x) ? ticked.filter((y) => y !== x) : [...ticked, x]) }))} /></div>
    </div>
  );
};

const Page = ({ id }) => {
  const host = useColumnHost();
  const [tab, setTab] = useState('a');
  if (id === 'plain') return <p>no list</p>;
  return (
    <div>
      <ColumnContent>
        <GroupedList title="Views" value={tab} next={null} onPick={(t) => { setTab(t); if (host.drill) host.show('main'); }}
          groups={[{ items: [{ id: 'a', label: 'First', icon: 'edit' }, { id: 'b', label: 'Second', icon: 'edit' }] }]} />
      </ColumnContent>
      <p className="shown">{tab}</p>
    </div>
  );
};

const state = {
  wins: [{ id: 'sys', x: 40, y: 20, w: 900, h: 400 }, { id: 'plain', x: 500, y: 450, w: 500, h: 300 }],
  stack: ['plain', 'sys'], shortcuts: ['sys', 'plain'], geo: {}, pinned: [], names: {}, iconSize: 'md', hideIcons: false, pinnedNames: true, autoArrange: true, iconPos: {}, own: 'kept',
};
const store = { read: () => state, write: (s) => { window.STORED = s; }, subscribe: (fn) => { window.PUSH = fn; return () => {}; } };
const Desk = () => (
  <div style="height:100vh">
    <Desktop
      apps={[{ id: 'sys', label: 'System', icon: 'settings', color: '#ff0000', section: 'Host', sectionLabel: 'Rechner' }, { id: 'plain', label: 'Plain', icon: 'info' }]}
      renderApp={(id) => <Page id={id} />}
      store={store}
      title="Demo"
      clock={false}
      showDesktopButton={false}
      tray={<Clock locale="de-DE" firstDay={1} text={{ today: 'Heute', nextMonth: 'Weiter' }} calendar={{ day: new Date(), onDay: (d) => log(`day ${d.getDate()}`), marks: (d) => d.getDate() === 10 }}>under</Clock>}
      text={{ close: 'Schließen', closeHint: (n) => `${n} zu` }}
      appItems={(app, { close }) => [{ label: `Stop ${app.label}`, onClick: close }]}
      onHelp={(id) => log(`help ${id}`)}
      notices={<b id="notice">notice</b>}
    />
  </div>
);

// Pages in files of their own: one that is there, one whose file is gone.
const later = (v, ms) => new Promise((ok, no) => setTimeout(() => (v ? ok(v) : no(new Error('gone'))), ms));
const Here = lazyPage(() => { log('load'); return later({ default: ({ n }) => <p id="here">page {n}</p> }, 60); }, { waiting: <p id="waiting">wait</p> });
const Gone = lazyPage(() => later(null, 10), { waiting: null, failed: (e) => log(`failed ${e.message}`) });
const Pages = () => {
  const [n, setN] = useState(1);
  return <div><button id="other" onClick={() => setN(n + 1)}>other</button><Here key={n} n={n} /><Gone /></div>;
};

// The board: few devices, many, and too narrow for names.
const nv = (n) => Array.from({ length: n }, (_, i) => ({ key: `n${i}`, type: 'Stick', name: `NVMe ${i + 1}`, pills: [{ text: '1 TB' }] }));
const few = { cpu: { type: 'Chip', name: 'CPU', pills: [false, { text: '40 °C' }, { text: '' }] }, memory: { type: 'DDR5', name: 'RAM' }, ports: [{ key: 'p', name: 'eth0', onClick: () => log('port') }] };
window.SHORT = { cpu: shortCpu('13th Gen Intel(R) Core(TM) i5-14400 CPU @ 2.50GHz'), gpu: shortGpu('NVIDIA GeForce RTX 4070'),
  nic: [['Intel Corporation', 'Ethernet Controller 10G X550T'], ['Realtek', 'USB 10/100/1G/2.5G LAN'], ['Realtek Semiconductor Co., Ltd.', 'Device 8127'], ['Mellanox Technologies', 'MT27710 Family [ConnectX-4 Lx]'], ['VMware', 'VMXNET3 Ethernet Controller'], ['Red Hat, Inc.', 'Virtio network device']]
    .map(([vendor, device]) => shortNic({ vendor, device }, 'drv')) };
const Boards = () => (
  <div>
    <div id="few" style="width:700px"><BoardView {...few} nvme={nv(2)} /></div>
    <div id="tall" className="dark:bg-zinc-800" style="width:650px;height:560px;position:relative"><BoardView cpu={{ type: 'Core i5-14400', pills: [{ text: '2.2 GHz' }, { text: '47 °C' }, { text: '16 W' }] }} graphics={[{ key: 'g', type: 'UHD Graphics 730', pills: [{ text: '600 MHz' }] }]} cards={nv(4)} ports={few.ports} memory={{ type: 'DDR5', pills: [{ text: '62 GB' }] }} nvme={nv(2)} drives={nv(3)} /></div>
    <div id="many" style="width:700px"><BoardView {...few} cards={nv(6).map((d) => ({ ...d, key: `c${d.key}` }))} nvme={nv(3)} more={(n) => `+${n}`} onMore={{ cards: () => log('more') }} /></div>
    {[[5, 700], [9, 700], [3, 300], [7, 400], [1, 700]].map(([n, w]) => <div key={n} id={`rows${n}`} style={`width:${w}px`}><TileRows min={160}>{nv(n).map((d) => <b key={d.key}>{d.key}</b>)}{null}</TileRows></div>)}
    {[[5, 700], [2, 700], [2, 300], [1, 700], [0, 700]].map(([n, w]) => <div key={n + w} id={`wired${n}w${w}`} style={`width:${w}px`}><WiredTiles min={200} icon="controller" label="LSI" note={n}>{nv(n).map((d) => <b key={d.key}>{d.key}</b>)}</WiredTiles></div>)}
    <div id="bell"><NoticeBell store="t-bell" onOpen={() => log('bell')} items={[{ id: 'up', tone: 'info', counts: true, text: 'Update there' }, { id: 'a', at: Date.now() - 1000, tone: 'error', text: 'Backup failed', onClick: () => log('went') }, { id: 'b', at: Date.now() - 2000, tone: 'ok', text: 'Machine started' }, { id: 'c', at: Date.now() - 9 * 86400000, tone: 'error', text: 'Long ago' }]} /></div>
    <div id="names">{['nvme0n1', 'nvme0', 'sda', 'sdb2', 'vda'].map((d) => <p key={d}><DeviceName of={deviceNames([{ dev: 'nvme0n1', name: 'Fast  SSD', short: 'nvme0' }, { dev: 'sda', name: 'Big HDD' }, { dev: 'sdb', name: 'Big HDD' }, { dev: 'vda', name: 'unknown' }])(d)} /></p>)}</div>
    <div id="fact">
      <div style="width:460px"><FactTile icon="cpu" caption="Processor" value="Core i5" pills={[{ label: '10 cores' }, false, { label: '16 threads' }]} title="whole" className="w-full" onClick={() => log('fact')} /></div>
      <div style="width:220px"><FactTile icon="hardDrive" wrap value="Samsung SSD 990 PRO" pills={[{ label: 'NVMe' }, { label: '1.8 TB' }]} /></div>
      <div style="width:220px"><FactTile icon="cpu" caption="Board" value="Plain" /></div>
      <div style="width:220px"><FactTile icon="cpu" caption="A caption longer than its room" value="Name" pills={[{ label: '32 GB' }]} /></div>
      <div style="width:180px"><FactTile icon="cpu" caption="Processor" value="Name" pills={[{ label: '10 cores' }, { label: '16 threads' }]} /></div>
      <div style="width:220px"><FactTile icon="cpu" caption="Kernel" value="Name" pills={[]} /></div>
    </div>
    <div id="path" style="width:420px"><PathLine large label="Way" points={[{ id: 'net', icon: 'globe', label: 'Internet', state: 'unknown', says: 'Not checked' }, { id: 'router', icon: 'server', label: 'Router', detail: '10.0.0.1', state: 'ok', line: 'unknown', onClick: () => log('router') }, { id: 'me', icon: 'chip', label: 'This device', state: 'error', self: true, note: '2.5 Gb/s', says: 'No cable' }]} /></div>
    <div id="pathsmall" style="width:300px"><PathLine label="Way" points={[{ id: 'a', icon: 'chip', label: 'A', state: 'ok' }, { id: 'b', icon: 'globe', label: 'B', state: 'warning' }]} /></div>
    <div id="drives"><DrivePicture kind="hdd" state="ok" /><DrivePicture kind="ssd" /><DrivePicture kind="ssd" state="error" width={26} /><DrivePicture kind="hdd" free state="ok" /></div>
    <div id="phone" style="width:300px"><BoardView list {...few} nvme={nv(2)} /></div>
    <div id="state" style="width:860px"><StateCard state="ok" title="Runs" finding={{ text: 'No driver', so: 'Not usable', tone: 'warning' }} actions={<button>Show</button>} rings={[{ key: 'cpu', label: 'CPU', pct: 6, value: '6 %' }, { key: 'disk', label: 'Storage', pct: null, value: '–', onClick: () => log('ring') }]} /></div>
    <div id="section" style="width:340px"><SectionCard title="Network" note="Connected" tone="ok">x</SectionCard></div>
    <div id="dots" style="width:340px">{['run', 'stop'].map((x) => <StateDot key={x} state={x} />)}<StateDot state="busy" says="Starting" /><StateDot state="warn" /><StateDot state="error" /><StateDot state="unknown" /><SectionCard title="Disk" note="Warm" tone="warning">x</SectionCard><SectionCard title="App" dot="run">x</SectionCard></div>
    <div id="statephone" style="width:340px"><StateCard state="unknown" title="Not everything could be read" rings={[1, 2, 3, 4].map((k) => ({ key: k, label: 'Memory', pct: 20, value: '20 %' }))} /></div>
    <div id="statering" style="width:860px"><StateCard state="ok" title="Runs" rings={[{ key: 'a', label: 'Battery', pct: 71.6 }, { key: 'b', label: 'Load', pct: null }, { key: 'c', label: 'Idle', pct: 0 }]} /></div>
    <div id="facts" style="width:560px"><Facts title="Link" items={[['Speed', '2.5 Gb/s'], ['Duplex', 'half', { tone: 'warn' }], ['MTU', ''], ['Fan', false], false]} /></div>
    <div id="spark" style="width:200px"><Spark label="Traffic" series={[{ key: 'rx', values: [1, null, 3, 4] }, { key: 'tx', values: [1] }]} /></div>
    <div id="fans"><FanPicture rpm={1200} /><FanPicture rpm={0} /><FanPicture rpm={null} /></div>
    <div id="thermo"><ThermoPicture celsius={40} /><ThermoPicture celsius={95} state="error" /><ThermoPicture celsius={null} /></div>
    <div id="named" style="width:200px"><CoreBars cores={[0, 1, 2, 3].map((i) => ({ id: i, pct: 40, name: i, value: '40%' }))} /></div>
    <div id="subwrap" style="width:110px"><Figures items={[{ label: 'Power', value: '34 W', sub: 'cores 22 W, graphics 0.4 W' }, { label: 'Clock', value: '1 GHz', sub: 'CPU 1' }]} /></div>
    <div id="largefigs" style="width:500px"><Figures large={1} items={[{ label: 'Load', value: '2%' }, { label: 'Power', value: '34 W' }]} /></div>
    <div id="manyfacts" style="width:560px"><Facts least={150} items={[0, 1, 2, 3].map((i) => [`CPU ${i}`, '2.4 GHz'])} /></div>
    <div id="cores" style="width:340px"><CoreBars label="Threads" cores={[...Array.from({ length: 40 }, (_, i) => ({ id: i, pct: i * 2, kind: 'P-cores' })), { id: 40, off: true, kind: 'E-cores' }]} onClick={(c) => log(`core${c.id}`)} /></div>
    {[[804, 12, 4], [326, 12, 4], [804, 16, 16], [326, 16, 16], [804, 4], [326, 4], [804, 64], [326, 64], [804, 128], [326, 128], [804, 12, 8, 2], [326, 12, 8, 2]].map(([w, ...n]) => (
      <div key={w + n.join()} data-cores={[w, ...n].join('-')} style={{ width: `${w}px`, marginTop: '12px' }}>
        <CoreBars cores={n.flatMap((c, k) => Array.from({ length: c }, (_, i) => ({ id: `${k}.${i}`, pct: (i * 13) % 100, kind: n.length > 1 ? ['P-cores', 'E-cores', 'LP E-cores'][k] : '' })))} />
      </div>
    ))}
    {[[804, 12, 4], [326, 12, 4], [804, 16, 16], [326, 64], [804, 128]].map(([w, ...n]) => (
      <div key={'v' + w + n.join()} data-figures={[w, ...n].join('-')} style={{ width: `${w}px`, marginTop: '12px' }}>
        <CoreBars cores={n.flatMap((c, k) => Array.from({ length: c }, (_, i) => ({ id: `${k}.${i}`, pct: 100, value: '100%', short: '100', sub: '3.84', subShort: '3.8', kind: n.length > 1 ? ['P-cores', 'E-cores'][k] : '' })))} />
      </div>
    ))}
    <div id="figures" style="width:500px"><Figures items={[{ label: 'Load', value: '2%' }, { label: 'Clock', value: '1.50 GHz', sub: 'at most 3.84' }, { label: 'Power', value: null }, false]} /></div>
    <div id="time" style="width:400px"><Timeline items={[{ id: 1, tone: 'ok', text: 'RAID complete', when: 'today' }, null, { id: 2, tone: 'error', text: 'Fan stopped', detail: '0 rpm', onClick: () => log('event') }]} /><Timeline items={[]} empty="Nothing new" /></div>
    <div id="apps" style="width:400px"><AppGrid><AppTile label="Photos" icon="image" hue="#a78bfa" state="ok" says="Running" onClick={() => log('app')} /><AppTile label="Off" state="off" note="Update" noteTone="warning" /><AppTile label="Plain" /></AppGrid></div>
    {[['map', 640], ['mapphone', 330]].map(([id, w]) => (
      <div key={id} id={id} className="@container" style={`width:${w}px`}><WayMap label="Network" columns={[
        [{ id: 'home', icon: 'network', label: 'Home network' }],
        [{ id: 'lan', icon: 'network', label: 'LAN', detail: 'direct, eth0', self: true }, { id: 'nat', icon: 'shield', label: 'NAT', detail: 'through the NAS' }],
        [{ id: 'a', icon: 'disks', hue: '#3b82f6', label: 'Windows 11', detail: '10.0.4.51', onClick: () => log('way') }, { id: 'b', icon: 'disks', label: 'Home Assistant', detail: '10.0.4.52', state: 'warning' }, { id: 'c', icon: 'disks', label: 'Debian Test', detail: 'Off', state: 'off' }],
      ]} links={[{ from: 'home', to: 'lan' }, { from: 'home', to: 'nat' }, { from: 'lan', to: 'a' }, { from: 'lan', to: 'b', state: 'warning' }, { from: 'nat', to: 'c', state: 'off' }, { from: 'nat', to: 'gone' }]} /></div>
    ))}
    {[['waymid', 800], ['waymid2', 450], ['waymid3', 330]].map(([id, w]) => (
      <div key={id} id={id} className="@container" style={`width:${w}px`}><WayMap label="Sources" columns={[
        [{ id: 'chat', icon: 'network', label: 'Chat', detail: '12 saved' }, { id: 'api', icon: 'shield', label: 'API', detail: '3 tokens' }],
        [{ id: 'app', icon: 'network', label: 'Arc AI', self: true, size: 60, state: 'ok' }],
        [{ id: 'gpu', icon: 'disks', label: 'Intel UHD Graphics 730', detail: 'local, private' }, { id: 'net', icon: 'disks', label: 'Online', detail: 'only when chosen' }],
      ]} links={[{ from: 'chat', to: 'app' }, { from: 'api', to: 'app' }, { from: 'app', to: 'gpu' }, { from: 'app', to: 'net' }]} /></div>
    ))}
    <div id="waylong" className="@container" style="width:330px"><WayMap label="Apps" columns={[
      [{ id: 'net', icon: 'network', label: 'Internet' }],
      [{ id: 'app', icon: 'shield', label: 'Nextcloud', self: true }, { id: 'long', icon: 'shield', label: 'Donaudampfschifffahrtsgesellschaft' }],
      [{ id: 'a', icon: 'disks', label: 'photos.example-home.org' }, { id: 'b', icon: 'disks', label: 'Home Assistant', title: 'Open' }],
    ]} links={[{ from: 'net', to: 'app' }, { from: 'app', to: 'a' }]} /></div>
    <div id="secrets" style="width:400px"><Facts items={[['MAC', <Secret value="02:00:00:00:00:01" what="MAC" />]]} /><SecretText text={'Serial Number: ABC123\nHours: 9'} find={/Serial Number: (\S+)/g} /><SecretInput aria-label="Its MAC" value="02:00:00:00:00:02" onInput={() => {}} /></div>
    {[['chipsrow', 520], ['chipstext', 300]].map(([id, w]) => <div key={id} id={id} style={`width:${w}px`}><SectionCard title="Intel Core i5-14400" chips={<Chips joined items={[{ label: '10 Cores' }, { label: '16 Threads' }]} />} actions={<Button size="sm" keepLabel>Control</Button>}>x</SectionCard></div>)}
    <div id="usage" style="width:400px;height:320px;display:flex"><SectionCard title="Memory" fill className="w-full"><UsageFigures label="Memory" total={64} rest="free" items={[{ id: 'used', label: 'Programs', value: 20, text: '20 GB', tone: 'bg-purple-500', large: true }, { id: 'free', label: 'Free', value: 18, text: '18 GB', tone: 'bg-gray-300', large: true }, { id: 'cache', label: 'Cache', value: 26, text: '26 GB', tone: 'bg-purple-800' }, { id: 'total', label: 'Total', text: '64 GB' }]} /></SectionCard></div>
    <div id="shares" style="width:400px"><Shares total={48} items={[{ id: 'a', label: 'Windows 11', value: 8, text: '8 GB' }, { id: 'b', label: 'Debian', value: 4, text: '4 GB' }, { id: 'c', label: 'Off', value: 0, text: '0' }]} rest={{ label: 'Free', text: '36 GB' }} /></div>
    <div id="machines" className="flex">{['run', 'off', 'pause', 'error', 'busy'].map((s) => <MachinePicture key={s} state={s} os="windows" width={120} />)}<MachinePicture state="run" os="linux" width={120} /><CardPicture width={140} /><CardPicture fans={1} width={140} /><ChipPicture width={100} /></div>
    <div id="look" style="width:420px"><LookPage><NotRead title="No answer" error="Timed out" retry={() => log('retry')} /><SwitchTile icon="bell" label="Mail" note="On" checked onChange={(v) => log(`mail ${v}`)} /><ThingRow icon="disks" label="disk.qcow2" note="32 GB" actions={<Button size="sm">Expand</Button>} /><CanList items={[{ ok: true, label: 'H.264', note: 'TV, phone', word: 'GPU' }, { ok: false, label: 'AV1', word: 'CPU, slower' }, { ok: null, label: "HEVC" }]} /></LookPage></div>
    <div id="narrow" style="width:300px;height:300px;position:relative"><BoardView {...few} nvme={nv(2)} /></div>
  </div>
);

// Steps, cards, drives and the capacity bar.
const LV = ['sehr schnell', 'schnell', 'normal', 'langsamer', 'langsam'];
const StepsDemo = () => {
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [fs, setFs] = useState('ext4');
  const [raid, setRaid] = useState('r5');
  const [many, setMany] = useState(['a']);
  const danger = !q.get('safe');
  const steps = [{ id: 'a', label: 'Name & Dateisystem', problem: name ? '' : 'Ein Name fehlt.' }, { id: 'b', label: 'Laufwerke & Schutz' }, { id: 'c', label: 'Optionen' }, { id: 'd', label: 'Prüfen' }];
  return (
    <div>
      <StepDialog {...(q.get('back') ? { onBack: () => log('back'), brief: true, still: true } : {})} {...(q.get('end') ? { finished: true, footer: <Button onClick={() => log('end')}>Fertig</Button> } : {})} isOpen={open} onClose={() => { log('close'); setOpen(false); }} title="Volume anlegen" steps={steps} step={step} onStep={setStep}
        finishLabel="Löschen und anlegen" finishVariant={danger ? 'danger' : 'primary'} onFinish={() => { log('finish'); return new Promise((r) => { window.settle = r; }); }}
        words={{ next: 'Weiter', back: 'Zurück', cancel: 'Abbrechen', close: 'Schließen', count: (n, t) => `${n} von ${t}` }}
        info={step === 1 && <CapacityBar label="Platz" parts={[{ label: 'Nutzbar', value: 2, text: '2 TB', tone: 'use' }, { label: 'Schutz', value: 1, text: '1 TB', tone: 'safe' }, { label: 'Ungenutzt', value: 0, text: '0', tone: 'idle' }]} />}>
        {step === 0 && <div className="space-y-4">
          <input id="name" value={name} onInput={(e) => setName(e.currentTarget.value)} />
          <ChoiceGroup label="Dateisystem" note="fest" value={fs} onChange={setFs} min={210}>
            {['ext4', 'xfs', 'btrfs', 'zfs'].map((x, i) => <ChoiceCard key={x} value={x} title={x} text="Ein Satz" picture={<Drawing name={DRAWINGS[i]} />} badge={!i && 'Empfohlen'}
              facts={[{ label: 'Tempo', value: <Levels words={LV} items={[{ label: 'Lesen', level: 1 }, { label: 'Schreiben', level: -2 }]} /> }, { label: 'Snapshots', value: 'Ja', tone: 'good' }]} pros={['gut']} cons={['teuer']} />)}
          </ChoiceGroup>
          <LevelLegend words={LV} lead="Verglichen" />
        </div>}
        {step === 1 && <div className="space-y-4">
          <ChoiceGroup label="Schutz" value={raid} onChange={setRaid}>
            <ChoiceCard row value="r5" title="RAID 5" picture={<DriveRow drives={3} parity={1} />} facts={[{ label: 'Nutzbar', value: '2 TB', width: '4.5rem' }]} />
            <ChoiceCard row value="r6" title="RAID 6" picture={<DriveRow drives={4} parity={2} />} disabled reason="Mindestens 4 Laufwerke" facts={[{ label: 'Nutzbar', value: '-', width: '4.5rem' }]} />
            <ChoiceCard row value="r0" title="RAID 0" picture={<DriveRow drives={4} />} />
            <ChoiceCard row value="lin" title="Aneinandergehängt" picture={<DriveRow drives={10} how="chain" max={4} />} />
          </ChoiceGroup>
          <ChoiceGroup multiple label="Mehrere" value={many} onChange={setMany}><ChoiceCard value="a" title="A" /><ChoiceCard value="b" title="B" /></ChoiceGroup>
          <span id="many">{many.join()}</span>
        </div>}
        {step === 2 && <textarea id="area" />}
        {step === 3 && <ReviewList onEdit={setStep} rows={[{ label: 'Name', value: name, step: 0 }, { label: 'Schutz', value: raid, step: 1 }]} />}
      </StepDialog>
      <div id="path" style="width:320px"><div id="tiles" style={{ width: 318 }}><DriveTiles label="Platten">{['ok', 'error', 'unknown', 'warning'].map((x) => <DriveTile key={x} kind={x === 'ok' ? 'ssd' : 'hdd'} state={x} name={x} says={x} lines={['8 TB']} onClick={() => {}} />)}</DriveTiles></div>
            <PathLine label="Weg" points={[{ id: 'a', icon: 'server', label: 'Ignis', state: 'ok', says: 'Kabel da' }, { id: 'b', icon: 'wifi', label: 'Router', detail: '10.0.0.1', state: 'error', says: 'antwortet nicht' }, { id: 'c', icon: 'globe', label: 'Internet', state: 'unknown', says: 'nicht geprüft' }]} /></div>
      <div id="empty"><Empty picture={<Drawing name="drive" />} title="Noch kein Volume" action={<Button>Anlegen</Button>}>Ein Satz.</Empty></div>
      <div id="draw">{DRAWINGS.map((d) => <Drawing key={d} name={d} />)}</div>
    </div>
  );
};

// Cards beside one that needs `need` px: a list, a thing drawn larger, two ways.
const Fill = () => {
  const [need, setNeed] = useState(300);
  const [n, setN] = useState(12);
  const [shown, setShown] = useState('');
  window.FILL = (px, c) => { setNeed(px); setN(c); };
  return (
    <div id="fill" style="display:grid;grid-template-columns:repeat(5,1fr);width:1250px">
      <div style={{ height: need + 'px' }} />
      <section id="filllist" className="flex flex-col" data-shown={shown}>
        <FillList min={2} tile={100} onShown={(a, b) => setShown(a + '/' + b)}>
          {Array.from({ length: n }, (_, i) => <div key={i} data-item data-full={i === 0 ? '' : undefined} style="min-height:40px">{i}</div>)}
        </FillList>
      </section>
      <section id="fillturn" className="flex flex-col"><FillBox most={100}>{(extra) => <div data-extra={extra} style={{ height: (extra > 20 ? 150 : 50) + extra + 'px' }} />}</FillBox></section>
      <section id="fillbox" className="flex flex-col"><FillBox most={100}>{(extra) => <div data-extra={extra} style={{ height: 50 + extra + 'px' }} />}</FillBox></section>
      <section id="fillpick" className="flex flex-col"><FillPick ways={[200, 80].map((px) => <div key={px} data-way={px} style={{ height: px + 'px' }}>{px}</div>)} /></section>
    </div>
  );
};

const FILES = [
  { key: '/v/b.iso', path: '/v/b.iso', name: 'b.iso', kind: 'iso', size: 5e9, mtime: 1000, users: [{ name: 'Windows', running: true }] },
  { key: '/v/a.qcow2', path: '/v/a.qcow2', name: 'a.qcow2', kind: 'disk', size: 9e9, mtime: 2000, users: [], badge: 'qcow2' },
  { key: '/v/z', path: '/v/z', name: 'z', dir: true, kind: 'folder' },
];
const FilesDemo = () => {
  const [marked, setMarked] = useState(new Set());
  const [at, setAt] = useState('/v/iso');
  return (
    <div className="@container" style={{ width: q.get('w') || '1200px' }}>
      <div className="grid gap-3 grid-cols-[minmax(0,1fr)] @4xl:grid-cols-[16.5rem_minmax(0,1fr)] items-start">
        <PlaceList path={at} onGo={setAt} folders={async (p) => [{ path: `${p}/sub`, label: 'sub' }]}
          sections={[{ id: 'own', label: 'Own', add: { label: 'Another folder', run: () => log('add') }, rows: [{ path: '/v', label: 'Volume', tree: true, pct: 90 }, { path: '/v/iso', label: 'Discs', sub: 'two' }] }]} />
        <FileView columns="users" rows={FILES} selected={marked} onSelect={setMarked} onOpen={(r) => { if (!r.dir) return false; log(`open ${r.name}`); return true; }}
          menuOf={(list) => [{ label: 'Delete', icon: 'trash', key: 'Delete', main: true, danger: true, onClick: () => log(`delete ${list.map((r) => r.name).join('+')}`) }]}
          address={<PathBar path={at} parent={null} crumbs={[{ label: 'Volume', path: '/v' }, { label: 'iso', path: '/v/iso' }]} onNavigate={setAt} filter="" onFilter={() => {}} />} />
      </div>
    </div>
  );
};

render(q.get('view') === 'files' ? <FilesDemo /> : q.get('view') === 'fill' ? <Fill /> : q.get('view') === 'steps' ? <StepsDemo /> : q.get('view') === 'board' ? <Boards /> : q.get('view') === 'pages' ? <Pages /> : q.get('view') === 'desktop' ? <Desk /> : <Controls />, document.getElementById('app'));
