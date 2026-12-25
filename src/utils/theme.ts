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
    themeColorMeta.content = theme === 'light' ? '#F8F6FA' : '#040208';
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

// Instant zero-stall theme switch: suspends CSS transitions for 1 paint frame
// so 100+ cards never interpolate simultaneously over live WebGL!
export function transitionTheme(
  nextTheme: ThemeMode,
  onApplyState: (t: ThemeMode) => void,
  _origin?: { x: number; y: number }
): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.add('esmora-theme-switching');
    applyThemeToDom(nextTheme, true);
    onApplyState(nextTheme);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('esmora-theme-switching');
      });
    });
    return;
  }
  applyThemeToDom(nextTheme, true);
  onApplyState(nextTheme);
}
