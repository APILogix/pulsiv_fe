import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import type { ThemeRuntime } from './runtime';

const source = readFileSync('public/theme-init.js', 'utf8');
function boot({ stored, legacy, system = 'light', blocked = false }: { stored?: string; legacy?: string; system?: string; blocked?: boolean } = {}) {
  const root = { dataset: {} as Record<string, string>, style: {} as Record<string, string> };
  const callbacks: (() => void)[] = [];
  const browser = { matchMedia: () => ({ matches: system === 'dark' }) } as unknown as Window;
  runInNewContext(source, {
    window: browser,
    localStorage: { getItem: (key: string) => { if (blocked) throw new Error('blocked'); return key === 'lynktrace-theme' ? stored ?? null : legacy ?? null; } },
    document: { documentElement: root, querySelector: () => null, addEventListener: (_: string, callback: () => void) => callbacks.push(callback) },
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
  });
  return { root, runtime: browser.__lynkTheme as ThemeRuntime, callbacks };
}
describe('pre-paint theme resolution', () => {
  it('sets a stored manual theme before React or DOMContentLoaded', () => {
    const { root } = boot({ stored: 'light', system: 'dark' });
    expect(root.dataset.theme).toBe('light');
    expect(root.style.colorScheme).toBe('light');
  });
  it('respects the system when no explicit preference exists', () => {
    expect(boot({ system: 'dark' }).root.dataset.theme).toBe('dark');
    expect(boot().root.dataset.theme).toBe('light');
  });
  it.each(['mono', 'indigo'])('migrates the legacy %s palette to dark', (legacy) => {
    expect(boot({ legacy }).root.dataset.theme).toBe('dark');
  });
  it('keeps a current preference ahead of a stale legacy value', () => {
    expect(boot({ stored: 'light', legacy: 'mono' }).root.dataset.theme).toBe('light');
  });
  it('works when storage access throws', () => {
    expect(boot({ blocked: true, system: 'dark' }).root.dataset.theme).toBe('dark');
  });
  it('treats invalid preferences as system and can return to system', () => {
    const { runtime } = boot({ stored: 'invalid', system: 'dark' });
    expect(runtime.normalize('invalid')).toBe('system');
    expect(runtime.apply('light')).toBe('light');
    expect(runtime.apply('system')).toBe('dark');
  });
});
