'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getTranslations, SUPPORTED_LOCALES } from '@/data/translations';

const LOCALE_STORAGE_KEY = 'portfolio-locale';
const DEFAULT_LOCALE = 'pt-BR';

const LanguageContext = createContext({
  locale: DEFAULT_LOCALE,
  t: getTranslations(DEFAULT_LOCALE),
  setLocale: () => {},
});

/**
 * Updates the HTML document lang attribute and localized page title
 * to match the active locale.
 *
 * @param {string} locale - Active BCP-47 locale tag.
 */
function applyDocumentLocale(locale) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = locale;
  const bundle = getTranslations(locale);
  if (bundle?.meta?.title) {
    document.title = bundle.meta.title;
  }
}

/**
 * Provides localized copy and persists the selected language (pt-BR, en, es)
 * in localStorage so user preferences survive reloads.
 *
 * @param {object} props - Component properties.
 * @param {React.ReactNode} props.children - Nested application tree.
 * @returns {JSX.Element} Language context provider.
 */
export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved && SUPPORTED_LOCALES.includes(saved)) {
        setLocaleState(saved);
        applyDocumentLocale(saved);
        return;
      }
    } catch {
      // Ignore storage read restrictions.
    }
    applyDocumentLocale(DEFAULT_LOCALE);
  }, []);

  const setLocale = useCallback((nextLocale) => {
    if (!SUPPORTED_LOCALES.includes(nextLocale)) return;
    setLocaleState(nextLocale);
    applyDocumentLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  const value = useMemo(
    () => ({
      locale,
      t: getTranslations(locale),
      setLocale,
    }),
    [locale, setLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Accesses the active locale, localized translation bundle, and locale setter.
 *
 * @returns {{ locale: string, t: object, setLocale: (locale: string) => void }} Language context state.
 */
export function useLanguage() {
  return useContext(LanguageContext);
}
