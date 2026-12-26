export type ThemePreference = 'light' | 'dark' | 'light dark';

const STORAGE_KEY = 'color-scheme';

export function getStoredTheme(): ThemePreference {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'light dark') {
      return val;
    }
  } catch {
    // ignore storage failures
  }
  return 'light';
}

export function getResolvedTheme(pref: ThemePreference = getStoredTheme()): 'light' | 'dark' {
  if (pref === 'light' || pref === 'dark') return pref;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function applyThemePreference(pref: ThemePreference): void {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', pref);
  }
  try {
    if (pref === 'light dark') {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, pref);
    }
  } catch {
    // ignore storage failures
  }
}

export function toggleTheme(): 'light' | 'dark' {
  const current = getResolvedTheme(getMetaContent());
  const next: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
  applyThemePreference(next);
  return next;
}

export function getMetaContent(): ThemePreference {
  if (typeof document === 'undefined') return 'light';
  const raw = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
  if (raw === 'dark' || raw === 'light' || raw === 'light dark') return raw;
  return 'light';
}
