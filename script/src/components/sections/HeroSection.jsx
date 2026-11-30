'use client';

import Image from 'next/image';
import { ArrowDown, Cloud, Code2, Database } from 'lucide-react';
import { PORTFOLIO_PHOTOS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';

/**
 * Hero banner section implementing the Obsidian Studio above-the-fold layout.
 * Presents availability status, display typography, engineering role chips,
 * primary/secondary CTAs, ambient cyan radial glows, and Pedro Fonseca's
 * workstation portrait framed with a floating cloud infrastructure highlight.
 *
 * @returns {JSX.Element} Portfolio hero section.
 */
export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.hero.name}
      className="relative w-full bg-canvas py-16 lg:py-24 overflow-hidden"
    >
      {/* Ambient cyan radial glow behind hero typography */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-primary-container/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-studio mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Live availability pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container/90 border border-hairline shadow-obsidian-card">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
            <span className="font-mono text-label-sm text-primary uppercase">
              {t.hero.availability}
            </span>
          </div>

          {/* Editorial display heading */}
          <div className="flex flex-col gap-2">
            <p className="font-mono text-label-md text-primary tracking-wider uppercase">
              {t.hero.prefix}
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              {t.hero.name}
            </h1>
          </div>

          {/* Engineering role chips */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-4 py-2 rounded-lg bg-surface-container/90 border border-hairline text-on-surface font-mono text-label-md flex items-center gap-2 shadow-obsidian-card">
              <Code2 className="w-4 h-4 text-primary" aria-hidden="true" />
              {t.hero.roles[0]}
            </span>
            <span className="px-4 py-2 rounded-lg bg-surface-container/90 border border-hairline text-on-surface font-mono text-label-md flex items-center gap-2 shadow-obsidian-card">
              <Database className="w-4 h-4 text-primary" aria-hidden="true" />
              {t.hero.roles[1]}
            </span>
          </div>

          <p className="font-sans text-body-lg text-on-surface-variant max-w-xl">
            {t.hero.subtitle}
          </p>

          {/* Primary & secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a href="#projetos" className="obsidian-btn-primary">
              {t.hero.ctaProjects}
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <a href="#contato" className="obsidian-btn-secondary">
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        {/* Right editorial portrait column */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-primary-container/15 rounded-full blur-3xl scale-90 pointer-events-none"
          />
          <div className="relative w-full max-w-md aspect-[4/5] rounded-xl p-1.5 bg-gradient-to-br from-primary-container/40 via-hairline to-surface-container-lowest border border-hairline shadow-obsidian-card">
            <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-surface-container-lowest">
              <Image
                src={PORTFOLIO_PHOTOS.hero}
                alt={t.hero.portraitAlt}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 90vw, 420px"
              />
            </div>

            {/* Floating Cloud Infrastructure metric badge */}
            <div className="obsidian-card absolute -bottom-4 -left-2 sm:-left-4 bg-surface-container/95 px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-container/15 border border-primary-container/30 flex items-center justify-center text-primary shrink-0">
                <Cloud className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-label-sm text-on-surface-variant uppercase">
                  {t.hero.badgeLabel}
                </p>
                <p className="font-sans text-body-sm font-semibold text-on-surface">
                  {t.hero.badgeValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
