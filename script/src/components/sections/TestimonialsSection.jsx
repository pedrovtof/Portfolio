'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { PORTFOLIO_PHOTOS } from '@/data/portfolioData';
import { useLanguage } from '@/providers/LanguageProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';

/**
 * Formats a 1-based counter index with a leading zero (e.g., "01").
 *
 * @param {number} value - Positive integer to format.
 * @returns {string} Zero-padded two-digit string.
 */
function formatCounter(value) {
  return String(value).padStart(2, '0');
}

/**
 * Testimonials carousel section ("05 // Depoimentos") displaying peer
 * recommendations with accessible previous/next navigation and a live
 * monospace position indicator (e.g., "01 / 01").
 *
 * @param {object} [props] - Optional component properties.
 * @param {Array<{ id: string, name: string, role: string, company: string, avatar?: string, quote: string }>} [props.items] - Optional testimonial list override.
 * @returns {JSX.Element} Recommendations carousel section.
 */
export function TestimonialsSection({ items }) {
  const { t } = useLanguage();
  const testimonials = items && items.length > 0 ? items : t.testimonials.items;
  const total = testimonials.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState({});

  const safeIndex = activeIndex < total ? activeIndex : 0;
  const current = testimonials[safeIndex];
  const hasMultiple = total > 1;

  const handlePrevious = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const avatarSrc = current.avatar || PORTFOLIO_PHOTOS.fallbackAvatar;
  const initials = current.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <section
      id="recomendacoes"
      aria-label={t.testimonials.title}
      className="w-full bg-surface-container-low border-t border-hairline/60 py-16 lg:py-24"
    >
      <div className="max-w-studio mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <SectionHeader
          eyebrow={t.testimonials.indexLabel}
          title={t.testimonials.title}
          rightSlot={
            <>
              <button
                id="rec-prev"
                type="button"
                onClick={handlePrevious}
                disabled={!hasMultiple}
                aria-label={t.testimonials.prevLabel}
                className="w-10 h-10 rounded-lg bg-surface-container border border-hairline flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span
                id="rec-counter"
                aria-live="polite"
                className="font-mono text-label-sm text-on-surface-variant px-2"
              >
                {`${formatCounter(safeIndex + 1)} / ${formatCounter(total)}`}
              </span>
              <button
                id="rec-next"
                type="button"
                onClick={handleNext}
                disabled={!hasMultiple}
                aria-label={t.testimonials.nextLabel}
                className="w-10 h-10 rounded-lg bg-surface-container border border-hairline flex items-center justify-center text-on-surface-variant hover:bg-primary-container hover:border-primary-container hover:text-on-primary-container disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          }
        />

        <div className="obsidian-card p-6 sm:p-8 lg:p-12 flex flex-col gap-8">
          <Quote className="w-9 h-9 text-primary" aria-hidden="true" />

          <blockquote
            id="rec-quote"
            className="font-sans text-body-lg text-on-surface leading-relaxed max-w-4xl"
          >
            {`“${current.quote}”`}
          </blockquote>

          <div className="flex items-center gap-4 pt-2">
            <div className="relative w-14 h-14 rounded-full overflow-hidden bg-surface-container-high border border-hairline shrink-0 flex items-center justify-center">
              {!failedAvatars[current.id] ? (
                <Image
                  src={avatarSrc}
                  alt={current.name}
                  fill
                  onError={() =>
                    setFailedAvatars((prev) => ({ ...prev, [current.id]: true }))
                  }
                  className="object-cover"
                  sizes="56px"
                />
              ) : (
                <span className="font-mono text-label-md text-primary">{initials}</span>
              )}
            </div>
            <div>
              <p id="rec-name" className="font-sans text-title-md text-on-surface">
                {current.name}
              </p>
              <p id="rec-role" className="font-mono text-label-md text-primary">
                {`${current.role} • ${current.company}`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
