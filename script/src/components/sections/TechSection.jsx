'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TECH_GROUPS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

/**
 * Individual technology card displaying a real PNG icon inside a recessed
 * studio icon well when available, or a crisp monospace badge when no static
 * asset is configured or when image loading fails.
 *
 * @param {object} props - Component properties.
 * @param {{ id: string, name: string, badge: string, iconPath: string | null }} props.tech - Technology metadata.
 * @param {string} props.category - Localized role/category subtitle.
 * @returns {JSX.Element} Technology stack card.
 */
function TechCard({ tech, category }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(tech.iconPath) && !imgFailed;

  return (
    <article className="obsidian-card group p-5 sm:p-6 flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary-container/50 hover:bg-surface-container-high/80">
      <div className="w-12 h-12 rounded-lg bg-surface-container-lowest border border-hairline flex items-center justify-center text-primary group-hover:scale-105 group-hover:border-primary-container/40 transition-all overflow-hidden shrink-0">
        {showImage ? (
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
      <div className="min-w-0">
        <h4 className="font-sans text-title-md text-on-surface leading-snug">{tech.name}</h4>
        <p className="font-mono text-label-sm text-on-surface-variant mt-1 leading-snug">
          {category}
        </p>
      </div>
    </article>
  );
}

/**
 * Technical stack section ("02 // Stack Técnica") presenting core backend,
 * frontend, database, cloud/DevOps, architecture, observability, and AI-First
 * capabilities organized into four domain groups.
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

        <div className="flex flex-col gap-10">
          {TECH_GROUPS.map((group) => {
            const isFourColumn = group.items.length === 4;
            const gridClass = isFourColumn
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';

            return (
              <div key={group.id} className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <h3 className="font-mono text-label-md text-primary uppercase shrink-0">
                    {`// ${t.tech.groups[group.id]}`}
                  </h3>
                  <div className="h-px flex-1 bg-hairline/70" aria-hidden="true" />
                  <span className="font-mono text-label-sm text-on-surface-variant">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className={gridClass}>
                  {group.items.map((tech) => (
                    <TechCard
                      key={tech.id}
                      tech={tech}
                      category={t.tech.categories[tech.id]}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
