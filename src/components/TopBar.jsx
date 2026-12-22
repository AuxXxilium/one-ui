import { h } from 'preact';

// A bar across the top of an app, one line high, solid or glass with the
// windows (.oui-bar, css/desktop.css): the desktop's taskbar, and for an app
// that offers both layouts the classic one's as well, so switching moves
// nothing both have. From Ignis.
//
//   start      the logo and the name
//   children   the middle: takes the room there is and scrolls sideways
//              without a bar of its own when it is full
//   end        the app's controls
//   onContextMenu   a right-click on the middle
//
// Anything hanging from it (a menu) is placed from its own button.
const TopBar = ({ start, end, onContextMenu, className = '', children }) => (
  <header className={`oui-bar relative z-[45] shrink-0 flex items-center gap-2 px-2 py-1.5 ${className}`}>
    <div className="relative shrink-0 min-w-0">{start}</div>
    <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto scrollbar-none" onContextMenu={onContextMenu}>
      {children}
    </div>
    <div className="flex items-center gap-1.5 shrink-0">{end}</div>
  </header>
);

export default TopBar;
