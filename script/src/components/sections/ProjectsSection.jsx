'use client';

import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS_META } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectArtwork } from '@/components/ui/ProjectArtwork';
import { ProjectModal } from '@/components/ui/ProjectModal';

/**
 * Returns the Obsidian Studio status badge styling for each lifecycle status.
 *
 * @param {'active' | 'production' | 'inProgress'} statusType - Project lifecycle status key.
 * @returns {string} Tailwind classes for the status badge.
 */
function getCardStatusClasses(statusType) {
  if (statusType === 'inProgress') {
    return 'bg-tertiary-container/20 text-tertiary border border-tertiary-container/30';
  }
  if (statusType === 'production') {
    return 'bg-primary-container/25 text-primary border border-primary-container/40';
  }
  return 'bg-primary-container/15 text-primary border border-primary-container/30';
}

/**
 * Portfolio projects section ("03 // Portfólio") showcasing four featured
 * software engineering projects in a balanced 2x2 grid with Obsidian Studio
 * status badges, bespoke architectural artwork, repository or privacy actions,
 * and an interactive detail modal.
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const externalLabel = project.isPrivateCode
              ? t.projects.liveSiteButton
              : t.projects.demoButton;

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
                  className="min-h-[12rem] w-full text-left bg-surface-container-lowest border-b border-hairline p-6 flex flex-col justify-between gap-4 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-container"
                >
                  <div className="flex items-center justify-between w-full relative z-10">
                    <span
                      className={`px-2.5 py-1 rounded font-mono text-label-sm ${getCardStatusClasses(
                        project.statusType
                      )}`}
                    >
                      {project.statusLabel}
                    </span>
                    <ArrowUpRight
                      className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <ProjectArtwork type={project.artworkType} variant="compact" />
                </button>

                {/* Project body and repository/production actions */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <p className="font-sans text-body-sm text-on-surface-variant leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-hairline/70">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.linkCode ? (
                        <a
                          href={project.linkCode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-colors"
                        >
                          <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {t.projects.codeButton}
                        </a>
                      ) : project.isPrivateCode ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant">
                          <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                          {t.projects.privateCodeLabel}
                        </span>
                      ) : null}

                      {project.linkDemo ? (
                        <a
                          href={project.linkDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          {externalLabel}
                        </a>
                      ) : null}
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
          privateCodeLabel: t.projects.privateCodeLabel,
          demoButton: t.projects.demoButton,
          liveSiteButton: t.projects.liveSiteButton,
          modalTechTitle: t.projects.modalTechTitle,
          closeModalLabel: t.projects.closeModalLabel,
        }}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
