'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks which page section is currently visible within the viewport
 * using IntersectionObserver with a scroll-position fallback for smooth
 * active state highlighting in the floating navigation bar.
 *
 * @param {string[]} sectionIds - Ordered list of section DOM element IDs to observe.
 * @returns {string} Currently active section ID (or empty string near top of page).
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !Array.isArray(sectionIds) || sectionIds.length === 0) {
      return undefined;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) {
      return undefined;
    }

    const updateFromScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
        return;
      }

      const scrollMarker = window.scrollY + 220;
      let current = '';

      for (const el of elements) {
        if (el.offsetTop <= scrollMarker) {
          current = el.id;
        }
      }

      setActiveSection(current);
    };

    let observer;
    if (typeof window.IntersectionObserver === 'function') {
      observer = new window.IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            setActiveSection(visible[0].target.id);
          } else if (window.scrollY < 160) {
            setActiveSection('');
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.35, 0.6],
        }
      );

      elements.forEach((el) => observer.observe(el));
    }

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();

    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      if (observer) {
        observer.disconnect();
      }
    };
  }, [sectionIds]);

  return activeSection;
}
