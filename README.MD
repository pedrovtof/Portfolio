# PT-BR

Esse projeto, assim como os mencionados, utiliza ferramentas como Docker, Kong API Gateway e provedores de nuvem sem quaisquer afiliações, exceto os mencionados na lista abaixo.

Lista:

* Nenhuma exceção até o momento.

## Introdução

O código contido neste repositório corresponde ao **Portfólio de Pedro Fonseca — Desenvolvedor Back-end, DBA / DBRE Multicloud e Engenharia DevOps & AI-First** (`v2.0.0`), localizado em `script/`.

A aplicação foi reconstruída sobre **Next.js 15 (App Router)**, **React 19**, **JavaScript** e **Tailwind CSS**, utilizando tokens semânticos de design próprios em Dark/Light Mode (Google Stitch MCP `projects/10916442710989272651`), preservando os 29 ativos reais do portfólio, com suporte a **tema escuro/claro**, **três idiomas (`pt-BR`, `en`, `es`)** com sincronização automática de `document.title`, navegação flutuante com **scroll spy**, **stack técnica agrupada em 4 domínios (22 tecnologias)**, **vitrine 2x2 de 4 projetos em destaque** (`Easy Fin`, `Selo Fácil`, `Nievo-AI` e `Nievo-Sofia`) com arte esquemática `ProjectArtwork` e modal interativo acessível, **linha do tempo profissional multi-cargo (`Dotz`, `Navya — Projeto Selo Fácil` e `O2B`) com formação, idiomas e certificações**, carrossel acessível de recomendações e **formulário de contato validado no navegador que abre uma tela de composição pré-preenchida do Gmail Web em nova aba, apoiado por fallbacks de `mailto:`, cópia da mensagem e cópia do e-mail em 1 clique**, em um site estático e totalmente client-side, sem API HTTP interna.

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
* `vitest` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom` (suíte com 9 arquivos e 56 testes automatizados)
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

## Formulário de contato (client-side, sem API)

O portfólio é um site **estático e totalmente client-side**, sem nenhuma API HTTP interna. O formulário da seção de contato (`script/src/components/sections/ContactSection.jsx`) funciona assim:

* **Validação síncrona no navegador** (`script/src/lib/contactValidation.js`): `sanitizeText` limpa os campos e `validateContactPayload` aplica os limites de `CONTACT_LIMITS`, acumulando erros por campo com os códigos `1002 MISSING_REQUIRED_FIELDS`, `1003 INVALID_SUBJECT_LENGTH`, `1004 INVALID_NAME_LENGTH`, `1005 INVALID_MESSAGE_LENGTH` e `1006 INVALID_EMAIL_FORMAT`, com mensagens em `pt-BR`, `en` e `es`
* **Abertura pré-preenchida no Gmail Web em nova aba**: com os dados válidos, `buildContactGmailComposeUrl` gera a URL single-encoded (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`) com prefixo de assunto localizado, e `openGmailComposeUrl` executa `window.open(gmailUrl, '_blank')` dentro do gesto de envio (validando prefixo, query não vazia, ausência de `\r`/`\n`, detectando bloqueio real de pop-up sem passar `'noopener'` na feature string e neutralizando reverse tabnabbing via `openedWindow.opener = null`)
* **Fallbacks de envio, cópia e proteção contra duplo envio**: `buildContactMailtoUrl` e `buildContactCopyText` preparam o link `mailto:` e o texto pronto para colar (`copyTextToClipboard` usa `navigator.clipboard.writeText` com fallback para `<textarea readonly>` + `document.execCommand('copy')` e limpeza no `finally`). Se o pop-up for bloqueado ou `onOpenGmail` retornar `false`/lançar exceção, o formulário **preserva os dados digitados**, mantém o botão habilitado e exibe alerta acessível (`role="alert"`) com 3 ações: **Abrir no Gmail** (`target="_blank" rel="noopener noreferrer"`), **Abrir cliente de e-mail** (`mailto:`) e **Copiar mensagem**. Em sucesso, limpa o formulário, ativa o cooldown de `2000ms` (`CONTACT_SUBMIT_COOLDOWN_MS`, com `aria-busy="true"` e `Loader2`) e exibe aviso `role="status"` com as mesmas 3 ações
* **Contato direto em 1 clique e limpeza de timers**: a barra direta abaixo do botão mantém sempre visível o link `mailto:pedrovotf@gmail.com` ao lado do botão **Copiar e-mail** em 1 clique (confirmação visual de `2500ms` via `COPY_FEEDBACK_DURATION_MS` ou aviso `copyError`), com limpeza de todos os 3 timers e da guarda de montagem (`isMountedRef`) no `unmount`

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
| `npm run build` | Gera o build de produção otimizado do Next.js (`/`, `/_not-found`) |
| `npm start` | Inicia o servidor de produção após o build |

Ao rodar `npm run dev`, a saída esperada indica o servidor ativo:

```bash
Next.js 15.5.29
   - Local:        http://localhost:3000
```

Abra `http://localhost:3000` no navegador para visualizar a aplicação.

---

## Documentação Técnica e Diagramas (MkDocs)

A arquitetura detalhada e os diagramas Mermaid estão versionados em `Documentation/config/`:

