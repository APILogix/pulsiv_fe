export type ResolvedTheme = 'light' | 'dark';
export type ThemePreference = ResolvedTheme | 'system';

export interface ThemeRuntime {
  key: string;
  legacyKey: string;
  normalize: (value?: string | null) => ThemePreference;
  read: () => ThemePreference;
  resolve: (value?: string | null) => ResolvedTheme;
  apply: (value?: string | null) => ResolvedTheme;
}

declare global {
  interface Window { __lynkTheme: ThemeRuntime }
}

/** The pre-paint script owns normalization, storage migration and resolution. */
export function themeRuntime(): ThemeRuntime {
  return window.__lynkTheme;
}
