# Pedro Fonseca Portfolio — Documentação Técnica

Bem-vindo à documentação arquitetural do **Pedro Fonseca Portfolio** (`v2.0.0`), recriado em `script/` com **Next.js 15 (App Router)**, **React 19**, **JavaScript**, **Tailwind CSS** e **Vitest + React Testing Library**, utilizando um Design System próprio com tokens semânticos Dark/Light.

---

## 1. Visão Geral da Arquitetura

O portfólio apresenta a trajetória profissional de Pedro Fonseca como **Desenvolvedor Back-end** (Dotz), **DBA / DBRE Multicloud** (GCP, OCI e AWS) e engenheiro **DevOps & AI-First**, combinando uma experiência editorial responsiva (stack técnica em 4 domínios, 4 projetos em destaque, linha do tempo profissional multi-cargo e bloco de formação, idiomas e certificações) com um endpoint dedicado de validação e contato (`POST /api/contact`).

| Dimensão | Especificação |
| :--- | :--- |
| **Aplicação Web** | Next.js `^15.5.12` (lockfile `15.5.29`, App Router) e React `^19.1.2` (`19.3.1`) |
| **Linguagem e Estilo** | JavaScript (ESM), Tailwind CSS `^3.4.17` (`3.4.19`) e `lucide-react` |
| **Design System** | Tokens semânticos próprios em CSS variables e Tailwind CSS (Google Stitch MCP `projects/10916442710989272651`) — Dark Mode padrão + paleta harmônica Light Mode |
| **Tipografia** | `Space Grotesk` (display), `Inter` (corpo/UI) e `JetBrains Mono` (índices técnicos e badges) via `next/font/google` |
| **Internacionalização** | Suporte nativo a `pt-BR`, `en` e `es` com persistência em `localStorage` (`portfolio-locale`), atualização de `<html lang>` e sincronização automática de `document.title` (`meta.title`) |
| **Tema** | Alternância Dark/Light com persistência em `localStorage` (`portfolio-theme`) |
| **Endpoint HTTP** | `POST /api/contact` com rate limiting em memória (5 req / 60s por IP), limite de 10 KB, sanitização, códigos de erro estruturados e geração de `mailtoUrl` |
| **Banco de Dados** | **Não aplicável** — aplicação stateless sem persistência SQL/NoSQL ou migrações (sem diagrama DBML) |
| **Ativos Estáticos** | 29 ativos reais preservados em `script/public/` (`favicon.ico`, retratos, previews de projetos, logos de empresas e ícones de tecnologias) |
| **Qualidade e CI** | ESLint (`next/core-web-vitals`), Vitest + React Testing Library (11 suítes / 40 testes) e workflow `.github/workflows/nextjs.yml` (Node 20) |

---

## 2. Design System e Tokens Visuais

O sistema visual do portfólio (originado no projeto Stitch MCP `projects/10916442710989272651`) é definido por variáveis CSS RGB em `script/src/app/globals.css` e mapeado para tokens semânticos em `script/tailwind.config.mjs`:

- **Superfícies tonais alternadas**: `canvas`, `surface-container-low`, `surface-container`, `surface-container-high` e `surface-container-lowest`, criando separação visual limpa entre as seis seções editoriais sem poluição visual.
- **Acentos e estados**: `primary` / `primary-container` (ciano técnico para CTAs, estado ativo e indicadores de nuvem), `tertiary` / `tertiary-container` (âmbar para projetos em construção) e `error` / `error-container` (alertas acessíveis de validação).
- **Componentes utilitários**: `.nav-pill` (navbar flutuante glassmórfica), `.surface-card` (cartões com highlight superior e backdrop blur), `.form-input`, `.btn-primary` e `.btn-secondary`.
- **Respeito a acessibilidade**: suporte a `prefers-reduced-motion`, atributos ARIA (`aria-current`, `aria-live`, `aria-invalid`, `aria-describedby`, `role="dialog"`, `role="alert"`, `role="status"`) e fechamento por tecla `Escape` em menus e modais.

