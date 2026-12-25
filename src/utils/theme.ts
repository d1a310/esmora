export type ThemeMode = 'dark' | 'light';

const STORAGE_KEY = 'esmora-theme';

export function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors in private/restricted browsers
  }
  return 'dark';
}

export function applyThemeToDom(theme: ThemeMode, persist = true): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');

  const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.content = theme;
  }

  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.content = theme === 'light' ? '#EFEAF6' : '#040208';
  }

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy errors
    }
  }

  window.dispatchEvent(new CustomEvent<ThemeMode>('esmora-theme', { detail: theme }));
}

// Instant zero-stall theme switch (avoids full-viewport WebGL ViewTransition bitmap freeze)
export function transitionTheme(
  nextTheme: ThemeMode,
  onApplyState: (t: ThemeMode) => void,
  _origin?: { x: number; y: number }
): void {
  applyThemeToDom(nextTheme, true);
  onApplyState(nextTheme);
}
