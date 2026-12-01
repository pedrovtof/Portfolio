# PT-BR

Esse projeto, assim como os mencionados, utiliza ferramentas como Docker, Kong API Gateway e provedores de nuvem sem quaisquer afiliações, exceto os mencionados na lista abaixo.

Lista:

* Nenhuma exceção até o momento.

## Introdução

O código contido neste repositório corresponde ao **Portfólio de Pedro Fonseca — Desenvolvedor Back-end, DBA / DBRE Multicloud e Engenharia DevOps & AI-First** (`v2.0.0`), localizado em `script/`.

A aplicação foi reconstruída sobre **Next.js 15 (App Router)**, **React 19**, **JavaScript** e **Tailwind CSS**, utilizando tokens semânticos de design próprios em Dark/Light Mode (Google Stitch MCP `projects/10916442710989272651`), preservando os 29 ativos reais do portfólio, com suporte a **tema escuro/claro**, **três idiomas (`pt-BR`, `en`, `es`)** com sincronização automática de `document.title`, navegação flutuante com **scroll spy**, **stack técnica agrupada em 4 domínios (22 tecnologias)**, **vitrine 2x2 de 4 projetos em destaque** (`Easy Fin`, `Selo Fácil`, `Nievo-AI` e `Nievo-Sofia`) com arte esquemática `ProjectArtwork` e modal interativo acessível, **linha do tempo profissional multi-cargo (`Dotz`, `Navya — Projeto Selo Fácil` e `O2B`) com formação, idiomas e certificações**, carrossel acessível de recomendações e endpoint dedicado **`POST /api/contact`**.

---

## Tecnologias

Principais linguagens e estilização:

* JavaScript (ESM)
* Tailwind CSS (tokens semânticos de design em CSS variables)
* CSS

Principais frameworks e runtime:

* Node.js (20+)
* Next.js 15 (App Router)
* React 19

Principais bibliotecas e ferramentas de qualidade:

* `lucide-react` (ícones vetoriais)
* `vitest` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom` (suíte com 11 arquivos e 40 testes automatizados)
* `eslint` + `eslint-config-next` (`next/core-web-vitals`)
* `postcss` + `autoprefixer`

Principais auxiliares:

* Visual Studio Code
* npm
* GitHub Actions (`.github/workflows/nextjs.yml`)

### Versionamento (`script/package.json`)

```json
"dependencies": {
  "lucide-react": "^0.475.0",
  "next": "^15.5.12",
  "react": "^19.1.2",
  "react-dom": "^19.1.2"
},
"devDependencies": {
  "@eslint/eslintrc": "^3.3.0",
  "@testing-library/jest-dom": "^6.6.3",
  "@testing-library/react": "^16.3.0",
  "@testing-library/user-event": "^14.6.1",
  "@vitejs/plugin-react": "^4.3.4",
  "autoprefixer": "^10.4.20",
  "eslint": "^9.22.0",
  "eslint-config-next": "15.5.12",
  "jsdom": "^26.0.0",
  "postcss": "^8.5.3",
  "tailwindcss": "^3.4.17",
  "vitest": "^3.1.1"
}
```

*(No `script/package-lock.json`, o Next.js está resolvido na versão `15.5.29`.)*

---

## Endpoint `POST /api/contact`

A aplicação expõe um Route Handler stateless em `script/src/app/api/contact/route.js` com:

* **Contrato JSON**: `{ subject, name, email?, message, locale? }`
* **Proteções**: rate limiting em memória de **5 requisições a cada 60 segundos por IP** (`Retry-After`) e teto de **10 KB** (`10.240` bytes UTF-8)
* **Códigos de erro estruturados (`ContactErrorCode`)**: `1001 INVALID_JSON` (`400`), `1002 MISSING_REQUIRED_FIELDS` (`400`), `1003 INVALID_SUBJECT_LENGTH` (`400`), `1004 INVALID_NAME_LENGTH` (`400`), `1005 INVALID_MESSAGE_LENGTH` (`400`), `1006 INVALID_EMAIL_FORMAT` (`400`), `1007 PAYLOAD_TOO_LARGE` (`413`) e `1008 RATE_LIMIT_EXCEEDED` (`429`)
* **Resposta de sucesso (`200 OK`)**: retorna `requestId`, `recipient`, `formattedSubject`, `mailtoUrl` pré-formatado e `submittedAt`
* **Configuração opcional**: copie `script/.env.example` para definir `CONTACT_RECIPIENT_EMAIL` (padrão: `pedrovotf@gmail.com`)

---

## Como executar, testar e fazer build

Instale o [Node.js 20+](https://nodejs.org/en/download), acesse a pasta `script` e execute:

```bash
cd script
npm ci
```

Com as dependências instaladas, utilize os comandos abaixo:

| Comando | Finalidade |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento em `http://localhost:3000` |
| `npm run lint` | Executa a validação ESLint (`next/core-web-vitals`) |
| `npm test` | Executa a suíte completa Vitest + React Testing Library (`vitest run`) |
| `npm run build` | Gera o build de produção otimizado do Next.js (`/`, `/_not-found`, `/api/contact`) |
| `npm start` | Inicia o servidor de produção após o build |

