import { describe, expect, it } from 'vitest';
import {
  EXPERIENCE_BRANDS,
  NAV_SECTION_IDS,
  PROJECTS_META,
  TECH_GROUPS,
  TECH_STACK,
} from '@/data/portfolioData';
import { SUPPORTED_LOCALES, getTranslations, translations } from '@/data/translations';

/**
 * Recursively collects sorted dot-delimited object keys for structural comparison.
 *
 * @param {object} obj - Nested dictionary object.
 * @param {string} [prefix=''] - Current key path prefix.
 * @returns {string[]} Sorted list of leaf key paths.
 */
function collectKeyPaths(obj, prefix = '') {
  return Object.entries(obj)
    .flatMap(([key, value]) => {
      const next = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return collectKeyPaths(value, next);
      }
      return [next];
    })
    .sort();
}

describe('translations dictionary synchronization', () => {
  it('keeps pt-BR, en, and es structurally 100% synchronized', () => {
    const baselineKeys = collectKeyPaths(translations['pt-BR']);

    for (const locale of SUPPORTED_LOCALES) {
      expect(collectKeyPaths(translations[locale])).toEqual(baselineKeys);
    }
  });

  it('covers every navigation anchor, tech group, tech item, project, and experience brand in every locale', () => {
    for (const locale of SUPPORTED_LOCALES) {
      const bundle = getTranslations(locale);

      for (const anchor of NAV_SECTION_IDS) {
        expect(bundle.nav.links[anchor]).toBeTruthy();
      }

      for (const group of TECH_GROUPS) {
        expect(bundle.tech.groups[group.id]).toBeTruthy();
      }

      for (const tech of TECH_STACK) {
        expect(bundle.tech.categories[tech.id]).toBeTruthy();
      }

      for (const project of PROJECTS_META) {
        const entry = bundle.projects.items[project.id];
        expect(entry?.name).toBeTruthy();
        expect(entry?.summary).toBeTruthy();
        expect(entry?.description).toBeTruthy();
        expect(bundle.projects.statusLabels[project.statusType]).toBeTruthy();
      }

      for (const brand of EXPERIENCE_BRANDS) {
        const exp = bundle.experience.items[brand.id];
        expect(exp?.companyName).toBeTruthy();
        expect(exp?.eyebrow).toBeTruthy();
        expect(exp?.period).toBeTruthy();
        expect(exp?.location).toBeTruthy();
        expect(exp?.roles.length).toBeGreaterThan(0);
      }

      expect(bundle.about.location).toBe('Mogi das Cruzes, SP');
      expect(bundle.hero.roles).toHaveLength(3);
      expect(bundle.contact.submitButton).toBeTruthy();
      expect(bundle.contact.submittingButton).toBeTruthy();
      expect(bundle.contact.openGmail).toBeTruthy();
      expect(bundle.contact.openEmailClient).toBeTruthy();
      expect(bundle.contact.copyMessage).toBeTruthy();
      expect(bundle.contact.copiedMessage).toBeTruthy();
      expect(bundle.contact.copyEmail).toBeTruthy();
      expect(bundle.contact.copiedEmail).toBeTruthy();
      expect(bundle.contact.copyError).toBeTruthy();
      expect(bundle.contact.feedback.success).toBeTruthy();
      expect(bundle.contact.feedback.error).toBeTruthy();
    }
  });

  it('falls back to pt-BR for unsupported locales', () => {
    expect(getTranslations('fr-FR')).toBe(translations['pt-BR']);
  });
});
