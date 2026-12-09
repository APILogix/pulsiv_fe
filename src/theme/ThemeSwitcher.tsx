import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme, THEME_META, LYNKTRACE_THEMES } from './ThemeProvider';

interface ThemeSwitcherProps { variant?: 'swatches' | 'cards'; className?: string }
export function ThemeSwitcher({ variant = 'swatches', className }: ThemeSwitcherProps = {}) {
  const { theme, preference, setTheme, toggleTheme } = useTheme();
  if (variant === 'cards') return (
    <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-3', className)} role="group" aria-label="Appearance">
      {LYNKTRACE_THEMES.map((option) => {
        const Icon = option === 'light' ? Sun : Moon;
        return <button key={option} type="button" aria-pressed={preference === option} onClick={() => setTheme(option)} className={cn('appearance-card rounded-xl border p-4 text-left', preference === option ? 'border-[var(--brand)] bg-[var(--brand-bg)]' : 'border-[var(--border)] bg-[var(--bg1)]')}>
          <Icon size={18} className="mb-3 text-[var(--text2)]" aria-hidden="true" />
          <span className="block text-sm font-medium text-[var(--text)]">{THEME_META[option].label}</span>
          <span className="mt-1 block text-xs leading-relaxed text-[var(--text2)]">{THEME_META[option].description}</span>
        </button>;
      })}
      <button type="button" aria-pressed={preference === 'system'} onClick={() => setTheme('system')} className={cn('appearance-card rounded-xl border p-4 text-left', preference === 'system' ? 'border-[var(--brand)] bg-[var(--brand-bg)]' : 'border-[var(--border)] bg-[var(--bg1)]')}>
        <Monitor size={18} className="mb-3 text-[var(--text2)]" aria-hidden="true" />
        <span className="block text-sm font-medium text-[var(--text)]">System</span>
        <span className="mt-1 block text-xs leading-relaxed text-[var(--text2)]">Follow your device’s appearance.</span>
      </button>
    </div>
  );
  return <button type="button" onClick={toggleTheme} className={cn('theme-toggle inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg1)] text-[var(--text2)] hover:bg-[var(--bg2)] hover:text-[var(--text)]', className)} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
    {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
  </button>;
}
export default ThemeSwitcher;

