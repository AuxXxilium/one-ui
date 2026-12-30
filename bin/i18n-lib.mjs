// What bin/i18n.mjs reads out of an app's source: the keys it uses, the texts
// that are not translated yet, and how such a text is wrapped. Needs
// @babel/parser, which every app has with its build; it is taken from there.
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const parser = () => {
  for (const from of [join(process.cwd(), 'package.json'), import.meta.url]) {
    try { return createRequire(from)('@babel/parser'); } catch (e) { /* the next place */ }
  }
  throw new Error('@babel/parser is not here: run npm ci first, and start this in the folder of package.json.');
};
let babel = null;
export const parse = (code) => {
  babel = babel || parser();
  return babel.parse(code, { sourceType: 'module', errorRecovery: true, plugins: ['jsx'] }).program;
};

export const sources = (dir, skip = []) => {
  if (!statSync(dir).isDirectory()) return [dir];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (skip.some((s) => resolve(s) === resolve(p)) || e.name === 'node_modules') return [];
    return e.isDirectory() ? sources(p, skip) : /\.(jsx?|mjs)$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : [];
  });
};

const kids = (n) => Object.keys(n).filter((k) => !['loc', 'leadingComments', 'trailingComments', 'innerComments', 'extra'].includes(k))
  .flatMap((k) => (Array.isArray(n[k]) ? n[k] : [n[k]]).filter((x) => x && typeof x.type === 'string').map((x) => [k, x]));
export const walk = (node, visit, up = []) => {
  if (visit(node, up) === false) return;
  const next = [...up, node];
  for (const [k, c] of kids(node)) { c.slot = k; walk(c, visit, next); }
};

const isStr = (n) => n && n.type === 'StringLiteral';
const calleeName = (n) => (n.type === 'Identifier' ? n.name : n.type === 'MemberExpression' && !n.computed ? n.property.name : '');

// The names t, tn and tk have in a file, which may import them as others.
const namesIn = (ast) => {
  const m = { t: 't', tn: 'tn', tk: 'tk' };
  for (const s of ast.body) {
    if (s.type === 'ImportDeclaration' && /i18n/.test(s.source.value)) {
      for (const x of s.specifiers) if (x.imported && ['t', 'tn', 'tk'].includes(x.imported.name)) m[x.local.name] = x.imported.name;
    }
  }
  return m;
};

// Every string a value can be: both sides of a ?:, of || and &&.
const endsOf = (n) => {
  if (!n) return [];
  if (n.type === 'ConditionalExpression') return [...endsOf(n.consequent), ...endsOf(n.alternate)];
  if (n.type === 'LogicalExpression') return [...endsOf(n.left), ...endsOf(n.right)];
  if (n.type === 'ParenthesizedExpression') return endsOf(n.expression);
  return [n];
};

