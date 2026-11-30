# Changelog

All notable changes to this project will be documented in this file.

### Changelog

2026-11-30 - [NEW] - Recreate Pedro Fonseca Portfolio with Next.js 15 App Router, Obsidian Studio design system, contact API, and Vitest suite

Detalhes:

- Migrate script/ from legacy Next.js Pages Router components (script/src/core/ and script/src/pages/) to Next.js 15 App Router with Tailwind CSS and Obsidian Studio design system while preserving all real public assets and project links - pedrovotf - 2026-11-30 - N/A - PENDING
- Add POST /api/contact route handler (script/src/app/api/contact/route.js) with shared ContactErrorCode validation (1001-1008) and in-memory IP rate limiting (429) - pedrovotf - 2026-11-30 - N/A - PENDING
- Add ESLint flat config, script/.env.example template, and 8 Vitest + React Testing Library test suites covering validation, rate limiting, API route, UI sections, and full page rendering - pedrovotf - 2026-11-30 - N/A - PENDING

2026-11-30 - [OTHER] - Configure Nievo-AI submodule, agent symlinks, and project-scoped MCP templates

Detalhes:

- Add Nievo-AI submodule tracking branch develop in .gitmodules with relative symlinks for AI, .agents/agents, and .agents/skills - pedrovotf - 2026-11-30 - N/A - PENDING
- Add GEMINI.md project instructions, project-scoped .gitignore rules excluding local MCP secrets, mcp_secrets_example.txt, and .agents/plugins/nievo template manifests - pedrovotf - 2026-11-30 - N/A - PENDING
