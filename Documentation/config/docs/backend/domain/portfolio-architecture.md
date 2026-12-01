# Arquitetura de Módulos e Componentes

## 1. Visão Geral

O **Pedro Fonseca Portfolio** adota uma arquitetura modular sobre **Next.js 15 App Router**, separando responsabilidades em duas fronteiras claras:

1. **Camada de Domínio de Contato e Catálogos (`src/lib/` e `src/data/`)**: concentra as regras de validação e sanitização executadas no navegador, os códigos de erro de negócio (`ContactErrorCode`), a formatação compartilhada (`formatContactMessageParts`), os builders e acionadores de composição no **Gmail Web** (`buildContactGmailComposeUrl`, `openGmailComposeUrl`), fallback `mailto:` (`buildContactMailtoUrl`, `openMailtoUrl`), cópia para a área de transferência (`buildContactCopyText`, `copyTextToClipboard`) e os catálogos imutáveis de dados e traduções.
2. **Camada de Aplicação, Estado Global, Hooks e UI (`src/app/`, `src/providers/`, `src/hooks/` e `src/components/`)**: compõe o layout raiz com tipografia personalizada (`Space Grotesk`, `Inter` e `JetBrains Mono`), provê tema e internacionalização via React Context, observa a seção ativa com `useActiveSection` e renderiza todas as seções e componentes reutilizáveis.

A aplicação é **estática e totalmente client-side**: não expõe nenhuma API HTTP interna (o build gera apenas as rotas estáticas `/` e `/_not-found`) e não utiliza banco de dados SQL/NoSQL ou migrações.

---

## 2. Arquitetura e Diagramas de Classe

### 2.1 Domínio de Contato Client-Side e Catálogos

```mermaid
classDiagram
    direction TB

    class ContactValidationService {
        <<service>>
        -RegExp EMAIL_PATTERN
        -Map LOCALIZED_ERROR_MESSAGES
        -Map SUBJECT_PREFIX_BY_LOCALE
        -Map COPY_LABELS_BY_LOCALE
        -String GMAIL_COMPOSE_BASE_URL
        -formatContactMessageParts(params: ContactParams) FormattedMessageParts
        +sanitizeText(value: unknown) String
        +getContactErrorMessage(errorCode: String, locale: String) String
        +validateContactPayload(payload: Object, locale: String) ValidationOutcome
        +buildContactMailtoUrl(params: ContactParams) MailtoDetails
        +buildContactGmailComposeUrl(params: ContactParams) GmailComposeDetails
        +buildContactCopyText(params: ContactParams) String
        +openGmailComposeUrl(gmailUrl: String, targetWindow: Object) boolean
        +copyTextToClipboard(text: String, targetNavigator: Object, targetDocument: Object) Promise~boolean~
        +openMailtoUrl(mailtoUrl: String, targetWindow: Object) boolean
    }

    class ContactErrorCode {
        <<value_object>>
        +ErrorDescriptor MISSING_REQUIRED_FIELDS
        +ErrorDescriptor INVALID_SUBJECT_LENGTH
        +ErrorDescriptor INVALID_NAME_LENGTH
        +ErrorDescriptor INVALID_MESSAGE_LENGTH
        +ErrorDescriptor INVALID_EMAIL_FORMAT
    }

    class CONTACT_LIMITS {
        <<value_object>>
        +int subjectMin
        +int subjectMax
        +int nameMin
        +int nameMax
        +int messageMin
        +int messageMax
        +int emailMax
    }

    class PortfolioDataCatalog {
        <<value_object>>
        +String DEFAULT_CONTACT_EMAIL
        +Object PORTFOLIO_PHOTOS
        +List~String~ NAV_SECTION_IDS
        +List~Object~ SOCIAL_LINKS
        +List~Object~ TECH_GROUPS
        +List~Object~ TECH_STACK
        +List~Object~ PROJECTS_META
        +List~Object~ EXPERIENCE_BRANDS
        +List~Object~ CERTIFICATIONS_META
    }

    class TranslationsCatalog {
        <<value_object>>
        +List~String~ SUPPORTED_LOCALES
        +List~Object~ LOCALE_OPTIONS
        +Map translations
        +getTranslations(locale: String) Object
    }

    class ContactSection {
        <<service>>
        +int CONTACT_SUBMIT_COOLDOWN_MS
        +int COPY_FEEDBACK_DURATION_MS
        -Object form
        -Map fieldErrors
        -Object statusFeedback
        -boolean isSubmitting
        -String messageCopyStatus
        -String emailCopyStatus
        -Object isMountedRef
        -Object cooldownTimerRef
        -Object copyMessageTimerRef
        -Object copyEmailTimerRef
        -handleFieldChange(field: String) Function
        -handleCopyMessage() Promise~void~
        -handleCopyEmail() Promise~void~
        -handleSubmit(event: FormEvent) void
        +ContactSection(onOpenGmail: Function, onCopyText: Function) JSX
    }

    ContactSection ..> ContactValidationService : valida, abre Gmail Web, gera fallbacks e copia
    ContactSection ..> PortfolioDataCatalog : usa DEFAULT_CONTACT_EMAIL
    ContactSection ..> TranslationsCatalog : textos e feedback localizados
    ContactValidationService ..> ContactErrorCode : referencia descritores
    ContactValidationService ..> CONTACT_LIMITS : aplica limites de tamanho
    ContactValidationService ..> PortfolioDataCatalog : fallback de destinatario
```

