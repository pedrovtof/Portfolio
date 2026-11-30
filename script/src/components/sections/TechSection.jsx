'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TECH_STACK } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

/**
 * Individual technology card displaying the real technology icon inside a
 * recessed studio icon well with a crisp monospace badge fallback.
 *
 * @param {object} props - Component properties.
 * @param {{ id: string, name: string, badge: string, iconPath: string }} props.tech - Technology metadata.
 * @param {string} props.category - Localized role/category subtitle.
 * @returns {JSX.Element} Technology stack card.
 */
function TechCard({ tech, category }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="obsidian-card group p-6 flex flex-col items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary-container/50 hover:bg-surface-container-high/80">
      <div className="w-12 h-12 rounded-lg bg-surface-container-lowest border border-hairline flex items-center justify-center text-primary group-hover:scale-105 group-hover:border-primary-container/40 transition-all overflow-hidden">
        {!imgFailed ? (
          <Image
            src={tech.iconPath}
            alt={tech.name}
            width={28}
            height={28}
            onError={() => setImgFailed(true)}
            className="w-7 h-7 object-contain"
          />
        ) : (
          <span className="font-mono text-label-md font-bold text-primary">{tech.badge}</span>
        )}
      </div>
      <div>
        <h3 className="font-sans text-title-md text-on-surface">{tech.name}</h3>
        <p className="font-mono text-label-sm text-on-surface-variant mt-1">{category}</p>
      </div>
    </article>
  );
}

/**
 * Technical stack section ("02 // Stack Técnica") presenting core languages,
 * frameworks, and relational database engines in a responsive 2/3/4-column grid.
 *
 * @returns {JSX.Element} Technologies portfolio section.
 */
export function TechSection() {
  const { t } = useLanguage();

  return (
    <section
      id="tecnologias"
      aria-label={t.tech.title}
      className="w-full bg-canvas border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <SectionHeader
          eyebrow={t.tech.indexLabel}
          title={t.tech.title}
          description={t.tech.description}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {TECH_STACK.map((tech) => (
            <TechCard key={tech.id} tech={tech} category={t.tech.categories[tech.id]} />
          ))}
        </div>
      </div>
    </section>
  );
}