// { keys: [{ key, line }], plurals: [{ one, other, line }], problems: [{ line, text }] }
export const readKeys = (code) => {
  const ast = parse(code);
  const names = namesIn(ast);
  const keys = [], plurals = [], problems = [];
  const imported = ast.body.some((s) => s.type === 'ImportDeclaration' && s.specifiers.some((x) => x.local.name === 't' && /i18n/.test(s.source.value)));
  const bind = (id, up) => {
    if (imported && id && id.type === 'Identifier' && id.name === 't') problems.push({ line: id.loc.start.line, text: 'a local variable called t hides the imported t()' });
    void up;
  };
  walk(ast, (n, up) => {
    if (n.type === 'VariableDeclarator') bind(n.id, up);
    if (/Function/.test(n.type)) for (const p of n.params) bind(p.type === 'AssignmentPattern' ? p.left : p, up);
    if (n.type === 'BinaryExpression' && /^[!=]==?$/.test(n.operator)) {
      for (const s of [n.left, n.right]) if (s.type === 'CallExpression' && s.callee.type === 'Identifier' && ['t', 'tn'].includes(names[s.callee.name])) problems.push({ line: n.loc.start.line, text: 'compares a translated text' });
    }
    if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || !Object.hasOwn(names, n.callee.name)) return;
    const what = names[n.callee.name], line = n.loc.start.line;
    if (what !== 'tk' && !up.some((p) => /Function|ClassBody/.test(p.type))) problems.push({ line, text: `${n.callee.name}() at load, before there is a language: tk() here and t() where it is shown, or make it a function` });
    if (what === 'tn') {
      const [, one, other] = n.arguments;
      if (!isStr(one) || !isStr(other)) { if (one) problems.push({ line, text: 'tn() needs its two forms as plain strings' }); return; }
      plurals.push({ one: one.value, other: other.value, line });
      return;
    }
    for (const a of endsOf(n.arguments[0])) {
      if (isStr(a)) keys.push({ key: a.value, line });
      else if (a.type === 'TemplateLiteral') { if (a.expressions.length) problems.push({ line, text: 'a `${}` inside t(): use {placeholders}' }); else keys.push({ key: a.quasis[0].value.cooked, line }); }
      else if (a.type === 'BinaryExpression') problems.push({ line, text: 'a text put together with + inside t()' });
    }
  });
  return { keys, plurals, problems };
};

// ---- texts that are not translated