### 2.2 Camada de Aplicação, Providers, Hooks e Componentes UI

```mermaid
classDiagram
    direction TB

    class RootLayout {
        <<controller>>
        +Object metadata
        +RootLayout(children: ReactNode) JSX
    }

    class AppProviders {
        <<service>>
        +AppProviders(children: ReactNode) JSX
    }

    class ThemeProvider {
        <<service>>
        -String THEME_STORAGE_KEY
        -String DEFAULT_THEME
        -String theme
        +boolean isDark
        +toggleTheme() void
        +setTheme(nextTheme: String) void
        +useTheme() ThemeContext
    }

    class LanguageProvider {
        <<service>>
        -String LOCALE_STORAGE_KEY
        -String DEFAULT_LOCALE
        -String locale
        +Object t
        -applyDocumentLocale(locale: String) void
        +setLocale(nextLocale: String) void
        +useLanguage() LanguageContext
    }

    class UseActiveSectionHook {
        <<service>>
        -String activeSection
        +useActiveSection(sectionIds: List~String~) String
    }

    class HomePage {
        <<controller>>
        +HomePage() JSX
    }

    class Navbar {
        <<service>>
        -boolean mobileMenuOpen
        -boolean langMenuOpen
        +Navbar() JSX
    }

    class Footer {
        <<service>>
        +Footer() JSX
    }

    class HeroSection {
        <<service>>
        -List~Component~ ROLE_ICONS
        +HeroSection() JSX
    }

    class AboutSection {
        <<service>>
        +AboutSection() JSX
    }

    class TechSection {
        <<service>>
        +TechSection() JSX
    }

    class ProjectsSection {
        <<service>>
        -String selectedProjectId
        -getCardStatusClasses(statusType: String) String
        +ProjectsSection() JSX
    }

    class ExperienceSection {
        <<service>>
        +ExperienceSection() JSX
    }

    class TestimonialsSection {
        <<service>>
        -int activeIndex
        -Map failedAvatars
        +TestimonialsSection(items: List~Object~) JSX
    }

    class ContactSection {
        <<service>>
        +int CONTACT_SUBMIT_COOLDOWN_MS
        +int COPY_FEEDBACK_DURATION_MS
        -Object form
        -Map fieldErrors
        -Object statusFeedback
        -boolean isSubmitting
        -String messageCopyStatus
        -String emailCopyStatus
        -Object isMountedRef
        -Object cooldownTimerRef
        -Object copyMessageTimerRef
        -Object copyEmailTimerRef
        +ContactSection(onOpenGmail: Function, onCopyText: Function) JSX
    }

    class SectionHeader {
        <<value_object>>
        +SectionHeader(eyebrow: String, title: String, description: String, rightSlot: ReactNode) JSX
    }

    class ProjectArtwork {
        <<value_object>>
        +ProjectArtwork(type: String, variant: String) JSX
    }

    class ProjectModal {
        <<service>>
        -boolean previewFailed
        -getStatusBadgeClasses(statusType: String) String
        +ProjectModal(project: Object, labels: Object, onClose: Function) JSX
    }

    class SocialIcon {
        <<value_object>>
        +SocialIcon(name: String, className: String) JSX
    }

    class ContactValidationService {
        <<service>>
        +validateContactPayload(payload: Object, locale: String) ValidationOutcome
        +buildContactGmailComposeUrl(params: ContactParams) GmailComposeDetails
        +buildContactMailtoUrl(params: ContactParams) MailtoDetails
        +buildContactCopyText(params: ContactParams) String
        +openGmailComposeUrl(gmailUrl: String, targetWindow: Object) boolean
        +copyTextToClipboard(text: String, targetNavigator: Object, targetDocument: Object) Promise~boolean~
    }

    RootLayout "1" *-- "1" AppProviders : envolve aplicacao
    AppProviders "1" *-- "1" ThemeProvider : monta tema
    AppProviders "1" *-- "1" LanguageProvider : monta idioma
    RootLayout ..> HomePage : renderiza rota raiz

    HomePage "1" *-- "1" Navbar : cabecalho flutuante
    HomePage "1" *-- "1" HeroSection : destaque inicial
    HomePage "1" *-- "1" AboutSection : secao 01
    HomePage "1" *-- "1" TechSection : secao 02
    HomePage "1" *-- "1" ProjectsSection : secao 03
    HomePage "1" *-- "1" ExperienceSection : secao 04
    HomePage "1" *-- "1" TestimonialsSection : secao 05
    HomePage "1" *-- "1" ContactSection : secao 06
    HomePage "1" *-- "1" Footer : rodape

    Navbar ..> ThemeProvider : useTheme
    Navbar ..> LanguageProvider : useLanguage
    Navbar ..> UseActiveSectionHook : scroll spy
    AboutSection ..> SocialIcon : renderiza icones sociais
    TechSection ..> SectionHeader : cabecalho editorial
    ProjectsSection ..> SectionHeader : cabecalho editorial
    ProjectsSection ..> ProjectArtwork : arte compacta nos cards
    ProjectsSection "1" *-- "0..1" ProjectModal : exibe detalhes
    ProjectModal ..> ProjectArtwork : fallback visual large
    ExperienceSection ..> SectionHeader : cabecalho editorial
    TestimonialsSection ..> SectionHeader : cabecalho com controles
    ContactSection ..> LanguageProvider : useLanguage
    ContactSection ..> ContactValidationService : valida, abre Gmail Web e copia
```

