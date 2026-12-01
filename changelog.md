# Changelog

All notable changes to this project will be documented in this file.

### Changelog

2026-12-01 - [NEW] - Switch contact form to Gmail Web compose with mailto and clipboard copy fallbacks

Detalhes:

- Add Gmail Web compose URL builder (buildContactGmailComposeUrl), popup-safe opener (openGmailComposeUrl), message formatter (formatContactMessageParts), clipboard payload builder (buildContactCopyText), and Clipboard API + textarea fallback helper (copyTextToClipboard) in script/src/lib/contactValidation.js - pedrovotf - 2026-12-01 - N/A - PENDING
- Update ContactSection.jsx to launch Gmail Web compose synchronously on submit with CONTACT_SUBMIT_COOLDOWN_MS (2000ms), add banner fallback actions (Open in Gmail, Open email client, Copy message) plus 1-click Copy email button with COPY_FEEDBACK_DURATION_MS (2500ms) and unmount timer/mount-ref cleanup - pedrovotf - 2026-12-01 - N/A - PENDING
- Add localized contact action and feedback translations across pt-BR, en, and es in script/src/data/translations.js and expand Vitest coverage (9 suites, 56 passing tests) in contactValidation.test.js, ContactSection.test.jsx, and translations.test.js - pedrovotf - 2026-12-01 - N/A - PENDING
- Synchronize MkDocs architecture, use-case, decision-flow diagrams, navigation, and README.MD (PT-BR and EN) with the Gmail Web compose flow, fallback actions, and updated test counts - pedrovotf - 2026-12-01 - N/A - PENDING

2026-12-01 - [FIX] - Fix client-side mailto launch, error handling, and submission cooldown in contact form

Detalhes:

- Replace transient hidden anchor click in openMailtoUrl (script/src/lib/contactValidation.js) with direct window.location.href assignment inside try/catch with target window and CRLF validation - pedrovotf - 2026-12-01 - N/A - PENDING
- Add MAILTO_COOLDOWN_MS (2000ms) double-submit guard with unmount cleanup and error handling preserving form inputs with accessible role="alert" and clickable mailto fallback link in ContactSection.jsx - pedrovotf - 2026-12-01 - N/A - PENDING
- Add localized submittingButton and feedback.error translations (pt-BR, en, es), disabled utility styles for .btn-primary in globals.css, and update Vitest suites (9 files, 46 passing tests) - pedrovotf - 2026-12-01 - N/A - PENDING
- Synchronize MkDocs diagrams and docs (contact-policy-decision-flow.md, portfolio-architecture.md, portfolio-use-cases.md, index.md) and README.MD with the updated mailto flow, error resilience, cooldown, and test counts - pedrovotf - 2026-12-01 - N/A - PENDING

2026-12-01 - [OTHER] - Ignore editor-specific .vscode directory

Detalhes:

- Add .vscode/ to .gitignore so local editor settings are never committed - pedrovotf - 2026-12-01 - N/A - PENDING

2026-11-30 - [REFACTOR] - Remove internal contact API and rate limiter, making the contact form fully client-side via mailto

Detalhes:

- Remove the internal POST /api/contact route, the in-memory rate limiter (rateLimit.js), their test suites, and script/.env.example - pedrovotf - 2026-11-30 - N/A - PENDING
- Validate the contact form synchronously on the client and open the visitor's email client directly through openMailtoUrl in contactValidation.js, showing a fallback mailto link and resetting the form; drop server-only validation codes (1001, 1007, 1008) and maxBodyBytes - pedrovotf - 2026-11-30 - N/A - PENDING
- Remove submittingButton and networkError translations and update the success message in pt-BR, en, and es; update ContactSection and contactValidation tests (9 suites, 40 passing tests) - pedrovotf - 2026-11-30 - N/A - PENDING
- Remove the contact endpoint and Postman documentation from MkDocs and update portfolio-architecture.md, contact-policy-decision-flow.md, portfolio-use-cases.md, index.md, mkdocs.yml, and README.MD to describe the client-side mailto contact flow - pedrovotf - 2026-12-01 - N/A - PENDING

2026-11-30 - [DOC] - Align MkDocs, README, and changelog with semantic Tailwind CSS design tokens

Detalhes:

- Update Documentation/config/mkdocs.yml, Documentation/config/docs/index.md, portfolio-architecture.md, portfolio-use-cases.md, and README.MD to reference semantic Tailwind CSS design tokens (surface-card, nav-pill, form-input, btn-primary, btn-secondary) - pedrovotf - 2026-11-30 - N/A - PENDING
- Standardize historical design system phrasing in changelog.md to reference the custom Tailwind CSS design system consistently - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [REFACTOR] - Standardize semantic CSS utility tokens and clean footer tagline across locales

