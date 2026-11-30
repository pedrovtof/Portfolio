'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Code2, ExternalLink, X } from 'lucide-react';

/**
 * Accessible detail modal for portfolio projects displaying the full project
 * description, preview screenshot, technology stack badges, and external links.
 * Supports closing via Escape key, close button, or backdrop click.
 *
 * @param {object} props - Component properties.
 * @param {object | null} props.project - Active project view model, or null when closed.
 * @param {object} props.labels - Localized UI labels for modal buttons and headings.
 * @param {() => void} props.onClose - Callback fired when the modal closes.
 * @returns {JSX.Element | null} Project modal dialog when active.
 */
export function ProjectModal({ project, labels, onClose }) {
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

  const isInProgress = project.statusType === 'inProgress';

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
              className={`inline-flex w-fit px-2.5 py-1 rounded font-mono text-label-sm ${
                isInProgress
                  ? 'bg-tertiary-container/20 text-tertiary'
                  : 'bg-primary-container/20 text-primary'
              }`}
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
          <Image
            src={project.preview}
            alt={project.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 720px"
          />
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
              <span
                key={tech.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-container-lowest border border-hairline font-mono text-label-sm text-on-surface-variant"
              >
                <Image
                  src={tech.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="w-4 h-4 object-contain"
                />
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-hairline">
          <a
            href={project.linkCode}
            target="_blank"
            rel="noopener noreferrer"
            className="obsidian-btn-secondary"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            {labels.codeButton}
          </a>
          <a
            href={project.linkDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="obsidian-btn-primary"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {labels.demoButton}
          </a>
        </div>
      </div>
    </div>
  );
}