Ao rodar `npm run dev`, a saída esperada indica o servidor ativo:

```bash
Next.js 15.5.29
   - Local:        http://localhost:3000
```

Abra `http://localhost:3000` no navegador para visualizar a aplicação.

---

## Documentação Técnica e Diagramas (MkDocs)

A arquitetura detalhada, os diagramas Mermaid e a coleção Postman estão versionados em `Documentation/config/`:

* [Índice da Documentação](Documentation/config/docs/index.md) (configuração MkDocs em [mkdocs.yml](Documentation/config/mkdocs.yml))
* [Arquitetura de Módulos e Componentes (`classDiagram`)](Documentation/config/docs/backend/domain/portfolio-architecture.md)
* [Contrato e Fluxo de `POST /api/contact` (`sequenceDiagram`)](Documentation/config/docs/api/endpoints/contact.md)
* [Coleção Postman v2.1.0, Ambiente `LOCAL` e Referência `cURL`](Documentation/config/docs/api/postman/index.md)
* [Casos de Uso do Portfólio (`flowchart LR`)](Documentation/config/docs/business-rules/portfolio-use-cases.md)
* [Política de Validação e Rate Limit (`flowchart TD`)](Documentation/config/docs/business-rules/contact-policy-decision-flow.md)

## Documentação oficial

