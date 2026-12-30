// A translated text with elements for some of its placeholders:
// withNodes(t('Remove {name}?'), { name: <b>x</b> }). t() without values
// leaves the placeholders in, and they are swapped here, wherever the language
// put them; one without an element stays as it is.
import { h, Fragment } from 'preact';

const withNodes = (text, nodes) => h(Fragment, null, ...String(text).split(/(\{\w+\})/).map((p) => {
  const k = /^\{(\w+)\}$/.test(p) ? p.slice(1, -1) : null;
  return k && nodes[k] !== undefined ? nodes[k] : p;
}));

export default withNodes;
