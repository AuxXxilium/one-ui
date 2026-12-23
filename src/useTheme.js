import { useState, useEffect } from 'preact/hooks';
import {
  applyAccent, applyDark, applyGlass, readStoredAccent, readStoredDark, readStoredGlass, storeValue, DEFAULT_ACCENT,
  applyMenu, readStoredMenu, DEFAULT_MENU,
} from './theme';

// Light/dark, the accent and solid/glass boxes for a whole app, applied and
// remembered.
//
//   const theme = useTheme({ defaultAccent: 'amber' });
//   <AppearanceMenu {...theme} />
//
// The keys are options because an app may already store the choice under
// its own names, and moving them would forget what every user picked.
//
// menuKey ('menuStyle', say) adds the choice of the navigation's look (theme.js
// MENU_STYLES), in the Appearance panel too. Without it nothing changes.
export function useTheme({
  accentKey = 'accentColor', darkKey = 'darkMode', glassKey = 'surfaceGlass',
  defaultAccent = DEFAULT_ACCENT, defaultGlass = false, menuKey, defaultMenu = DEFAULT_MENU,
} = {}) {
  const [dark, setDark] = useState(() => readStoredDark(darkKey));
  const [accent, setAccent] = useState(() => readStoredAccent(accentKey, defaultAccent));
  const [glass, setGlass] = useState(() => {
    try {
      if (localStorage.getItem(glassKey) === null) return defaultGlass;
    } catch (e) {
      return defaultGlass;
    }
    return readStoredGlass(glassKey);
  });

  useEffect(() => {
    applyDark(dark);
    storeValue(darkKey, dark);
  }, [dark, darkKey]);

  useEffect(() => {
    applyAccent(accent, defaultAccent);
    storeValue(accentKey, accent);
  }, [accent, accentKey, defaultAccent]);

  useEffect(() => {
    applyGlass(glass);
    storeValue(glassKey, glass);
  }, [glass, glassKey]);

  const [menu, setMenu] = useState(() => (menuKey ? readStoredMenu(menuKey, defaultMenu) : ''));
  useEffect(() => {
    if (!menuKey) return;
    applyMenu(menu);
    storeValue(menuKey, menu);
  }, [menu, menuKey]);

  return { dark, setDark, accent, setAccent, glass, setGlass, ...(menuKey ? { menu, setMenu } : null) };
}

export default useTheme;
