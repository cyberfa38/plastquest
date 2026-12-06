import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark' | 'system';
type ThemeContextValue = { mode: ThemeMode; setMode: (mode: ThemeMode) => void; resolvedTheme: 'light' | 'dark' };
const ThemeContext = createContext<ThemeContextValue | null>(null);
const STORAGE_KEY = 'plastquest-theme';

function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode !== 'system') return mode;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    } catch { return 'system'; }
  });
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => resolveTheme(mode));

  useEffect(() => {
    const apply = () => {
      const resolved = resolveTheme(mode);
      setResolvedTheme(resolved);
      document.documentElement.dataset.theme = resolved;
      document.documentElement.style.colorScheme = resolved;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#0B1120' : '#F8FAFC');
    };
    apply();
    try { localStorage.setItem(STORAGE_KEY, mode); } catch {}
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (mode === 'system' && media) {
      media.addEventListener?.('change', apply);
      return () => media.removeEventListener?.('change', apply);
    }
  }, [mode]);

  const value = useMemo(() => ({ mode, setMode, resolvedTheme }), [mode, resolvedTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used within ThemeProvider');
  return value;
}

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useTheme();
  return <label className={`theme-switcher ${compact ? 'compact' : ''}`}>
    {!compact && <span className="theme-switcher-label">Appearance</span>}
    <span className="theme-switcher-control">
      <Sun size={14} aria-hidden="true"/>
      <select aria-label="Colour theme" value={mode} onChange={event => setMode(event.target.value as ThemeMode)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <Moon size={14} aria-hidden="true"/>
    </span>
    {compact && <span className="sr-only">Theme</span>}
  </label>;
}

/** Compact one-tap light/dark toggle for the application top bar. */
export function ThemeToggleButton() {
  const { resolvedTheme, setMode } = useTheme();
  const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
  const Icon = resolvedTheme === 'dark' ? Sun : Moon;
  return (
    <button
      type="button"
      className="theme-toggle-button"
      onClick={() => setMode(nextTheme)}
      aria-label={nextTheme === 'light' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={nextTheme === 'light' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
