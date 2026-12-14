import { DEFAULT_SIDEBAR_THEME, SIDEBAR_THEMES } from '../../shared/constants/styles';

export const THEME_KEY = 'solaris.sidebarTheme';

/** Reads the remembered sidebar theme, falling back to the default. */
export function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    return SIDEBAR_THEMES.includes(stored) ? stored : DEFAULT_SIDEBAR_THEME;
  } catch {
    return DEFAULT_SIDEBAR_THEME;
  }
}