---

## 3. Especificações e Contratos

### 3.1 Responsabilidades por Módulo

| Módulo | Símbolos Exportados | Responsabilidade |
| :--- | :--- | :--- |
| `src/lib/contactValidation.js` | `ContactErrorCode`, `CONTACT_LIMITS`, `sanitizeText`, `getContactErrorMessage`, `validateContactPayload`, `buildContactMailtoUrl`, `buildContactGmailComposeUrl`, `buildContactCopyText`, `openGmailComposeUrl`, `copyTextToClipboard`, `openMailtoUrl` | Regras de contato executadas no navegador: sanitização, validação acumulativa com códigos `1002`–`1006` e mensagens em `pt-BR`, `en` e `es`, helper interno compartilhado `formatContactMessageParts`, montagem da URL single-encoded do Gmail Web (`buildContactGmailComposeUrl` em `https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`), fallback `mailto:` (`buildContactMailtoUrl`), texto localizado pronto para colar (`buildContactCopyText`), abertura de nova aba via `openGmailComposeUrl` (validando prefixo, query não vazia, ausência de `\r`/`\n` e `targetWindow.open`, sem passar `'noopener'` para detectar bloqueio de pop-up e neutralizando reverse tabnabbing via `openedWindow.opener = null`), cópia resiliente via `copyTextToClipboard` (`navigator.clipboard.writeText` com fallback `<textarea readonly>` + `document.execCommand('copy')` e remoção no `finally`, sem lançar exceções) e `openMailtoUrl`. |
| `src/data/portfolioData.js` | `DEFAULT_CONTACT_EMAIL`, `PORTFOLIO_PHOTOS`, `NAV_SECTION_IDS`, `SOCIAL_LINKS`, `TECH_GROUPS`, `TECH_STACK`, `PROJECTS_META`, `EXPERIENCE_BRANDS`, `CERTIFICATIONS_META` | Fonte única de verdade para links reais, caminhos de ativos em `/images/*`, âncoras de navegação, 4 grupos de stack técnica (`TECH_GROUPS`, 22 tecnologias com `TECH_STACK` derivado), 4 projetos em destaque, empresas em ordem cronológica reversa (`dotz`, `navya`, `o2b`) e certificações (`CERTIFICATIONS_META`). |
| `src/data/translations.js` | `SUPPORTED_LOCALES`, `LOCALE_OPTIONS`, `translations`, `getTranslations` | Dicionário trilíngue (`pt-BR`, `en`, `es`) com paridade completa entre seções (incluindo `contact.openGmail`, `contact.openEmailClient`, `contact.copyMessage`, `contact.copiedMessage`, `contact.copyEmail`, `contact.copiedEmail`, `contact.copyError`, `contact.submittingButton`, `contact.feedback.success` e `contact.feedback.error`), metadados SEO (`meta.title`/`meta.description`) e fallback seguro para `pt-BR`. |
| `src/providers/ThemeProvider.jsx` | `ThemeProvider`, `useTheme` | Gerencia classe `dark`/`light` em `document.documentElement`, `colorScheme` e persistência sob `portfolio-theme`. |
| `src/providers/LanguageProvider.jsx` | `LanguageProvider`, `useLanguage` | Gerencia idioma ativo, atualiza `document.documentElement.lang`, sincroniza `document.title` com `meta.title` do idioma selecionado (`applyDocumentLocale`) e persiste sob `portfolio-locale`. |
| `src/hooks/useActiveSection.js` | `useActiveSection` | Combina `IntersectionObserver` (`rootMargin: '-25% 0px -55% 0px'`) com listener passivo de `scroll` para destacar a âncora visível na `Navbar`. |
| `src/components/sections/HeroSection.jsx` | `HeroSection` | Banner principal do portfólio com disponibilidade, 3 chips dinâmicos de atuação (`Code2`, `Database`, `Sparkles`), CTAs e badge flutuante Back-end & Multicloud. |
| `src/components/sections/TechSection.jsx` | `TechSection` | Grade agrupada em 4 domínios (`TECH_GROUPS`, 22 tecnologias) com `TechCard`, suporte direto a badges monoespaçados (`iconPath: null`) e fallback automático em `onError`. |
| `src/components/ui/ProjectArtwork.jsx` | `ProjectArtwork` | Arte arquitetural esquemática vetorial (`easyFinArchitecture`, `seloFacilErp`, `nievoAiAgents`, `nievoSofiaSocial`) nas variantes `compact` (cards) e `large` (fallback no modal quando `preview` é `null` ou falha). |
| `src/components/sections/ProjectsSection.jsx` e `src/components/ui/ProjectModal.jsx` | `ProjectsSection`, `ProjectModal` | Vitrine em grade 2x2 de 4 projetos (`easy-fin`, `selo-facil`, `nievo-ai`, `nievo-sofia`) com badges de status (`active`, `production`, `inProgress`), `ProjectArtwork`, badge **Código Privado** (`Lock`), ações condicionais (`Código` / `Site Oficial`) e modal acessível com preview de screenshot ou `ProjectArtwork` (`large`), `ProjectTechChip` (ícone PNG ou badge monoespaçado) e fechamento via `Escape` ou clique no backdrop. |
| `src/components/sections/ExperienceSection.jsx` | `ExperienceSection` | Linha do tempo profissional em ordem cronológica reversa (`Dotz` 2 cargos, `Navya — Projeto Selo Fácil`, `O2B` 2 cargos) via `ExperienceCard` com logos/monograma e sub-bloco integrado de **Formação Acadêmica, Idiomas e Certificações** (`CERTIFICATIONS_META`). |
| `src/components/sections/TestimonialsSection.jsx` | `TestimonialsSection` | Carrossel acessível de recomendações com contador zero-padded (`01 / 01`), `aria-live="polite"` e fallback automático de avatar por iniciais. |
| `src/components/sections/ContactSection.jsx` | `ContactSection`, `CONTACT_SUBMIT_COOLDOWN_MS`, `COPY_FEEDBACK_DURATION_MS` | Formulário controlado (`subject`, `name`, `email`, `message`) com validação síncrona via `validateContactPayload`, construção de `gmailDetails` (`buildContactGmailComposeUrl`), `mailtoDetails` (`buildContactMailtoUrl`) e `copyText` (`buildContactCopyText`), e disparo síncrono de `onOpenGmail` (padrão `openGmailComposeUrl`) em `try/catch`. Em pop-up bloqueado ou falha (exceção ou retorno `false`), limpa `fieldErrors`, **preserva os campos preenchidos**, mantém o botão habilitado e exibe banner `role="alert"` (`t.contact.feedback.error`) com 3 ações: **Abrir no Gmail** (`target="_blank" rel="noopener noreferrer"`), **Abrir cliente de e-mail** (`mailto:`) e **Copiar mensagem** (acionando `onCopyText`, padrão `copyTextToClipboard`, com confirmação por `2500ms` via `COPY_FEEDBACK_DURATION_MS` ou aviso `copyError`). Em sucesso, redefine o formulário, ativa o cooldown `isSubmitting` de `2000ms` (`CONTACT_SUBMIT_COOLDOWN_MS`, com `aria-busy="true"`, `Loader2` e texto `t.contact.submittingButton`) e exibe banner `role="status"` com as mesmas 3 ações. Na barra direta sempre visível, oferece o link `mailto:pedrovotf@gmail.com` ao lado do botão compacto **Copiar e-mail** em 1 clique (`handleCopyEmail`), limpando `isMountedRef` e os 3 timers (`cooldownTimerRef`, `copyMessageTimerRef`, `copyEmailTimerRef`) no `unmount`. |

