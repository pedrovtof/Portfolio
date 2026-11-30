'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { PROJECTS_META } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectModal } from '@/components/ui/ProjectModal';

/**
 * Renders the bespoke Obsidian Studio technical graphic for each project card header.
 *
 * @param {object} props - Component properties.
 * @param {'budgetChart' | 'portfolioCode' | 'bhaskaraFormula'} props.type - Artwork variant identifier.
 * @returns {JSX.Element} Decorative project card artwork.
 */
function ProjectArtwork({ type }) {
  if (type === 'budgetChart') {
    return (
      <svg aria-hidden="true" className="w-full h-16 text-primary/50" fill="none" viewBox="0 0 240 60">
        <path
          d="M0 45 L40 38 L80 42 L120 22 L160 28 L200 12 L240 18"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <circle cx="120" cy="22" fill="currentColor" r="3.5" />
        <circle cx="200" cy="12" fill="currentColor" r="3.5" />
      </svg>
    );
  }

  if (type === 'portfolioCode') {
    return (
      <div className="flex flex-col gap-1.5 font-mono text-label-sm text-on-surface-variant/80">
        <span>&lt;Portfolio /&gt;</span>
        <span className="text-primary">Next.js + TailwindCSS</span>
      </div>
    );
  }

  return (
    <div className="font-mono text-label-md text-primary/80">
      x = (-b ± √Δ) / 2a
    </div>
  );
}

/**
 * Portfolio projects section ("03 // Portfólio") showcasing featured software
 * projects with Obsidian Studio status badges, direct Code/Demo links, and an
 * interactive detail modal displaying real screenshots and full tech stacks.
 *
 * @returns {JSX.Element} Projects showcase section.
 */
export function ProjectsSection() {
  const { t } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const projects = PROJECTS_META.map((meta) => {
    const localized = t.projects.items[meta.id];
    return {
      ...meta,
      name: localized.name,
      summary: localized.summary,
      description: localized.description,
      statusLabel: t.projects.statusLabels[meta.statusType],
    };
  });

  const activeProject = projects.find((item) => item.id === selectedProjectId) || null;

  return (
    <section
      id="projetos"
      aria-label={t.projects.title}
      className="w-full bg-surface-container-low border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <SectionHeader
          eyebrow={t.projects.indexLabel}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => {
            const isInProgress = project.statusType === 'inProgress';
            return (
              <article
                key={project.id}
                className="obsidian-card group overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary-container/50"
              >
                {/* Clickable visual header opens detailed modal */}
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  aria-label={`${t.projects.detailsButton}: ${project.name}`}
                  className="h-44 w-full text-left bg-surface-container-lowest border-b border-hairline p-6 flex flex-col justify-between relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-container"
                >
                  <div className="flex items-center justify-between w-full relative z-10">
                    <span
                      className={`px-2.5 py-1 rounded font-mono text-label-sm ${
                        isInProgress
                          ? 'bg-tertiary-container/20 text-tertiary'
                          : 'bg-primary-container/20 text-primary'
                      }`}
                    >
                      {project.statusLabel}
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <ProjectArtwork type={project.artworkType} />
                </button>

                {/* Project body and external repository/demo actions */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <p className="font-sans text-body-sm text-on-surface-variant">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-hairline/70">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.linkCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.projects.codeButton}
                      </a>
                      <a
                        href={project.linkDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.projects.demoButton}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="font-mono text-label-sm text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded px-1"
                    >
                      {t.projects.detailsButton}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        labels={{
          codeButton: t.projects.codeButton,
          demoButton: t.projects.demoButton,
          modalTechTitle: t.projects.modalTechTitle,
          closeModalLabel: t.projects.closeModalLabel,
        }}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
