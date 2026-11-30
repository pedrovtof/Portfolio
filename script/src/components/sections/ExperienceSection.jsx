'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Award, BadgeCheck, Calendar, Globe, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS_META, EXPERIENCE_BRANDS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

/**
 * Work experience timeline card displaying company branding (static logo with
 * graceful typographic fallback or monogram badge), tenure metadata, and
 * chronological role progressions with concise engineering impact highlights.
 *
 * @param {object} props - Component properties.
 * @param {{ id: string, name: string, logo: string | null, monogram: string, accent: string }} props.brand - Brand visual metadata.
 * @param {{ companyName: string, eyebrow: string, period: string, location: string, roles: Array<{ title: string, period: string, current: boolean, highlights: string[] }> }} props.content - Localized experience details.
 * @returns {JSX.Element} Work experience brand card.
 */
function ExperienceCard({ brand, content }) {
  const [logoError, setLogoError] = useState(false);
  const showLogo = Boolean(brand.logo) && !logoError;
  const fallbackLabel = brand.logo ? brand.name : brand.monogram;

  return (
    <article className="obsidian-card p-6 sm:p-8 flex flex-col gap-6 transition-all duration-300 hover:border-primary-container/50 hover:bg-surface-container-high/50">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-hairline/70">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-surface-container-lowest border border-hairline flex items-center justify-center shrink-0 p-2.5 overflow-hidden">
            {showLogo ? (
              <Image
                src={brand.logo}
                alt={brand.name}
                width={56}
                height={56}
                onError={() => setLogoError(true)}
                className="w-12 h-12 object-contain"
              />
            ) : (
              <span
                className={`font-display text-title-md tracking-tight ${
                  brand.accent === 'primary' ? 'text-primary' : 'text-on-surface'
                }`}
              >
                {fallbackLabel}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm text-primary uppercase">
              {content.eyebrow}
            </span>
            <h3 className="font-display text-headline-sm sm:text-headline-md text-on-surface">
              {content.companyName}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end font-mono text-label-sm text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            {content.period}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            {content.location}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {content.roles.map((role, index) => (
          <div
            key={role.title}
            className={`relative flex flex-col gap-3 ${
              content.roles.length > 1
                ? 'pl-5 border-l-2 border-hairline/80'
                : ''
            }`}
          >
            {content.roles.length > 1 ? (
              <span
                aria-hidden="true"
                className={`w-2.5 h-2.5 rounded-full absolute -left-[6px] top-1.5 ${
                  role.current
                    ? 'bg-primary-container ring-4 ring-primary-container/20'
                    : index === 0
                      ? 'bg-primary'
                      : 'bg-outline-variant'
                }`}
              />
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-title-md text-on-surface">{role.title}</h4>
              <span
                className={`px-2.5 py-0.5 rounded font-mono text-label-sm ${
                  role.current
                    ? 'bg-primary-container/20 text-primary border border-primary-container/30'
                    : 'bg-surface-container-lowest text-on-surface-variant border border-hairline'
                }`}
              >
                {role.period}
              </span>
            </div>

            <ul className="flex flex-col gap-2">
              {role.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-sans text-body-sm text-on-surface-variant leading-relaxed"
                >
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-primary-container/80 mt-2 shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </article>
  );
}

/**
 * Career experience, education, languages, and certifications section
 * ("04 // Carreira & Formação") showcasing Pedro Fonseca's progression across
 * Dotz, Navya (Projeto Selo Fácil), and O2B alongside academic credentials.
 *
 * @returns {JSX.Element} Work experience and credentials section.
 */
export function ExperienceSection() {
  const { t } = useLanguage();
  const { credentials } = t.experience;

  return (
    <section
      id="experiencia"
      aria-label={t.experience.title}
      className="w-full bg-canvas border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <SectionHeader
          eyebrow={t.experience.indexLabel}
          title={t.experience.title}
          description={t.experience.description}
        />

        {/* Reverse-chronological career timeline */}
        <div className="flex flex-col gap-6">
          {EXPERIENCE_BRANDS.map((brand) => (
            <ExperienceCard
              key={brand.id}
              brand={brand}
              content={t.experience.items[brand.id]}
            />
          ))}
        </div>

        {/* Integrated Education, Languages & Certifications sub-block */}
        <div className="flex flex-col gap-6 pt-4">
          <div className="flex items-center gap-4">
            <h3 className="font-mono text-label-md text-primary uppercase shrink-0">
              {`// ${credentials.indexLabel}`}
            </h3>
            <div className="h-px flex-1 bg-hairline/70" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Academic degree & languages column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <article className="obsidian-card p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-label-sm text-primary uppercase">
                    <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{credentials.educationHeading}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded font-mono text-label-sm bg-primary-container/20 text-primary border border-primary-container/30">
                    {credentials.completedBadge}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h4 className="font-display text-title-md text-on-surface">
                    {credentials.degree}
                  </h4>
                  <p className="font-sans text-body-sm text-on-surface-variant">
                    {credentials.institution}
                  </p>
                  <p className="font-mono text-label-sm text-primary pt-1">
                    {credentials.period}
                  </p>
                </div>
              </article>

              <article className="obsidian-card p-6 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-label-sm text-primary uppercase">
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{credentials.languagesHeading}</span>
                </div>

                <ul className="flex flex-col gap-3">
                  {credentials.languages.map((lang) => (
                    <li
                      key={lang.name}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface-container-lowest border border-hairline px-3.5 py-2.5"
                    >
                      <span className="font-sans text-body-sm font-semibold text-on-surface">
                        {lang.name}
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        {lang.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            {/* Technical certifications column */}
            <article className="lg:col-span-7 obsidian-card p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-mono text-label-sm text-primary uppercase">
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{credentials.certificationsHeading}</span>
                </div>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {String(CERTIFICATIONS_META.length).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
                {CERTIFICATIONS_META.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-lg bg-surface-container-lowest border border-hairline p-4 flex items-start gap-3 hover:border-primary-container/40 transition-colors"
                  >
                    <BadgeCheck
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-sans text-body-sm font-medium text-on-surface leading-snug">
                        {cert.title}
                      </p>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
