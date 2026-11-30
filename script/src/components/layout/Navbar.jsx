'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Languages, Menu, Moon, Sun, User, X } from 'lucide-react';
import { NAV_SECTION_IDS } from '@/data/portfolioData';
import { LOCALE_OPTIONS } from '@/data/translations';
import { useTheme } from '@/providers/ThemeProvider';
import { useLanguage } from '@/providers/LanguageProvider';
import { useActiveSection } from '@/hooks/useActiveSection';

/**
 * Floating glassmorphic pill navigation bar implementing the Obsidian Studio
 * header specification. Includes desktop scroll-spy section links, responsive
 * mobile drawer, dark/light theme switcher, language dropdown (pt-BR/en/es),
 * and a profile avatar button to smoothly scroll back to the top.
 *
 * @returns {JSX.Element} Fixed floating header navigation component.
 */
export function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { locale, t, setLocale } = useLanguage();
  const activeSection = useActiveSection(NAV_SECTION_IDS);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleScrollToTop = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLocale = (code) => {
    setLocale(code);
    setLangMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-studio mx-auto px-4 sm:px-6 lg:px-8 pt-4 flex flex-col items-center">
        <div className="pointer-events-auto obsidian-pill flex items-center justify-between md:justify-center gap-2 px-3 sm:px-4 py-1.5 w-full md:w-auto">
          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? t.nav.closeMenuLabel : t.nav.openMenuLabel}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          {/* Desktop navigation links */}
          <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
            {NAV_SECTION_IDS.map((sectionId) => {
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={sectionId}
                  href={`#${sectionId}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-1.5 rounded-full font-sans text-body-sm transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                  }`}
                >
                  {t.nav.links[sectionId]}
                </a>
              );
            })}
          </nav>

          {/* Action cluster: Theme toggle, Language selector, Profile top-scroll */}
          <div className="flex items-center gap-1.5 md:pl-2 md:border-l md:border-hairline/70">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.nav.toggleThemeLabel}
              aria-pressed={!isDark}
              title={isDark ? t.nav.themeLight : t.nav.themeDark}
              className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
            >
              {isDark ? (
                <Moon className="w-[17px] h-[17px]" aria-hidden="true" />
              ) : (
                <Sun className="w-[17px] h-[17px]" aria-hidden="true" />
              )}
            </button>

            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-label={t.nav.selectLanguageLabel}
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                className="h-8 px-2 rounded-full flex items-center justify-center gap-1 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
              >
                <Languages className="w-[17px] h-[17px]" aria-hidden="true" />
                <span className="font-mono text-label-sm uppercase">
                  {LOCALE_OPTIONS.find((item) => item.code === locale)?.shortLabel || 'PT'}
                </span>
              </button>

              {langMenuOpen ? (
                <div
                  role="menu"
                  aria-label={t.nav.selectLanguageLabel}
                  className="obsidian-card absolute right-0 mt-2 w-40 p-1.5 bg-surface-container flex flex-col gap-0.5 z-50"
                >
                  {LOCALE_OPTIONS.map((option) => {
                    const selected = option.code === locale;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => handleSelectLocale(option.code)}
                        className={`w-full px-3 py-2 rounded-lg text-left font-sans text-body-sm flex items-center justify-between transition-colors ${
                          selected
                            ? 'bg-primary-container/15 text-primary font-medium'
                            : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                        }`}
                      >
                        <span>{option.label}</span>
                        {selected ? <Check className="w-4 h-4" aria-hidden="true" /> : null}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label={t.nav.scrollToTopLabel}
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:brightness-110 transition-all"
            >
              <User className="w-[17px] h-[17px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation drawer */}
        {mobileMenuOpen ? (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Navegação mobile"
            className="pointer-events-auto md:hidden obsidian-card mt-2 w-full p-3 bg-surface-container/95 flex flex-col gap-1"
          >
            {NAV_SECTION_IDS.map((sectionId) => {
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={sectionId}
                  href={`#${sectionId}`}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-4 py-2.5 rounded-lg font-sans text-body-sm transition-colors ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {t.nav.links[sectionId]}
                </a>
              );
            })}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
