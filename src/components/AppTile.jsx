import { h } from 'preact';
import { Icon } from '../icons';

// An app as on a phone's home screen: a large picture or glyph, its name, and
// a mark for how it is.
//
//   image   the app's own icon (a URL); where it does not load, or without
//           one, the glyph `icon` stands on a tile
//   hue     colours the glyph and its tile, as "#rrggbb"
//   state   ok, warning, error, off (dimmed), or nothing: not known, no mark
//   note    a short line under the name ("Update"), noteTone warning or accent
//   says    the state in words: the tooltip and what a screen reader reads
//   dashed  a place to add one
//   small   a lower one, for the buttons at the right of a StateCard
const MARK = { ok: ['bg-green-600', 'check'], warning: ['bg-amber-500', 'warning'], error: ['bg-red-500', 'close'], off: ['bg-gray-400 dark:bg-gray-500', null] };
const NOTE = { warning: 'text-amber-700 dark:text-amber-400', accent: 'text-blue-600 dark:text-blue-400' };

const AppTile = ({ image, icon = 'package', hue, label, state, note, noteTone, says, title, dashed, small, onClick, onContextMenu, className = '', ...rest }) => {
  const Tag = onClick ? 'button' : 'div';
  const mark = MARK[state];
  const off = state === 'off';
  return (
    <Tag type={onClick ? 'button' : undefined} onClick={onClick} onContextMenu={onContextMenu} title={title || says} data-state={state} {...rest}
      className={`min-w-0 flex flex-col items-center rounded-2xl px-1 text-center ${small ? 'gap-1 py-1' : 'gap-1.5 py-2'} ${onClick ? 'transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.06]' : ''} ${className}`}>
      <span className={`relative ${small ? 'w-10 h-10' : 'w-14 h-14'}`}>
        <span className={`w-full h-full ${small ? 'rounded-xl' : 'rounded-2xl'} grid place-items-center overflow-hidden ${off ? 'opacity-50 grayscale' : ''} ${
          dashed ? 'border-2 border-dashed border-gray-300 dark:border-white/20 text-gray-500 dark:text-gray-400' : image ? '' : 'bg-gray-200/70 dark:bg-white/[0.08] text-gray-700 dark:text-gray-200'}`}
          style={hue && !image && !dashed ? { color: hue, background: `${hue}26` } : undefined}>
          {image ? <img src={image} alt="" className="w-full h-full object-contain" /> : <Icon icon={icon} size={small ? 20 : 26} />}
        </span>
        {mark && <span aria-hidden="true" className={`absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full grid place-items-center text-white ${mark[0]}`}>{mark[1] && <Icon icon={mark[1]} size={11} />}</span>}
      </span>
      <span className={`w-full text-xs font-medium leading-tight line-clamp-4 wrap-break-word ${off ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>{label}</span>
      {note && <span className={`${small ? '-mt-0.5' : '-mt-1'} text-[11px] leading-tight ${NOTE[noteTone] || 'text-gray-500 dark:text-gray-400'}`}>{note}</span>}
      {says && <span className="sr-only">{says}</span>}
    </Tag>
  );
};

// As many beside each other as the box (an @container) has room for: four on
// a phone.
export const AppGrid = ({ children, label, className = '' }) => (
  <div role="group" aria-label={label} className={`grid grid-cols-[repeat(auto-fill,minmax(72px,1fr))] @md:grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2 ${className}`}>{children}</div>
);

export default AppTile;
