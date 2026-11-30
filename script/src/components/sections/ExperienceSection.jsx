'use client';

import { useState } from 'react';
import Image from 'next/image';
import { EXPERIENCE_BRANDS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

/**
 * Company experience card displaying O2B or Dotz career summary alongside
 * the real company logo with a graceful typographic fallback.
 *
 * @param {object} props - Component properties.
 * @param {{ id: string, name: string, logo: string, accent: string }} props.brand - Brand metadata.
 * @param {{ eyebrow: string, description: string }} props.content - Localized experience description.
 * @returns {JSX.Element} Work experience brand card.
 */
function BrandCard({ brand, content }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <article className="obsidian-card p-6 sm:p-8 flex items-center justify-between gap-6 transition-all duration-300 hover:border-primary-container/50 hover:bg-surface-container-high/70">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-label-sm text-primary uppercase">{content.eyebrow}</span>
        <h3 className="font-display text-headline-md text-on-surface">{brand.name}</h3>
        <p className="font-sans text-body-sm text-on-surface-variant">{content.description}</p>
      </div>

      <div className="w-20 h-20 rounded-xl bg-surface-container-lowest border border-hairline flex items-center justify-center shrink-0 p-3 overflow-hidden">
        {!logoError ? (
          <Image
            src={brand.logo}
            alt={brand.name}
            width={64}
            height={64}
            onError={() => setLogoError(true)}
            className="w-14 h-14 object-contain"
          />
        ) : (
          <span
            className={`font-display text-headline-sm tracking-tight ${
              brand.accent === 'primary' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {brand.name}
          </span>
        )}
      </div>
    </article>
  );
}

/**
 * Career experience section ("04 // Carreira") highlighting Pedro Fonseca's
 * work experience at O2B and Dotz.
 *
 * @returns {JSX.Element} Work experience section.
 */
export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section
      id="experiencia"
      aria-label={t.experience.title}
      className="w-full bg-canvas border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <SectionHeader eyebrow={t.experience.indexLabel} title={t.experience.title} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_BRANDS.map((brand) => (
            <BrandCard key={brand.id} brand={brand} content={t.experience.items[brand.id]} />
          ))}
        </div>
      </div>
    </section>
  );
}
