import { h, render } from 'preact';
import { useState } from 'preact/hooks';
import {
  ColumnsShell, GroupedList, ItemList, DetailTop, ActionRow, UsageRings, stateEdge, useColumns,
} from '../src/columns';
import { applyAccent, applyDark, applyMenu } from '../src/theme';

// The columns layout with made-up machines, for test/columns.test.mjs:
// ?side=1 adds the sections column, ?named=1 says the app's header names
// the list, ?dark=1 the dark look, ?menu=one|corner|simple the menu's look,
// ?state=1 a status corner on a section.
const q = new URLSearchParams(location.search);
applyAccent('blue');
applyDark(q.get('dark') === '1');
if (q.get('menu')) applyMenu(q.get('menu'));
window.applyMenu = applyMenu;

const VMS = [
  { id: 'dsm', name: 'DSM 7.3', sub: '4 CPU · 8 GB · 64 GB disks', dot: 'run', cpu: 23, mem: 61 },
  { id: 'win', name: 'Windows 11', sub: '8 CPU · 16 GB · 256 GB disks', dot: 'stop' },
  { id: 'deb', name: 'Debian', sub: '2 CPU · 2 GB · 32 GB disks', dot: 'pause' },
  { id: 'bad', name: 'Broken', sub: '1 CPU · 1 GB', dot: 'error' },
  { id: 'new', name: 'Just started', sub: '2 CPU · 2 GB', dot: 'run', cpu: null, mem: 30 },
];

const Detail = ({ vm }) => {
  const cols = useColumns();
  return (
    <div>
      <DetailTop tabs={<span id="tabs">Overview | History</span>} end={<button type="button">?</button>} />
      <div id="card" className={stateEdge(vm.dot)} style="margin:12px 0;padding:16px;border-radius:16px;background:#fff">
        <h3 style="margin:0">{vm.name}</h3>
      </div>
      <ActionRow>
        <button type="button">{cols && cols.narrow ? 'S' : 'Start'}</button>
        <button type="button">Edit</button>
      </ActionRow>
    </div>
  );
};

// The list as a component of its own, inside the shell: it asks for the
// content itself on a pick, as an app may, besides the row doing it.
const MachineList = ({ view, sel, setView, setSel }) => {
  const cols = useColumns();
  return (
    <ItemList
      title="Arc VMM"
      tone="red"
      all={{ label: 'All machines', icon: 'server', count: String(VMS.length), selected: view === 'machines' && !sel, onPick: () => { setView('machines'); setSel(''); } }}
      rows={VMS.map((v) => ({ ...v, end: v.dot === 'run' ? <UsageRings running cpu={v.cpu} mem={v.mem} /> : null }))}
      selected={view === 'machines' ? sel : ''}
      onPick={(id) => { setView('machines'); setSel(id); if (cols) cols.show('main'); }}
      views={[{ label: 'Manage', tone: 'blue', items: [
        { id: 'storage', label: 'Storage', icon: 'hardDrive', hue: 'amber', selected: view === 'storage', onPick: () => { setView('storage'); setSel(''); } },
        { id: 'network', label: 'Network', icon: 'network', hue: 'green', status: '2', selected: view === 'network', onPick: () => { setView('network'); setSel(''); } },
      ] }]}
    />
  );
};

const App = () => {
  const [sel, setSel] = useState('');
  const [view, setView] = useState('machines');
  const [sec, setSec] = useState('vmm');
  const side = q.get('side') === '1' ? (
    <GroupedList
      groups={[{ tone: 'yellow', items: [
        { id: 'vmm', label: 'Virtual Machines', icon: 'server', hue: 'blue' },
        { id: 'ctr', label: 'Containers', icon: 'package', hue: 'green', state: q.get('state') === '1' ? 'warn' : undefined },
      ] }]}
      value={sec}
      onPick={(id) => setSec(id)}
      next="list"
    />
  ) : null;
  const list = <MachineList view={view} sel={sel} setView={setView} setSel={setSel} />;
  const vm = VMS.find((v) => v.id === sel);
  return (
    <div style="height:100vh;display:flex">
      <ColumnsShell side={side} list={list} sideTitle="Apps" listTitle="Arc VMM" named={q.get('named') === '1'}>
        <div id="content">{vm ? <Detail vm={vm} /> : <h1 id="page">{view}</h1>}</div>
      </ColumnsShell>
    </div>
  );
};

render(<App />, document.getElementById('app'));
