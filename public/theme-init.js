/* Runs before styles or application modules. Keep the theme available even
   when storage is blocked or the application is still loading. */
(() => {
  const key = 'lynktrace-theme';
  const legacyKey = 'sentinel-theme';
  const normalize = (value) => value === 'mono' || value === 'indigo' ? 'dark' : value === 'light' || value === 'dark' ? value : 'system';
  const read = () => {
    try { return normalize(localStorage.getItem(key) ?? localStorage.getItem(legacyKey)); }
    catch { return 'system'; }
  };
  const resolve = (value) => {
    const preference = normalize(value);
    if (preference !== 'system') return preference;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  const apply = (value) => {
    const resolved = resolve(value);
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;
    const background = getComputedStyle(root).getPropertyValue('--bg').trim();
    if (background) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', background);
    return resolved;
  };
  window.__lynkTheme = { key, legacyKey, normalize, read, resolve, apply };
  apply(read());
  document.addEventListener('DOMContentLoaded', () => apply(read()), { once: true });
})();