### 3.2 Tratamento de Erros e Resiliência

- **Fallback de armazenamento local**: tanto `ThemeProvider` quanto `LanguageProvider` encapsulam leituras e escritas de `window.localStorage` em blocos `try/catch`, evitando falhas em navegação privada ou ambientes restritos.
- **Fallback visual de imagens e previews**: `TechSection` (`TechCard`), `ExperienceSection` (`ExperienceCard`), `ProjectModal` (`ProjectTechChip` e `previewFailed` com fallback para `ProjectArtwork` `variant="large"`) e `TestimonialsSection` tratam `iconPath: null`, `preview: null` ou falhas `onError`, exibindo badges monoespaçados, arte arquitetural, monogramas tipográficos ou iniciais do autor.
- **Contato sem servidor, proteção anti-pop-up e resiliência de cópia**: `ContactSection` valida e sanitiza os dados no navegador e aciona `window.open(gmailUrl, '_blank')` via `openGmailComposeUrl` dentro de `try/catch`, sem enviar dados para nenhum backend próprio. Para detectar bloqueio real de pop-up sem comprometer segurança, `openGmailComposeUrl` evita passar `'noopener'` na feature string (que faz `window.open` retornar `null` pela especificação HTML) e neutraliza reverse tabnabbing atribuindo `openedWindow.opener = null` em `try/catch`. Entradas inválidas, bloqueio de pop-up ou exceções retornam `false` sem quebrar a página; nesse caso, `ContactSection` preserva os campos preenchidos, mantém o botão de envio habilitado e renderiza `role="alert"` com as 3 ações de recuperação (**Abrir no Gmail**, **Abrir cliente de e-mail** e **Copiar mensagem**). Em sucesso, o cooldown de `2000ms` (`CONTACT_SUBMIT_COOLDOWN_MS`) evita submissões duplicadas enquanto o banner `role="status"` mantém as mesmas 3 ações. Já `copyTextToClipboard` tenta a Clipboard API (`navigator.clipboard.writeText`), recua para um `<textarea readonly>` fora da tela com `document.execCommand('copy')` (removido no `finally`) e nunca lança exceções; em falha de cópia, exibe `t.contact.copyError` via `aria-live="polite"`. Todos os 3 timers (`cooldownTimerRef`, `copyMessageTimerRef`, `copyEmailTimerRef`) e a guarda `isMountedRef` são limpos no `unmount`.

### 3.3 Arquivos Relacionados

- `script/src/app/layout.jsx`
- `script/src/app/page.jsx`
- `script/src/app/globals.css`
- `script/src/lib/contactValidation.js`
- `script/src/data/portfolioData.js`
- `script/src/data/translations.js`
- `script/src/providers/AppProviders.jsx`
- `script/src/providers/ThemeProvider.jsx`
- `script/src/providers/LanguageProvider.jsx`
- `script/src/hooks/useActiveSection.js`
- `script/src/components/layout/Navbar.jsx`
- `script/src/components/layout/Footer.jsx`
- `script/src/components/ui/SectionHeader.jsx`
- `script/src/components/ui/ProjectArtwork.jsx`
- `script/src/components/ui/ProjectModal.jsx`
- `script/src/components/ui/SocialIcons.jsx`
- `script/src/components/sections/HeroSection.jsx`
- `script/src/components/sections/AboutSection.jsx`
- `script/src/components/sections/TechSection.jsx`
- `script/src/components/sections/ProjectsSection.jsx`
- `script/src/components/sections/ExperienceSection.jsx`
- `script/src/components/sections/TestimonialsSection.jsx`
- `script/src/components/sections/ContactSection.jsx`