const UI_ATTR = /^(title|label|aria-label|ariaLabel|aria-description|aria-valuetext|placeholder|alt|note|text|sub|subtitle|detail|hint|help|tip|message|empty|reason|caption|heading|description|header|footer|word|badge|prefix|suffix|summary|what|kinds|unit|error|finding|so|warning|info|ok)$|(Label|Title|Text|Hint|Note|Message|Word|Placeholder|Tip)$/;
const UI_KEY = UI_ATTR;
// What holds such texts in a list: rows of [name, value], lines of a dialog.
const LISTS = /^(items|rows|facts|options|lines|steps|points|columns|list)$/;
const DEAD_ATTR = /^(class|className|style|d|viewBox|src|href|id|key|icon|variant|tone|type|name|role|rel|target|value|size|fill|stroke|points|transform|state|hue|mark|slot|htmlFor|for|align|autoComplete|inputMode|pattern|accept|lang|data-.*|aria-(live|haspopup|controls|current|labelledby|describedby|hidden|expanded|pressed|orientation|autocomplete))$|(Class|ClassName|Key|Icon|Id|Url)$/;
const SAY = /^(toast|setError|setErr|setNotice|setMessage|setMsg|setStatus|setInfo|setWarning|setNote|notify|alert|confirm|fail|say|showError|showToast|flash|warn|announce)$/;
const QUIET = /^(log|debug|info|warn|error|getItem|setItem|removeItem|querySelector|querySelectorAll|closest|matches|getElementById|addEventListener|removeEventListener|createElement|setAttribute|getAttribute|removeAttribute|hasAttribute|startsWith|endsWith|includes|indexOf|lastIndexOf|split|test|match|replace|replaceAll|has|get|append|set|require|getPropertyValue|setProperty|matchMedia|postMessage|execCommand|localeCompare|dispatchEvent|toLocaleString|toLocaleDateString|toLocaleTimeString|encodeURIComponent|add|remove|toggle|contains|definePlugin|import)$/;
const letters = (s) => (s.match(/\p{L}/gu) || []).length;
const classy = (s) => { const w = s.trim().split(/\s+/); return w.every((x) => /^[a-z0-9:[\]\-_/.%!()@&>*,#'"=+~|]+$/.test(x)) && w.filter((x) => /[-:[\]]/.test(x) || /^(flex|grid|block|inline|hidden|truncate|relative|absolute|fixed|sticky|uppercase|underline|italic|border|rounded|shadow)$/.test(x)).length > w.length / 2; };
const CODES = /^(ok|on|off|warn|warning|error|err|info|success|danger|busy|run|stop|start|close|back|late|idle|quiet|auto|self|primary|secondary|outline|ghost|button|submit|left|right|center|top|bottom|true|false|null|get|post|main|base|all|unavailable|unsupported|check|cancel|failed|crashed|partial|light|dark)$/;
// A text for people, as far as its looks say. sure: it stands where texts are
// shown, so one word is enough.
const looksText = (s, sure, keep) => {
  const x = String(s).trim();
  if (letters(x) < 2 || keep.has(x)) return false;
  if (/^([\w-]+\([^ ]|\((min|max|prefers|pointer|hover)-?|https?:|\/|\.\/|\.\.\/|#|data:|var\(|rgb|--)/.test(x) || /^[\w.-]+\.(js|jsx|json|cgi|png|svg|css|html|sh|log|conf|img|iso)$/i.test(x)) return false;
  if (/^[A-Z0-9][A-Z0-9 .,/+\-_:()&]*$/.test(x)) return false; // CPU, H.264, SHA-256
  if (/^[^\s]*[_/\\=@<>][^\s]*$/.test(x) || /^[a-z]+[A-Z]\w*$/.test(x) || /^[\w-]+(\.[\w-]+)+$/.test(x)) return false;
  if (/^(docker|sudo|curl|apt|npm|git|synopkg) \S+ -/.test(x)) return false;
  if (/\[[\w-]+([~|^$*]?=|\])/.test(x)) return false; // a selector
  if (classy(x) && (sure !== 'child' || /-\d|:/.test(x))) return false;
  if (sure === 'child') return true;
  // One word in small letters is as often a code (warning, close) as a word.
  if (/^\p{Ll}+$/u.test(x)) return !CODES.test(x) && (sure === 'word' ? true : sure ? 'maybe' : false);
  if (sure) return true;
  // Three words that begin like a sentence are one, wherever they stand.
  if (/^["“]?\p{Lu}/u.test(x) && x.split(/\s+/).filter((w) => /\p{Ll}/u.test(w)).length > 2) return true;
  return /\p{L}{2,}[,.…:;)’']* \(?\p{L}{2,}/u.test(x) && /^[\p{L}"“(]/u.test(x) ? true : /^\p{Lu}\p{Ll}{2,}…?$/u.test(x) ? 'maybe' : false;
};

// One line of JSX text as it is shown: every line trimmed, the breaks a space.
const jsxText = (raw) => {
  const lines = raw.split(/\r\n|\n|\r/);
  return lines.map((l, i) => {
    let x = l.replace(/\t/g, ' ');
    if (i > 0) x = x.replace(/^ +/, '');
    if (i < lines.length - 1) x = x.replace(/ +$/, '');
    return x;
  }).filter((x, i, a) => x || a.length === 1).join(' ');
};

// Every text of a file that no t() has: [{ node, line, text, sure, how }],
// how: 'jsx' (a run of an element's children), 'attr' (a plain attribute) or
// 'expr' (an expression).
export const findTexts = (code, { keep = [] } = {}) => {
  const ast = parse(code);
  const names = namesIn(ast);
  const kept = new Set(keep);
  const found = [];
  const add = (node, text, sure, how, extra) => found.push({ node, line: (node.loc || extra.first.loc).start.line, text, sure, how, ...extra });
  const place = (up) => {
    // Where a string stands, from the inside out: true sure, false never.
    for (let i = up.length - 1; i >= 0; i -= 1) {
      const p = up[i], child = up[i + 1];
      if (p.type === 'JSXAttribute') { const a = p.name.name.name || p.name.name; return UI_ATTR.test(a) ? 'word' : LISTS.test(a) ? true : DEAD_ATTR.test(a) ? false : null; }
      if (p.type === 'JSXExpressionContainer' && up[i - 1] && up[i - 1].type === 'JSXElement') return 'child';
      if (p.type === 'ObjectProperty') { if (child && child.slot === 'key') return false; const k = p.key.name || p.key.value; return UI_KEY.test(k) ? 'word' : LISTS.test(k) ? true : DEAD_ATTR.test(k) || /^(method|kind|mode|action|view|tab|page|align|op|cmd|api|format|codec|lvl)$/.test(k) ? false : null; }
      if (p.type === 'CallExpression' || p.type === 'NewExpression') {
        const c = calleeName(p.callee);
        if (p.type === 'NewExpression' && c === 'Error') return true;
        if (child && child.slot === 'callee') continue;
        if (SAY.test(c) && p.callee.type === 'Identifier') return true;
        if (QUIET.test(c)) return false;
        if (c === 'filter' || c === 'join' || c === 'concat' || c === 'map') continue;
        return null;
      }
      if (p.type === 'BinaryExpression' && p.operator !== '+') return false;
      if (p.type === 'MemberExpression' && p.computed && child && child.slot === 'property') return false;
      // ['failed', 'cancelled'].includes(state): codes, not words.
      if (p.type === 'MemberExpression' && child && child.slot === 'object' && /^(includes|indexOf|some|every|find|has)$/.test(p.property.name || '')) return false;
      if (['SwitchCase', 'ImportDeclaration', 'ExportNamedDeclaration', 'ExportAllDeclaration', 'ImportExpression', 'Directive', 'TaggedTemplateExpression'].includes(p.type)) return p.type === 'SwitchCase' && child && child.slot === 'consequent' ? null : p.type === 'ExportNamedDeclaration' && child && child.slot === 'declaration' ? null : false;
      if (p.type === 'ConditionalExpression' && child && child.slot === 'test') return false;
      if (p.type === 'AssignmentPattern') { const k = p.left.name || ''; return UI_KEY.test(k) ? true : DEAD_ATTR.test(k) ? false : null; }
      if (p.type === 'VariableDeclarator') { const k = p.id.name || ''; return /^(title|label|note|message|text|hint|heading|subtitle|says?|word)$/i.test(k) ? true : /(class|cls|style|url|path|key|css|sql|yaml|compose|script|cmd|regex)/i.test(k) ? false : null; }
      if (/Function|Statement|Class/.test(p.type)) return null;
    }
    return null;
  };
  const inT = (up) => up.some((p) => p.type === 'CallExpression' && p.callee.type === 'Identifier' && Object.hasOwn(names, p.callee.name));
  walk(ast, (n, up) => {
    if (n.type === 'ImportDeclaration') return false;
    if (n.type === 'JSXElement' || n.type === 'JSXFragment') {
      // Children from the first text to the last are one sentence.
      const tag = n.openingElement && (n.openingElement.name.name || '');
      if (['code', 'pre', 'kbd', 'script', 'style', 'Code', 'C'].includes(tag)) return undefined;
      const real = n.children.map((c) => (c.type === 'JSXText' ? { c, s: jsxText(c.value) } : { c }));
      // Punctuation alone (", ", " · ") is no text and holds nothing together.
      const at = real.map((x, i) => (x.s && letters(x.s) >= 2 && !kept.has(x.s.trim()) ? i : -1)).filter((i) => i >= 0);
      if (at.length) {
        let a = at[0], b = at[at.length - 1];
        const value = (x) => x.c.type === 'JSXExpressionContainer' && x.c.expression.type !== 'JSXEmptyExpression' && !['ConditionalExpression', 'LogicalExpression'].includes(x.c.expression.type) && x.c.expression.type !== 'StringLiteral';
        // <code>x</code> beside a text is a word of the sentence.
        const inline = (x) => x.c.type === 'JSXElement' && /^(a|b|strong|em|i|u|code|kbd|small|sub|sup|mark|C|Code|Link|Mono)$/.test(x.c.openingElement.name.name || '');
        const near = (x) => x && ((x.s && x.s.trim()) || value(x) || inline(x));
        while (a > 0 && near(real[a - 1])) a -= 1;
        while (b < real.length - 1 && near(real[b + 1])) b += 1;
        const run = real.slice(a, b + 1);
        add({ loc: run[0].c.loc, type: 'Run' }, run.map((x) => (x.s !== undefined ? x.s : '{…}')).join('').trim(), true, 'jsx', { run, first: run[0].c });
      }
      return undefined;
    }
    if (n.type === 'JSXAttribute' && isStr(n.value)) {
      const a = n.name.name.name || n.name.name;
      if (UI_ATTR.test(a) && looksText(n.value.value, true, kept)) add(n.value, n.value.value, true, 'attr');
      return false;
    }
    if (n.type !== 'StringLiteral' && n.type !== 'TemplateLiteral') return undefined;
    if (inT(up)) return undefined;
    const p = up[up.length - 1];
    if (p && (p.type === 'Directive' || (p.type === 'ObjectProperty' && n.slot === 'key'))) return undefined;
    const said = n.type === 'StringLiteral' ? n.value : n.quasis.map((q) => q.value.cooked).join(' {} ');
    const w = place([...up, n]);
    if (w === false) return undefined;
    const looks = looksText(n.type === 'StringLiteral' ? said : said.replace(/\{\}/g, ' ').replace(/\s+/g, ' '), w, kept);
    if (!looks) return undefined;
    // A second argument that is a noun: plural(n, 'file').
    if (p && p.type === 'CallExpression' && /^plural/.test(calleeName(p.callee))) return undefined;
    add(n, n.type === 'StringLiteral' ? said : n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? '{…}' : '')).join(''), looks === true, 'expr', { up });
    return undefined;
  });
  return { ast, found };
};

// ---- wrapping them

export const quote = (s) => (s.includes("'") && !s.includes('"') ? `"${s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n')}"` : `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`);

const nameFor = (e, used) => {
  let n = '';
  if (e.type === 'Identifier') n = e.name;
  else if (e.type === 'MemberExpression' && !e.computed) n = e.property.name === 'length' ? 'n' : e.property.name;
  else if (e.type === 'CallExpression') n = calleeName(e.callee).replace(/^(format|get|to|fmt)(?=[A-Z])/, '').replace(/Of$/, '').replace(/^./, (c) => c.toLowerCase());
  else if (e.type === 'JSXElement') n = (e.openingElement.name.name || 'x').toLowerCase();
  if (!/^[a-zA-Z]\w*$/.test(n) || n.length > 16) n = 'x';
  let out = n;
  for (let i = 2; used.has(out); i += 1) out = `${n}${i}`;
  used.add(out);
  return out;
};
const wordy = (e, code) => { let w = false; walk(e, (n) => { if ((n.type === 'ConditionalExpression' && [n.consequent, n.alternate].some((x) => (isStr(x) && /^\p{L}+$/u.test(x.value)) || (x.type === 'TemplateLiteral' && x.quasis.some((q) => letters(q.value.cooked) > 1)))) || (isStr(n) && looksText(n.value, true, new Set())) || n.type === 'JSXText') w = true; }); void code; return w; };
const countish = (e) => (e.type === 'MemberExpression' && e.property.name === 'length') || /^(n|count|num|total|left|days|hours|minutes|seconds)$/.test(e.name || (e.property && e.property.name) || '');

// The file with its texts wrapped: { code, done: [...], open: [{ line, text, why }] }.
// open: what needs a person, with the reason.
export const wrap = (code, { keep = [], maybe = false } = {}) => {
  const { ast, found } = findTexts(code, { keep });
  const edits = [], done = [], open = [];
  const uses = new Set();
  const src = (a, b) => {
    // The source between two places, with the edits already made inside it.
    let out = '', at = a;
    for (const e of edits.filter((x) => x.start >= a && x.end <= b).sort((x, y) => x.start - y.start)) { if (e.start < at) continue; out += code.slice(at, e.start) + e.text; at = e.end; }
    return out + code.slice(at, b);
  };
  const put = (start, end, text, f, note) => { for (let i = edits.length - 1; i >= 0; i -= 1) if (edits[i].start >= start && edits[i].end <= end) edits.splice(i, 1); edits.push({ start, end, text }); done.push({ line: f.line, text, note }); };
  const say = (parts, f) => {
    // parts: strings and { e: expression, el: is an element }
    const used = new Set(), vars = [], nodes = [];
    const p = parts.findIndex((x) => x.e && x.e.type === 'CallExpression' && /^plural/.test(calleeName(x.e.callee)) && isStr(x.e.arguments[1]));
    const n = p >= 0 ? p : parts.findIndex((x, i) => x.e && !x.el && countish(x.e) && typeof parts[i + 1] === 'string' && /^ \p{L}{2,}s\b/u.test(parts[i + 1]));
    const key = parts.map((x, i) => {
      if (typeof x === 'string') return x;
      if (i === n) { used.add('n'); return p >= 0 ? '\u0001' : '{n}'; }
      const k = nameFor(x.e, used);
      const v = src(x.e.start, x.e.end);
      if (x.el) nodes.push([k, v]); else vars.push(k === v ? k : `${k}: ${v}`);
      return `{${k}}`;
    }).join('').trim();
    const list = (l) => (l.length ? `, { ${l.join(', ')} }` : '');
    let call, note = '';
    if (n >= 0) {
      const e = parts[n].e;
      let one, other, num;
      if (p >= 0) {
        num = src(e.arguments[0].start, e.arguments[0].end);
        const w = e.arguments[1].value, m = isStr(e.arguments[2]) ? e.arguments[2].value : `${w}s`;
        one = key.replace('\u0001', `{n} ${w}`); other = key.replace('\u0001', `{n} ${m}`);
      } else {
        num = src(e.start, e.end);
        one = key.replace(/(\{n\} \p{L}+?)(ies|s)\b/u, (x, a, b) => (b === 'ies' ? `${a}y` : a)); other = key; note = 'plural guessed, read both forms';
      }
      uses.add('tn');
      call = `tn(${num}, ${quote(one)}, ${quote(other)}${list(vars)})`;
    } else { uses.add('t'); call = `t(${quote(key)}${list(vars)})`; }
    if (nodes.length) { uses.add('withNodes'); call = `withNodes(${call}, { ${nodes.map(([k, v]) => `${k}: ${v}`).join(', ')} })`; }
    void f;
    return { call, note };
  };
  // The inner ones first, so an outer sentence takes them in as they are then.
  const size = (f) => (f.how === 'jsx' ? f.run[f.run.length - 1].c.end - f.run[0].c.start : f.node.end - f.node.start);
  for (const f of found.sort((a, b) => size(a) - size(b))) {
    if (!f.sure && !maybe) { open.push({ line: f.line, text: f.text, why: 'perhaps a text' }); continue; }
    if (f.how === 'attr') { uses.add('t'); put(f.node.start, f.node.end, `{t(${quote(f.node.value.replace(/\s+/g, ' '))})}`, f); continue; }
    if (f.how === 'jsx') {
      const parts = f.run.filter((x) => !(x.c.type === 'JSXExpressionContainer' && x.c.expression.type === 'JSXEmptyExpression'))
        .map((x) => (x.s !== undefined ? x.s : x.c.type === 'JSXExpressionContainer' ? (isStr(x.c.expression) ? x.c.expression.value : { e: x.c.expression, el: ['ConditionalExpression', 'LogicalExpression', 'JSXElement'].includes(x.c.expression.type) }) : { e: x.c, el: true }));
      if (parts.some((x) => x.e && x.e.type !== 'JSXElement' && wordy(x.e))) { open.push({ line: f.line, text: f.text, why: 'text with a choice inside: one sentence per case' }); continue; }
      const lead = /^\s/.test(typeof parts[0] === 'string' ? parts[0] : '') ? "{' '}" : '', trail = /\s$/.test(typeof parts[parts.length - 1] === 'string' ? parts[parts.length - 1] : '') ? "{' '}" : '';
      const { call, note } = say(parts, f);
      put(f.run[0].c.start, f.run[f.run.length - 1].c.end, `${lead}{${call}}${trail}`, f, note);
      continue;
    }
    // Built at load, before there is a language: only marked, shown with t().
    const late = !f.up.some((p) => /Function|ClassBody/.test(p.type));
    // A piece of a longer text: the order of words differs between languages.
    const inside = f.up.slice().reverse().find((p) => ['TemplateLiteral', 'JSXExpressionContainer', 'CallExpression'].includes(p.type) || /Function/.test(p.type) || (p.type === 'BinaryExpression' && p.operator === '+'));
    if (inside && ['TemplateLiteral', 'BinaryExpression'].includes(inside.type)) { open.push({ line: f.line, text: f.text, why: 'part of a sentence with a choice inside: one whole text per case' }); continue; }
    if (f.node.type === 'StringLiteral') {
      const fn = late ? 'tk' : 't';
      uses.add(fn);
      put(f.node.start, f.node.end, `${fn}(${quote(f.node.value)})`, f, late ? 'built at load: show it with t()' : '');
      continue;
    }
    if (f.node.expressions.some((e) => wordy(e, code) && !/^plural/.test(e.type === 'CallExpression' ? calleeName(e.callee) : ''))) { open.push({ line: f.line, text: f.text, why: 'text with a choice inside: one sentence per case' }); continue; }
    if (late) { open.push({ line: f.line, text: f.text, why: 'put together at load: make it a function' }); continue; }
    const parts = f.node.quasis.flatMap((q, i) => [q.value.cooked, ...(i < f.node.expressions.length ? [{ e: f.node.expressions[i] }] : [])]).filter((x) => x !== '');
    const { call, note } = say(parts, f);
    put(f.node.start, f.node.end, call, f, note);
  }
  // plural(n, 'file') that stands alone
  walk(ast, (n) => {
    if (n.type !== 'CallExpression' || n.callee.type !== 'Identifier' || !/^plural/.test(n.callee.name) || !isStr(n.arguments[1]) || edits.some((e) => e.start <= n.start && e.end >= n.end)) return;
    const w = n.arguments[1].value, m = isStr(n.arguments[2]) ? n.arguments[2].value : `${w}s`;
    uses.add('tn');
    put(n.start, n.end, `tn(${src(n.arguments[0].start, n.arguments[0].end)}, ${quote(`{n} ${w}`)}, ${quote(`{n} ${m}`)})`, { line: n.loc.start.line });
  });
  let out = src(0, code.length);
  const has = ast.body.find((s) => s.type === 'ImportDeclaration' && s.source.value === 'one-ui/i18n');
  if (uses.size) {
    if (has) {
      const names = [...new Set([...has.specifiers.map((x) => code.slice(x.start, x.end)), ...uses])].sort();
      out = out.replace(code.slice(has.start, has.end), `import { ${names.join(', ')} } from 'one-ui/i18n';`);
    } else {
      const last = ast.body.filter((s) => s.type === 'ImportDeclaration').pop();
      const line = `import { ${[...uses].sort().join(', ')} } from 'one-ui/i18n';`;
      if (last) { const t = code.slice(last.start, last.end); const i = out.indexOf(t) + t.length; out = `${out.slice(0, i)}\n${line}${out.slice(i)}`; } else out = `${line}\n${out}`;
    }
  }
  return { code: out, done, open: open.sort((a, b) => a.line - b.line) };
};
export const readText = (f) => readFileSync(f, 'utf8');
