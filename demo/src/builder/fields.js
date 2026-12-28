// What the elements' definitions share (blocks.js, parts.jsx): the inspector's
// fields, lists written one a line, reading from the server and the status
// corner.

export const text = (key, label, extra) => ({ key, label, type: 'text', ...extra });
export const area = (key, label, extra) => ({ key, label, type: 'textarea', ...extra });
export const choose = (key, label, options, extra) => ({ key, label, type: 'select', options, ...extra });
export const toggle = (key, label, extra) => ({ key, label, type: 'toggle', ...extra });
export const icon = (key = 'icon', label = 'Icon', extra) => ({ key, label, type: 'icon', ...extra });

export const lines = (s) => String(s || '').split('\n').map((l) => l.trim()).filter(Boolean);

// "value | Label" or just "Label" (the value is the label then).
export const options = (s) => lines(s).map((l) => {
  const [value, label] = l.split('|').map((x) => x.trim());
  return { value, label: label || value };
});

// What a block reads from the server, for figures, text and tables.
export const readFields = (fieldHint, fieldPlaceholder, sourcePlaceholder = '/api/stats') => [
  text('source', 'Read from', {
    group: 'backend',
    placeholder: sourcePlaceholder,
    hint: 'An address that answers with JSON, read each time the page is shown. Leave it empty to keep the text above.',
  }),
  text('field', 'Field of the answer', { group: 'backend', placeholder: fieldPlaceholder, hint: fieldHint, show: (p) => p.source }),
  choose('refresh', 'Read it again', [
    ['', 'No, once per visit'], ['5', 'Every 5 seconds'], ['30', 'Every 30 seconds'], ['60', 'Every minute'], ['300', 'Every 5 minutes'],
  ], { group: 'backend', show: (p) => p.source }),
];
export const readAttrs = (p) => ({
  'data-source': p.source || null,
  'data-field': (p.source && p.field) || null,
  'data-refresh': (p.source && p.refresh) || null,
});

// The status corner on a card, a figure or a fact (data-oui-state): fixed, or
// a word the server answers with, which the file's script turns into a
// colour (STATES in runtime.js).
export const STATE_CHOICES = [
  ['', 'None'], ['ok', 'Green (runs, protects)'], ['warn', 'Amber (needs a look)'], ['error', 'Red (failed)'],
  ['busy', 'Blue, breathing (busy)'], ['stop', 'Grey (stopped)'], ['server', 'From the server'],
];
export const stateFields = (sourcePlaceholder = '/api/status') => [
  choose('state', 'Status corner', STATE_CHOICES, {
    hint: 'A coloured line in the upper-left corner. Green and grey are for something that runs or protects; a reading that is fine gets none, so it only ever turns amber or red.',
  }),
  text('stateSource', 'Status from', {
    group: 'backend',
    placeholder: sourcePlaceholder,
    show: (p) => p.state === 'server',
    hint: 'An address that answers with JSON. Words like running, paused, failed, starting or stopped colour the corner; anything else shows none.',
  }),
  text('stateField', 'Field of the status', { group: 'backend', placeholder: 'state', show: (p) => p.state === 'server' && p.stateSource }),
  choose('stateRefresh', 'Read the status again', [
    ['', 'No, once per visit'], ['5', 'Every 5 seconds'], ['30', 'Every 30 seconds'], ['60', 'Every minute'], ['300', 'Every 5 minutes'],
  ], { group: 'backend', show: (p) => p.state === 'server' && p.stateSource }),
];
export const stateAttrs = (p) => (p.state === 'server'
  ? {
    'data-oui-state': '',
    'data-state-source': p.stateSource || null,
    'data-state-field': (p.stateSource && p.stateField) || null,
    'data-state-refresh': (p.stateSource && p.stateRefresh) || null,
  }
  : { 'data-oui-state': p.state || null });

// What goes in a row of buttons: a header's, a card's title row.
export const ROW_SLOTS = ['button', 'badge', 'segmented', 'menu', 'bell'];
