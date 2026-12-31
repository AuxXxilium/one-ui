import { h, Fragment } from 'preact';
import { useState, useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import { ACCENT_PRESETS, MENU_STYLES, swatchOf } from '../theme';
import { wallpapers } from '../wallpapers';
import { Icon } from '../icons';
import { inputClass } from '../styles';
import { LANGS, chooseLang, getLangChoice, hasLangs, t as own } from '../i18n';

const ModeButton = ({ active, onClick, icon, label, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    disabled={disabled}
    className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
      active
        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
        : 'bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15'
    }`}
  >
    <Icon icon={icon} size={16} />{label}
  </button>
);

const Heading = ({ children }) => (
  <div className="px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400">{children}</div>
);

// One wallpaper: a small picture of it with its name beneath, so the choice
// is made by looking. The ring marks the one in use.
const WallpaperTile = ({ label, active, onClick, className = '', style, t = own }) => (
  <button
    type="button"
    onClick={onClick}
    title={label}
    aria-label={`${t('Wallpaper')}: ${label}`}
    aria-pressed={active}
    className="flex flex-col gap-1 text-left min-w-0"
  >
    <span
      className={`aspect-[16/10] w-full rounded-lg bg-cover bg-center ${className} ${
        active
          ? 'ring-2 ring-blue-600 dark:ring-blue-400 ring-offset-1 ring-offset-white dark:ring-offset-zinc-800'
          : 'hover:ring-2 hover:ring-black/20 dark:hover:ring-white/30'
      }`}
      style={style}
    />
    <span className={`text-[11px] leading-tight truncate ${active ? 'font-semibold text-blue-700 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300'}`}>{label}</span>
  </button>
);

// Three choices side by side, words alone.
const ChoiceButton = ({ active, onClick, label }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`px-1 py-1.5 rounded-lg text-[13px] text-center truncate transition-colors ${
      active
        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
        : 'bg-black/5 text-gray-900 dark:bg-white/10 dark:text-white hover:bg-black/10 dark:hover:bg-white/15'
    }`}
  >
    {label}
  </button>
);

// The choices themselves: the language first, where the app has languages
// (startLang), so it is found without looking for it; Mode as two buttons, Surface (solid or glass) only
// when setGlass is passed, Menu (the navigation's look) only with setMenu,
// Layout with a `layout` (useLayout), Color as a row
// of dots with the one in use ringed, and Wallpaper with a `wallpaper`
// (useWallpaper). The appearance menu shows them, and so does AppShell's
// account menu. `onDone` closes whatever holds them when a choice hands over
// to something else - choosing a picture opens the file dialog. `t`
// translates its words where the app has an i18n of its own; without one it is
// One UI's (../i18n).
export const AppearancePanel = ({
  dark, setDark, accent, setAccent, glass, setGlass, menu, setMenu, presets = ACCENT_PRESETS, layout, wallpaper, onDone, t = own,
}) => (
  <Fragment>
    {hasLangs() && (
      <label className="grid gap-1.5">
        <Heading>{t('Language')}</Heading>
        <select className={inputClass} value={getLangChoice()} onChange={(e) => chooseLang(e.currentTarget.value)}>
          <option value="">{t('Automatic')}</option>
          {LANGS.map((l) => <option key={l.code} value={l.code} lang={l.code}>{l.name}</option>)}
        </select>
      </label>
    )}
    <div className="px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400">{t('Mode')}</div>
    <div className="grid grid-cols-2 gap-1">
      <ModeButton active={!dark} onClick={() => setDark(false)} icon="sun" label={t('Light')} />
      <ModeButton active={dark} onClick={() => setDark(true)} icon="moon" label={t('Dark')} />
    </div>
    {setGlass && (
      <Fragment>
        <div className="px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400">{t('Surface')}</div>
        <div className="grid grid-cols-2 gap-1">
          <ModeButton active={!glass} onClick={() => setGlass(false)} icon="stop" label={t('Solid')} />
          <ModeButton active={glass} onClick={() => setGlass(true)} icon="layers" label={t('Glass')} />
        </div>
      </Fragment>
    )}
    {setMenu && (
      <Fragment>
        <Heading>{t('Menu')}</Heading>
        <div className="grid grid-cols-3 gap-1">
          {MENU_STYLES.map((m) => <ChoiceButton key={m.id} active={menu === m.id} onClick={() => setMenu(m.id)} label={t(m.label)} />)}
        </div>
      </Fragment>
    )}
    {layout && (
      <Fragment>
        <Heading>{t('Layout')}</Heading>
        <div className="grid grid-cols-2 gap-1">
          <ModeButton active={layout.current !== 'desktop'} onClick={() => layout.set('classic')} icon="layoutSidebar" label={t('Classic')} />
          <ModeButton active={layout.current === 'desktop'} disabled={!layout.available} onClick={() => layout.set('desktop')} icon="layoutDesktop" label={t('Desktop')} />
        </div>
        {!layout.available && (
          <div className="px-0.5 text-[11px] leading-snug text-gray-500 dark:text-gray-400 max-w-[200px]">{t('The desktop needs a wider window.')}</div>
        )}
      </Fragment>
    )}
    <div className="px-0.5 pt-0.5 text-xs font-semibold text-gray-500 dark:text-gray-400">{t('Color')}</div>
    <div className="flex flex-wrap gap-2.5 p-0.5">
      {presets.map((preset) => {
        const active = preset.id === accent;
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => setAccent(preset.id)}
            title={t(preset.label)}
            aria-label={t(preset.label)}
            aria-pressed={active}
            className={`w-[26px] h-[26px] p-0 rounded-full border-2 border-white dark:border-gray-800 ${
              active
                ? 'shadow-[0_0_0_2px_#18181b] dark:shadow-[0_0_0_2px_#ffffff]'
                : 'shadow-[0_0_0_1px_rgb(228_228_231/0.8)] dark:shadow-[0_0_0_1px_rgb(63_63_70/0.7)]'
            }`}
            style={{ backgroundColor: swatchOf(preset) }}
          />
        );
      })}
    </div>
    {wallpaper && (
      <Fragment>
        <Heading>{t('Wallpaper')}</Heading>
        <div className="grid grid-cols-3 gap-x-1.5 gap-y-2 p-0.5">
          {wallpapers().map((wp) => (
            <WallpaperTile
              key={wp.id}
              label={t(wp.label)}
              t={t}
              active={wallpaper.id === wp.id}
              onClick={() => wallpaper.set(wp.id)}
              className={wp.className}
              style={wp.style}
            />
          ))}
          {wallpaper.custom && (
            <WallpaperTile
              label={wallpaper.customLabel || t('Your picture')}
              t={t}
              active={wallpaper.id === 'custom'}
              onClick={() => wallpaper.set('custom')}
              style={{ backgroundImage: `url("${wallpaper.custom.url}")` }}
            />
          )}
          <button
            type="button"
            onClick={() => { if (onDone) onDone(); wallpaper.choose(); }}
            title={t('Choose a picture from this computer')}
            aria-label={t('Choose a picture for the wallpaper')}
            className="group flex flex-col gap-1 text-left"
          >
            <span className="aspect-[16/10] w-full rounded-lg flex items-center justify-center bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300 group-hover:bg-black/10 dark:group-hover:bg-white/15 transition-colors">
              <Icon icon="upload" size={16} />
            </span>
            <span className="text-[11px] leading-tight truncate text-gray-600 dark:text-gray-300">{t('Your own…')}</span>
          </button>
        </div>
        {wallpaper.custom && (
          <button
            type="button"
            onClick={wallpaper.drop}
            className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[13px] bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
          >
            <Icon icon="trash" size={14} />{t('Remove your picture')}
          </button>
        )}
      </Fragment>
    )}
  </Fragment>
);

// The button and its box, for both menus below. The box hangs under the button
// and always fits into the window: moved to the side where it would run out,
// and scrolling inside where the window is low.
//
// It closes on a press outside, on Escape (the focus goes back to the button)
// and when Tab leaves it.
const EDGE = 8;
const Popup = ({ label, button, className = '', children }) => {
  const [open, setOpen] = useState(false);
  const [fit, setFit] = useState({ max: undefined, shift: 0 });
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const boxRef = useRef(null);

  // Listeners only while open.
  useEffect(() => {
    if (!open) return undefined;
    const outside = (el) => wrapRef.current && !wrapRef.current.contains(el);
    // composedPath: in an app inside a shadow root the target is its host.
    const onDown = (e) => { if (outside(e.composedPath ? e.composedPath()[0] : e.target)) setOpen(false); };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      if (btnRef.current) btnRef.current.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Before the browser paints, so it is never seen in the wrong place.
  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const box = boxRef.current, wrap = wrapRef.current;
      if (!box || !wrap) return;
      const w = wrap.getBoundingClientRect();
      const right = Math.min(w.right, window.innerWidth - EDGE);
      const left = Math.max(EDGE, right - box.offsetWidth);
      setFit({ max: Math.max(120, window.innerHeight - w.bottom - 8 - EDGE), shift: Math.round(w.right - left - box.offsetWidth) });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [open]);

  return (
    <div className="relative" ref={wrapRef}
      onFocusOut={(e) => { if (open && e.relatedTarget && !wrapRef.current.contains(e.relatedTarget)) setOpen(false); }}>
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
        aria-label={label}
        aria-haspopup="true"
        aria-expanded={open}
        title={label}
      >
        {button}
      </button>

      {open && (
        <div
          ref={boxRef}
          className={`absolute mt-2 max-w-[calc(100vw-1rem)] grid gap-1.5 rounded-xl panel panel-menu shadow-xl p-2 z-50 overflow-y-auto overscroll-contain scrollbar-thin ${className}`}
          style={{ right: `${fit.shift}px`, maxHeight: fit.max ? `${fit.max}px` : undefined }}
          role="dialog"
          aria-label={label}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
};

// An app's settings behind one gear, the last icon at the right end of the
// head: bell, "?", gear. In it the choices every app has (AppearancePanel, the
// language first), and with `onMore` a last row that leads to the app's own:
//
//   <SettingsMenu {...theme} onMore={() => setSettingsOpen(true)} />
//
// It takes what AppearancePanel takes. The row closes the menu and calls
// onMore: a dialog, or the page of the navigation the settings are on.
export const SettingsMenu = ({ onMore, t = own, ...theme }) => (
  <Popup label={t('Settings')} button={<Icon icon="gear" size={20} />} className="w-64">
    {(close) => (
      <Fragment>
        <AppearancePanel {...theme} t={t} onDone={close} />
        {onMore && (
          <button
            type="button"
            onClick={() => { close(); onMore(); }}
            className="mt-0.5 flex items-center gap-2 px-2.5 py-2 rounded-lg text-[13px] text-left bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
          >
            <Icon icon="settings" size={16} className="shrink-0" />
            <span className="flex-1 min-w-0">{t('More settings…')}</span>
            <Icon icon="chevronRight" size={14} className="shrink-0 opacity-60" />
          </button>
        )}
      </Fragment>
    )}
  </Popup>
);

// The same choices behind a sun or moon, for an app without settings of its
// own that has not moved to SettingsMenu. Takes what useTheme returns:
// <AppearanceMenu {...theme} />.
//
// Surface - solid or glass boxes - shows only when setGlass is passed, so an
// app that does not offer glass does not get the row.
const AppearanceMenu = (theme) => {
  const { dark } = theme;
  const tr = theme.t || own;
  return (
    <Popup label={tr('Appearance')} button={<Icon icon={dark ? 'sun' : 'moon'} size={20} className={dark ? 'text-yellow-500' : 'text-gray-600'} />}
      className={theme.wallpaper ? 'w-64' : 'min-w-[200px]'}>
      {(close) => <AppearancePanel {...theme} onDone={close} />}
    </Popup>
  );
};

export default AppearanceMenu;