* [Next.js (App Router)](https://nextjs.org/docs/app/getting-started/installation)
* [React](https://react.dev/)
* [Tailwind CSS](https://tailwindcss.com/docs)
* [Lucide Icons](https://lucide.dev/)
* [Vitest](https://vitest.dev/)
* [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
* [Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
* [npm](https://docs.npmjs.com/)
* [JavaScript (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

# EN

## Introduction

This project and any others mentioned may reference tools such as Docker, Kong API Gateway, and cloud providers without any affiliation, unless explicitly listed below.

This project has an official partnership with:

* None

The code in this repository is the **Portfolio of Pedro Fonseca — Backend Developer, Multicloud DBA / DBRE & DevOps / AI-First Engineer** (`v2.0.0`), located inside `script/`.

The application has been rebuilt using **Next.js 15 (App Router)**, **React 19**, **JavaScript**, and **Tailwind CSS**, using a custom dark/light design system built on semantic Tailwind CSS tokens (Google Stitch MCP `projects/10916442710989272651`), preserving all 29 original static assets, with **dark/light theme persistence**, **trilingual localization (`pt-BR`, `en`, `es`)** with automatic `document.title` sync, a floating glassmorphic **scroll-spy navbar**, a **4-domain grouped technical stack (22 technologies)**, a **2x2 showcase of 4 featured projects** (`Easy Fin`, `Selo Fácil`, `Nievo-AI`, and `Nievo-Sofia`) with bespoke `ProjectArtwork` schematics and an accessible detail modal, a **reverse-chronological multi-role career timeline (`Dotz`, `Navya — Projeto Selo Fácil`, and `O2B`) with education, languages, and certifications**, an accessible recommendations carousel, and a dedicated **`POST /api/contact`** API endpoint.

## Technologies

Main languages and styling:

* JavaScript (ESM)
* Tailwind CSS (semantic CSS variable design tokens)
* CSS

Main frameworks and runtime:

* Node.js (20+)
* Next.js 15 (App Router)
* React 19

Key libraries and quality tooling:

* `lucide-react` (vector iconography)
* `vitest` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom` (11 test suites / 40 automated tests)
* `eslint` + `eslint-config-next` (`next/core-web-vitals`)
* `postcss` + `autoprefixer`

Development tools:

* Visual Studio Code
* npm
* GitHub Actions (`.github/workflows/nextjs.yml`)

### Versioning (`script/package.json`)

```json
"dependencies": {
  "lucide-react": "^0.475.0",
  "next": "^15.5.12",
  "react": "^19.1.2",
  "react-dom": "^19.1.2"
},
"devDependencies": {
  "@eslint/eslintrc": "^3.3.0",
  "@testing-library/jest-dom": "^6.6.3",
  "@testing-library/react": "^16.3.0",
  "@testing-library/user-event": "^14.6.1",
  "@vitejs/plugin-react": "^4.3.4",
  "autoprefixer": "^10.4.20",
  "eslint": "^9.22.0",
  "eslint-config-next": "15.5.12",
  "jsdom": "^26.0.0",
  "postcss": "^8.5.3",
  "tailwindcss": "^3.4.17",
  "vitest": "^3.1.1"
}
```

*(Next.js resolves to `15.5.29` in `script/package-lock.json`.)*

## `POST /api/contact` Endpoint

The app exposes a stateless Next.js App Router handler at `script/src/app/api/contact/route.js`:

* **JSON Contract**: `{ subject, name, email?, message, locale? }`
* **Guards**: in-memory sliding-window rate limiter (**5 requests / 60s per IP** with `Retry-After`) and a **10 KB** (`10,240` UTF-8 bytes) body size ceiling
* **Structured Error Codes (`ContactErrorCode`)**: `1001 INVALID_JSON` (`400`), `1002 MISSING_REQUIRED_FIELDS` (`400`), `1003 INVALID_SUBJECT_LENGTH` (`400`), `1004 INVALID_NAME_LENGTH` (`400`), `1005 INVALID_MESSAGE_LENGTH` (`400`), `1006 INVALID_EMAIL_FORMAT` (`400`), `1007 PAYLOAD_TOO_LARGE` (`413`), and `1008 RATE_LIMIT_EXCEEDED` (`429`)
* **Success Response (`200 OK`)**: returns `requestId`, `recipient`, `formattedSubject`, a ready-to-open `mailtoUrl`, and `submittedAt`
* **Optional Configuration**: reference `script/.env.example` to set `CONTACT_RECIPIENT_EMAIL` (defaults to `pedrovotf@gmail.com`)

## How to Run, Test & Build

Install [Node.js 20+](https://nodejs.org/en/download), navigate to the `script` folder, and install dependencies:

```bash
cd script
npm ci
```

Available commands:

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the local development server at `http://localhost:3000` |
| `npm run lint` | Runs ESLint validation (`next/core-web-vitals`) |
| `npm test` | Runs the full Vitest + React Testing Library suite (`vitest run`) |
| `npm run build` | Builds the production Next.js bundle (`/`, `/_not-found`, `/api/contact`) |
| `npm start` | Starts the production server after building |

When running `npm run dev`, you should see:

```bash
Next.js 15.5.29
   - Local:        http://localhost:3000
```

Open `http://localhost:3000` in your browser to access the application.

## Technical Documentation & Diagrams (MkDocs)

Full architecture docs, Mermaid diagrams, and Postman artifacts are available under `Documentation/config/`:

* [Documentation Home](Documentation/config/docs/index.md) (MkDocs configuration at [mkdocs.yml](Documentation/config/mkdocs.yml))
* [Module & Component Architecture (`classDiagram`)](Documentation/config/docs/backend/domain/portfolio-architecture.md)
* [`POST /api/contact` Contract & Sequence (`sequenceDiagram`)](Documentation/config/docs/api/endpoints/contact.md)
* [Postman v2.1.0 Collection, `LOCAL` Environment & `cURL` Reference](Documentation/config/docs/api/postman/index.md)
* [Portfolio Use Cases (`flowchart LR`)](Documentation/config/docs/business-rules/portfolio-use-cases.md)
* [Contact Validation & Rate-Limit Policy (`flowchart TD`)](Documentation/config/docs/business-rules/contact-policy-decision-flow.md)

## Official Documentation

* [Next.js (App Router)](https://nextjs.org/docs/app/getting-started/installation)
* [React](https://react.dev/)
* [Tailwind CSS](https://tailwindcss.com/docs)
* [Lucide Icons](https://lucide.dev/)
* [Vitest](https://vitest.dev/)
* [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
* [Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
* [npm](https://docs.npmjs.com/)
* [JavaScript (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
