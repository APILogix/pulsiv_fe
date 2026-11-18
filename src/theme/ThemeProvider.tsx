import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { themeRuntime, type ThemePreference } from './runtime';

export type SentinelTheme = 'light' | 'dark';
export type Theme = SentinelTheme | 'system' | 'indigo' | 'mono';
interface ThemeContextValue {
  theme: SentinelTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  resolvedTheme: SentinelTheme;
  preference: ThemePreference;
}
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
export const THEME_STORAGE_KEY = 'lynktrace-theme';
export const LEGACY_THEME_STORAGE_KEY = 'sentinel-theme';
export const LYNKTRACE_THEMES: SentinelTheme[] = ['light', 'dark'];
export const SENTINEL_THEMES = LYNKTRACE_THEMES;
export const DEFAULT_THEME: SentinelTheme = 'light';
export const THEME_META: Record<SentinelTheme, { label: string; swatch: string; description: string }> = {
  light: { label: 'Light', swatch: 'var(--bg1)', description: 'Clear paper surfaces for work in daylight.' },
  dark: { label: 'Dark', swatch: 'var(--bg)', description: 'Layered slate for focused work after hours.' },
};

export function normalizeTheme(value?: string | null): SentinelTheme {
  return themeRuntime().resolve(value);
}
export function applyTheme(next: SentinelTheme = DEFAULT_THEME) {
  if (typeof document === 'undefined') return;
  themeRuntime().apply(next);
  // Portals and newly mounted route roots inherit the one theme on html.
  document.querySelectorAll('#lynktrace-root[data-theme], #sentinel-root[data-theme]').forEach((el) => el.removeAttribute('data-theme'));
}
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(() => themeRuntime().read());
  const [theme, updateTheme] = useState(() => normalizeTheme(preference));
  useEffect(() => {
    const update = () => { const next = normalizeTheme(preference); applyTheme(next); updateTheme(next); };
    update();
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [preference]);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === LEGACY_THEME_STORAGE_KEY || event.key === null) setPreference(themeRuntime().read());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const setTheme = useCallback((next: Theme) => {
    const normalized = themeRuntime().normalize(next);
    setPreference(normalized);
    const resolved = normalizeTheme(next);
    updateTheme(resolved);
    applyTheme(resolved);
    try { localStorage.setItem(THEME_STORAGE_KEY, normalized); } catch { /* Storage is optional. */ }
  }, []);
  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);
  const value = useMemo(() => ({ theme, preference, setTheme, toggleTheme, resolvedTheme: theme }), [theme, preference, setTheme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
export default ThemeProvider;

