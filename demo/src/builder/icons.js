import { h, render } from 'preact';
import { ICONS } from '../../../src/icons';

// One UI's icons as SVG markup, for the plain HTML the builder writes: the
// same glyphs the Preact <Icon> draws, rendered once each and kept.

export const ICON_NAMES = Object.keys(ICONS);

const inner = {};

const glyph = (name) => {
  if (!(name in inner)) {
    const box = document.createElement('div');
    render(h('svg', null, ICONS[name]), box);
    inner[name] = box.firstChild ? box.firstChild.innerHTML : '';
  }
  return inner[name];
};

// No width or height: the plain stylesheet sizes an icon by where it sits.
export const svgOf = (name) => (ICONS[name]
  ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyph(name)}</svg>`
  : '');
