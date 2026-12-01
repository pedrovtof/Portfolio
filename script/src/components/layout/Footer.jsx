'use client';

import { useLanguage } from '@/providers/LanguageProvider';

/**
 * Minimal portfolio footer presenting copyright ownership
 * and concise engineering discipline signature.
 *
 * @returns {JSX.Element} Page footer band.
 */
export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-surface-container-low border-t border-hairline py-8">
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="font-mono text-label-sm text-on-surface-variant">{t.footer.copyright}</p>
        <p className="font-mono text-label-sm text-on-surface-variant/75">{t.footer.tagline}</p>
      </div>
    </footer>
  );
}