Detalhes:

- Rename custom CSS utility classes and Tailwind shadow tokens to semantic names (surface-card, nav-pill, form-input, btn-primary, btn-secondary, shadow-surface-card, shadow-nav-pill) across globals.css, tailwind.config.mjs, and UI components - pedrovotf - 2026-11-30 - N/A - PENDING
- Simplify localized footer tagline across pt-BR, en, and es in translations.js and clean component JSDoc/comments - pedrovotf - 2026-11-30 - N/A - PENDING
- Add regression assertions in PortfolioPage.test.jsx verifying clean localized footer rendering across all supported languages (11 suites, 40 passing tests) - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [DOC] - Synchronize MkDocs architecture, use cases, and README with 2026 portfolio profile

Detalhes:

- Update Documentation/config/docs/index.md, portfolio-architecture.md, and portfolio-use-cases.md to document the 2026 profile, ProjectArtwork component, LanguageProvider document.title sync, grouped tech domains, multi-role experience timeline, and expanded 11-suite test coverage - pedrovotf - 2026-11-30 - N/A - PENDING
- Update README.MD (PT-BR and EN sections) to align project overview, tech stack summary, featured projects, career timeline, and test counts - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [NEW] - Update portfolio 2026 profile, grouped tech stack, featured projects artwork, multi-role experience, and Vitest suites

Detalhes:

- Update portfolio data and i18n translations (pt-BR, en, es) with Pedro Fonseca 2026 profile (Backend Developer at Dotz, Multicloud DBA/DBRE, DevOps & AI-First), 4 tech domains (22 technologies), 4 featured projects (Easy Fin, Selo Facil, Nievo-AI, Nievo-Sofia), reverse-chronological multi-role timeline (Dotz, Navya, O2B), and credentials block - pedrovotf - 2026-11-30 - N/A - PENDING
- Add ProjectArtwork schematic component, auto-sync document.title in LanguageProvider, update SEO metadata in RootLayout, and refine HeroSection, TechSection, ProjectsSection, ProjectModal, and ExperienceSection - pedrovotf - 2026-11-30 - N/A - PENDING
- Add Vitest suites for TechSection, ExperienceSection, and translations, and update PortfolioPage and ProjectsSection tests (11 files, 40 passing tests) - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [DOC] - Add MkDocs documentation, Mermaid diagrams, Postman LOCAL collection, and update README

Detalhes:

- Create MkDocs portal configuration (Documentation/config/mkdocs.yml) and Mermaid documentation covering architecture class diagram, POST /api/contact sequence diagram, portfolio use cases, and contact policy decision flow - pedrovotf - 2026-11-30 - N/A - PENDING
- Add Postman v2.1.0 collection and LOCAL environment JSON templates with cURL documentation under Documentation/config/docs/api/postman/ - pedrovotf - 2026-11-30 - N/A - PENDING
- Update README.MD in PT-BR and EN with the Next.js 15 App Router architecture, custom Tailwind CSS design system, testing commands, and documentation map - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [NEW] - Recreate Pedro Fonseca Portfolio with Next.js 15 App Router, custom Tailwind CSS design system, contact API, and Vitest suite

Detalhes:

- Migrate script/ from legacy Next.js Pages Router components (script/src/core/ and script/src/pages/) to Next.js 15 App Router with custom Tailwind CSS design system while preserving all real public assets and project links - pedrovotf - 2026-11-30 - N/A - PENDING
- Add POST /api/contact route handler (script/src/app/api/contact/route.js) with shared ContactErrorCode validation (1001-1008) and in-memory IP rate limiting (429) - pedrovotf - 2026-11-30 - N/A - PENDING
- Add ESLint flat config, script/.env.example template, and 8 Vitest + React Testing Library test suites covering validation, rate limiting, API route, UI sections, and full page rendering - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [OTHER] - Configure Nievo-AI submodule, agent symlinks, and project-scoped MCP templates

Detalhes:

- Add Nievo-AI submodule tracking branch develop in .gitmodules with relative symlinks for AI, .agents/agents, and .agents/skills - pedrovotf - 2026-11-30 - N/A - PENDING
- Add GEMINI.md project instructions, project-scoped .gitignore rules excluding local MCP secrets, mcp_secrets_example.txt, and .agents/plugins/nievo template manifests - pedrovotf - 2026-11-30 - N/A - PENDING
