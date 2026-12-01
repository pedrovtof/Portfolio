'use client';

import { ThemeProvider } from './ThemeProvider';
import { LanguageProvider } from './LanguageProvider';

/**
 * Composes all client-side React context providers for the portfolio application.
 *
 * @param {object} props - Component properties.
 * @param {React.ReactNode} props.children - Application content.
 * @returns {JSX.Element} Wrapped provider tree.
 */
export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  );
}
