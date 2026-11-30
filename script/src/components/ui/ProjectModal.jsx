'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Code2, ExternalLink, Lock, X } from 'lucide-react';
import { ProjectArtwork } from '@/components/ui/ProjectArtwork';

/**
 * Returns the Obsidian Studio status badge class palette for a project status type.
 *
 * @param {'active' | 'production' | 'inProgress'} statusType - Project lifecycle status key.
 * @returns {string} Tailwind utility classes for status badge styling.
 */
function getStatusBadgeClasses(statusType) {
  if (statusType === 'inProgress') {
    return 'bg-tertiary-container/20 text-tertiary border border-tertiary-container/30';
  }
  if (statusType === 'production') {
    return 'bg-primary-container/25 text-primary border border-primary-container/40';
  }
  return 'bg-primary-container/15 text-primary border border-primary-container/30';
}

/**
 * Renders an individual technology chip inside the project modal with its
 * static icon when configured and a monospace badge fallback when absent
 * or when image loading fails.
 *
 * @param {object} props - Component properties.
 * @param {{ name: string, icon: string | null, badge: string }} props.tech - Technology descriptor.
 * @returns {JSX.Element} Technology pill badge.
 */
function ProjectTechChip({ tech }) {
  const [iconFailed, setIconFailed] = useState(false);
  const showIcon = Boolean(tech.icon) && !iconFailed;

  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant">
      {showIcon ? (
        <Image
          src={tech.icon}
          alt=""
          width={16}
          height={16}
          onError={() => setIconFailed(true)}
          className="w-4 h-4 object-contain"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center min-w-[1.5rem] h-4 px-1 rounded bg-primary-container/15 text-primary font-mono text-[10px] font-semibold leading-none"
        >
          {tech.badge}
        </span>
      )}
      {tech.name}
    </span>
  );
}

/**
 * Accessible detail modal for portfolio projects displaying the full project
 * description, preview screenshot or bespoke Obsidian Studio architectural artwork,
 * technology stack badges (icon or monospace fallback), and external/privacy actions.
 * Supports closing via Escape key, close button, or backdrop click.
 *
 * @param {object} props - Component properties.
 * @param {object | null} props.project - Active project view model, or null when closed.
 * @param {object} props.labels - Localized UI labels for modal buttons and headings.
 * @param {() => void} props.onClose - Callback fired when the modal closes.
 * @returns {JSX.Element | null} Project modal dialog when active.
 */
export function ProjectModal({ project, labels, onClose }) {
  const [previewFailed, setPreviewFailed] = useState(false);

  useEffect(() => {
    setPreviewFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const showScreenshot = Boolean(project.preview) && !previewFailed;
  const externalActionLabel = project.isPrivateCode
    ? labels.liveSiteButton
    : labels.demoButton;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-canvas/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="obsidian-card relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface-container p-6 sm:p-8 flex flex-col gap-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span
              className={`inline-flex w-fit px-2.5 py-1 rounded font-mono text-label-sm ${getStatusBadgeClasses(
                project.statusType
              )}`}
            >
              {project.statusLabel}
            </span>
            <h3
              id="project-modal-title"
              className="font-display text-headline-md text-on-surface"
            >
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeModalLabel}
            className="w-10 h-10 rounded-lg bg-surface-container-lowest border border-hairline flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:border-primary-container/50 transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-surface-container-lowest border border-hairline">
          {showScreenshot ? (
            <Image
              src={project.preview}
              alt={project.name}
              fill
              onError={() => setPreviewFailed(true)}
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 720px"
            />
          ) : (
            <ProjectArtwork type={project.artworkType} variant="large" />
          )}
        </div>

        <p className="font-sans text-body-md text-on-surface-variant leading-relaxed">
          {project.description}
        </p>

        <div className="flex flex-col gap-3">
          <h4 className="font-mono text-label-sm text-primary uppercase">
            {labels.modalTechTitle}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <ProjectTechChip key={tech.name} tech={tech} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-hairline">
          {project.linkCode ? (
            <a
              href={project.linkCode}
              target="_blank"
              rel="noopener noreferrer"
              className="obsidian-btn-secondary"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
              {labels.codeButton}
            </a>
          ) : project.isPrivateCode ? (
            <span className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant">
              <Lock className="w-4 h-4 text-primary" aria-hidden="true" />
              {labels.privateCodeLabel}
            </span>
          ) : null}

          {project.linkDemo ? (
            <a
              href={project.linkDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="obsidian-btn-primary"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              {externalActionLabel}
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