---

## 3. Mapa da Documentação

| Seção | Documento | Conteúdo Principal |
| :--- | :--- | :--- |
| **Arquitetura** | [Módulos e Componentes](backend/domain/portfolio-architecture.md) | Diagramas de classe (`classDiagram`) da camada de API/domínio (`route.js`, `contactValidation.js`, `rateLimit.js`) e da camada App Router/Providers/UI |
| **API** | [POST /api/contact](api/endpoints/contact.md) | Diagrama de sequência (`sequenceDiagram`), contrato JSON, limites, catálogo completo de erros `ContactErrorCode` (`1001`–`1008`) e cabeçalhos |
| **API / Postman** | [Coleção Postman (LOCAL e cURL)](api/postman/index.md) | Artefatos Postman v2.1.0 (`Portfolio.postman_collection.json`), ambiente `LOCAL` (`LOCAL.postman_environment.json`) e referência completa de comandos `cURL` |
| **Regras de Negócio** | [Casos de Uso do Portfólio](business-rules/portfolio-use-cases.md) | Diagrama de casos de uso (`flowchart LR`) cobrindo navegação com scroll spy, tema, idioma, projetos/modal, recomendações e contato |
| **Regras de Negócio** | [Política de Validação e Rate Limit](business-rules/contact-policy-decision-flow.md) | Fluxograma de decisão (`flowchart TD`) detalhando todas as portas de proteção, validação acumulativa e respostas de `POST /api/contact` |

---

## 4. Estrutura do Código-Fonte (`script/`)

```text
script/
├── public/                              # 29 ativos reais (favicon, retratos, projetos, marcas, tech e social)
├── src/
│   ├── app/
│   │   ├── api/contact/route.js         # Route Handler POST /api/contact
│   │   ├── globals.css                  # Tokens CSS semânticos (dark/light) e utilitários
│   │   ├── layout.jsx                   # RootLayout (fontes Google + AppProviders)
│   │   └── page.jsx                     # Composição das seções da landing page
│   ├── components/
│   │   ├── layout/                      # Navbar.jsx e Footer.jsx
│   │   ├── sections/                    # Hero, About, Tech, Projects, Experience, Testimonials, Contact
│   │   └── ui/                          # SectionHeader.jsx, ProjectArtwork.jsx, ProjectModal.jsx, SocialIcons.jsx
│   ├── data/
│   │   ├── portfolioData.js             # Catálogo estático (links, fotos, TECH_GROUPS, projetos, marcas e certificações)
│   │   └── translations.js              # Dicionário i18n (pt-BR, en, es) e getTranslations()
│   ├── hooks/
│   │   └── useActiveSection.js          # Scroll spy via IntersectionObserver + fallback scroll
│   ├── lib/
│   │   ├── contactValidation.js         # ContactErrorCode, CONTACT_LIMITS, sanitizeText, validação e mailto
│   │   └── rateLimit.js                 # Rate limiter sliding-window em memória (5 req / 60s)
│   ├── providers/
│   │   ├── AppProviders.jsx             # Composição de contextos client-side
│   │   ├── ThemeProvider.jsx            # Estado de tema dark/light e persistência localStorage
│   │   └── LanguageProvider.jsx         # Estado de idioma, sincronização de document.title e persistência localStorage
│   └── __tests__/                       # 11 suítes Vitest + React Testing Library (40 testes)
├── .env.example                         # Modelo não sensível (CONTACT_RECIPIENT_EMAIL)
├── eslint.config.mjs                    # Configuração ESLint Flat Compat (next/core-web-vitals)
├── next.config.mjs                      # Configuração Next.js (reactStrictMode, images.unoptimized)
├── tailwind.config.mjs                  # Mapeamento de tokens semânticos de design
└── vitest.config.mjs                    # Configuração Vitest + jsdom + alias @/
```
