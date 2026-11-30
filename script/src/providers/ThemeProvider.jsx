'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const THEME_STORAGE_KEY = 'portfolio-theme';
const DEFAULT_THEME = 'dark';

const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  isDark: true,
  toggleTheme: () => {},
  setTheme: () => {},
});

/**
 * Synchronizes the active theme class on the root HTML element.
 *
 * @param {'dark' | 'light'} theme - Active color theme.
 */
function applyThemeClass(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

/**
 * Manages the Obsidian Studio dark/light color theme with localStorage persistence.
 * Defaults to dark mode to match the primary Obsidian Studio design specification.
 *
 * @param {object} props - Component properties.
 * @param {React.ReactNode} props.children - Nested application tree.
 * @returns {JSX.Element} Theme context provider.
 */
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(DEFAULT_THEME);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        setThemeState(saved);
        applyThemeClass(saved);
        return;
      }
    } catch {
      // Ignore storage access restrictions in private browsing environments.
    }
    applyThemeClass(DEFAULT_THEME);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (nextTheme !== 'dark' && nextTheme !== 'light') return;
    setThemeState(nextTheme);
    applyThemeClass(nextTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage write errors when storage is unavailable.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      applyThemeClass(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors when storage is unavailable.
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      toggleTheme,
      setTheme,
    }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/**
 * Accesses the active color theme and toggle actions.
 *
 * @returns {{ theme: 'dark' | 'light', isDark: boolean, toggleTheme: () => void, setTheme: (theme: 'dark' | 'light') => void }} Theme context state.
 */
export function useTheme() {
  return useContext(ThemeContext);
}
