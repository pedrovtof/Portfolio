'use client';

import Image from 'next/image';
import { PORTFOLIO_PHOTOS, SOCIAL_LINKS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SocialIcon } from '@/components/ui/SocialIcons';

/**
 * About section ("01 // Sobre mim") pairing Pedro Fonseca's outdoor editorial
 * portrait with his multi-paragraph career background and social profile links.
 *
 * @returns {JSX.Element} About Me portfolio section.
 */
export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="sobre-mim"
      aria-labelledby="about-heading"
      className="w-full bg-surface-container-low border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Editorial photo with bottom metadata overlay */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-surface-container-high border border-hairline shadow-obsidian-card">
            <Image
              src={PORTFOLIO_PHOTOS.about}
              alt={t.about.photoAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 440px"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/15 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2">
              <span className="font-mono text-label-sm text-primary uppercase">
                {t.about.indexLabel}
              </span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                {t.about.location}
              </span>
            </div>
          </div>
        </div>

        {/* Biography & social links */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-md text-primary uppercase">
              {t.about.eyebrow}
            </span>
            <h2
              id="about-heading"
              className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface"
            >
              {t.about.title}
            </h2>
          </div>

          <div className="flex flex-col gap-4 font-sans text-body-md text-on-surface-variant leading-relaxed">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3" aria-label={t.about.socialHeading}>
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="w-11 h-11 rounded-lg bg-surface-container border border-hairline flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container transition-all shadow-obsidian-card"
              >
                <SocialIcon name={social.icon} className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