* [Índice da Documentação](Documentation/config/docs/index.md) (configuração MkDocs em [mkdocs.yml](Documentation/config/mkdocs.yml))
* [Arquitetura de Módulos e Componentes (`classDiagram`)](Documentation/config/docs/backend/domain/portfolio-architecture.md)
* [Casos de Uso do Portfólio (`flowchart LR`)](Documentation/config/docs/business-rules/portfolio-use-cases.md)
* [Validação Client-Side, Gmail Web e Fallbacks (Contato) (`flowchart TD`)](Documentation/config/docs/business-rules/contact-policy-decision-flow.md)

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

The application has been rebuilt using **Next.js 15 (App Router)**, **React 19**, **JavaScript**, and **Tailwind CSS**, using a custom dark/light design system built on semantic Tailwind CSS tokens (Google Stitch MCP `projects/10916442710989272651`), preserving all 29 original static assets, with **dark/light theme persistence**, **trilingual localization (`pt-BR`, `en`, `es`)** with automatic `document.title` sync, a floating glassmorphic **scroll-spy navbar**, a **4-domain grouped technical stack (22 technologies)**, a **2x2 showcase of 4 featured projects** (`Easy Fin`, `Selo Fácil`, `Nievo-AI`, and `Nievo-Sofia`) with bespoke `ProjectArtwork` schematics and an accessible detail modal, a **reverse-chronological multi-role career timeline (`Dotz`, `Navya — Projeto Selo Fácil`, and `O2B`) with education, languages, and certifications**, an accessible recommendations carousel, and a **browser-validated contact form that opens a pre-filled Gmail Web compose screen in a new tab backed by `mailto:`, copy-message, and 1-click copy-email fallbacks**, all in a static, fully client-side site with no internal HTTP API.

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
* `vitest` + `@testing-library/react` + `@testing-library/user-event` + `@testing-library/jest-dom` + `jsdom` (9 test suites / 56 automated tests)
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

## Contact Form (Client-Side, No API)

The portfolio is a **static, fully client-side** site with no internal HTTP API. The contact section form (`script/src/components/sections/ContactSection.jsx`) works as follows:

* **Synchronous in-browser validation** (`script/src/lib/contactValidation.js`): `sanitizeText` cleans each field and `validateContactPayload` enforces `CONTACT_LIMITS`, collecting per-field errors with codes `1002 MISSING_REQUIRED_FIELDS`, `1003 INVALID_SUBJECT_LENGTH`, `1004 INVALID_NAME_LENGTH`, `1005 INVALID_MESSAGE_LENGTH`, and `1006 INVALID_EMAIL_FORMAT`, with messages in `pt-BR`, `en`, and `es`
* **Pre-filled Gmail Web compose in a new tab**: once the input is valid, `buildContactGmailComposeUrl` builds a single-encoded URL (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`) with a localized subject prefix, and `openGmailComposeUrl` invokes `window.open(gmailUrl, '_blank')` inside the submit gesture (guarding prefix, non-empty query, and `\r`/`\n` injection, detecting real popup blocking by omitting `'noopener'` from the feature string, and neutralizing reverse tabnabbing via `openedWindow.opener = null`)
* **Fallback actions, clipboard copy & double-submit cooldown**: `buildContactMailtoUrl` and `buildContactCopyText` prepare the `mailto:` fallback and ready-to-paste text (`copyTextToClipboard` tries `navigator.clipboard.writeText` first and falls back to an off-screen `<textarea readonly>` + `document.execCommand('copy')` with `finally` cleanup). If a popup blocker intervenes or `onOpenGmail` returns `false`/throws, the form **preserves all entered inputs**, keeps the submit button enabled, and shows an accessible alert (`role="alert"`) with 3 actions: **Open in Gmail** (`target="_blank" rel="noopener noreferrer"`), **Open email client** (`mailto:`), and **Copy message**. On success, it clears the fields, applies a `2000ms` cooldown (`CONTACT_SUBMIT_COOLDOWN_MS`, with `aria-busy="true"` and `Loader2`), and shows a `role="status"` notice with the same 3 actions
* **1-click direct contact & unmount cleanup**: the always-visible direct bar keeps the `mailto:pedrovotf@gmail.com` link alongside a 1-click **Copy email** button (`2500ms` confirmation via `COPY_FEEDBACK_DURATION_MS` or `copyError` notice), clearing all 3 timers and the mount guard (`isMountedRef`) on unmount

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
| `npm run build` | Builds the production Next.js bundle (`/`, `/_not-found`) |
| `npm start` | Starts the production server after building |

When running `npm run dev`, you should see:

```bash
Next.js 15.5.29
   - Local:        http://localhost:3000
```

Open `http://localhost:3000` in your browser to access the application.

## Technical Documentation & Diagrams (MkDocs)

Full architecture docs and Mermaid diagrams are available under `Documentation/config/`:

* [Documentation Home](Documentation/config/docs/index.md) (MkDocs configuration at [mkdocs.yml](Documentation/config/mkdocs.yml))
* [Module & Component Architecture (`classDiagram`)](Documentation/config/docs/backend/domain/portfolio-architecture.md)
* [Portfolio Use Cases (`flowchart LR`)](Documentation/config/docs/business-rules/portfolio-use-cases.md)
* [Client-Side Contact Validation, Gmail Web & Fallbacks (`flowchart TD`)](Documentation/config/docs/business-rules/contact-policy-decision-flow.md)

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
