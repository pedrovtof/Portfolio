# Arquitetura de Módulos e Componentes

## 1. Visão Geral

O **Pedro Fonseca Portfolio** adota uma arquitetura modular sobre **Next.js 15 App Router**, separando responsabilidades em duas fronteiras claras:

1. **Camada de API, Validação e Proteção (`src/app/api/contact/`, `src/lib/` e `src/data/`)**: concentra o Route Handler `POST /api/contact`, as regras compartilhadas de validação/sanitização, os códigos de erro de negócio (`ContactErrorCode`), o limitador de taxa em memória (`rateLimit.js`) e os catálogos imutáveis de dados e traduções.
2. **Camada de Aplicação, Estado Global, Hooks e UI (`src/app/`, `src/providers/`, `src/hooks/` e `src/components/`)**: compõe o layout raiz com tipografia Obsidian Studio, provê tema e internacionalização via React Context, observa a seção ativa com `useActiveSection` e renderiza todas as seções e componentes reutilizáveis.

A aplicação é **stateless** e não utiliza banco de dados SQL/NoSQL ou migrações.

---

## 2. Arquitetura e Diagramas de Classe

### 2.1 Camada de API, Domínio de Contato e Catálogos

```mermaid
classDiagram
    direction TB

    class ContactRouteHandler {
        <<controller>>
        -resolveClientIp(request: Request) String
        -resolveHeaderLocale(request: Request) String
        -errorResponse(descriptor: ErrorDescriptor, locale: String, fieldErrors: Map, extraHeaders: Map) NextResponse
        +POST(request: Request) Promise~NextResponse~
    }

    class RateLimitService {
        <<service>>
        -int DEFAULT_WINDOW_MS
        -int DEFAULT_MAX_REQUESTS
        -Map requestBuckets
        +checkRateLimit(clientKey: String, options: RateLimitOptions) RateLimitDecision
        +resetRateLimitStore() void
    }

    class ContactValidationService {
        <<service>>
        -RegExp EMAIL_PATTERN
        -Map LOCALIZED_ERROR_MESSAGES
        -Map SUBJECT_PREFIX_BY_LOCALE
        +sanitizeText(value: unknown) String
        +getContactErrorMessage(errorCode: String, locale: String) String
        +validateContactPayload(payload: Object, locale: String) ValidationOutcome
        +buildContactMailtoUrl(params: MailtoParams) MailtoDetails
    }

    class ContactErrorCode {
        <<value_object>>
        +ErrorDescriptor INVALID_JSON
        +ErrorDescriptor MISSING_REQUIRED_FIELDS
        +ErrorDescriptor INVALID_SUBJECT_LENGTH
        +ErrorDescriptor INVALID_NAME_LENGTH
        +ErrorDescriptor INVALID_MESSAGE_LENGTH
        +ErrorDescriptor INVALID_EMAIL_FORMAT
        +ErrorDescriptor PAYLOAD_TOO_LARGE
        +ErrorDescriptor RATE_LIMIT_EXCEEDED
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
        +int maxBodyBytes
    }

    class PortfolioDataCatalog {
        <<value_object>>
        +String DEFAULT_CONTACT_EMAIL
        +Object PORTFOLIO_PHOTOS
        +List~String~ NAV_SECTION_IDS
        +List~Object~ SOCIAL_LINKS
        +List~Object~ TECH_STACK
        +List~Object~ PROJECTS_META
        +List~Object~ EXPERIENCE_BRANDS
    }

    class TranslationsCatalog {
        <<value_object>>
        +List~String~ SUPPORTED_LOCALES
        +List~Object~ LOCALE_OPTIONS
        +Map translations
        +getTranslations(locale: String) Object
    }

    ContactRouteHandler ..> RateLimitService : verifica cota por IP
    ContactRouteHandler ..> ContactValidationService : valida payload e gera mailto
    ContactRouteHandler ..> ContactErrorCode : resolve status e id
    ContactRouteHandler ..> CONTACT_LIMITS : verifica maxBodyBytes
    ContactRouteHandler ..> PortfolioDataCatalog : usa DEFAULT_CONTACT_EMAIL
    ContactRouteHandler ..> TranslationsCatalog : resolve mensagem de sucesso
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
        -Object form
        -Map fieldErrors
        -boolean submitting
        -Object statusFeedback
        +ContactSection() JSX
    }

    class SectionHeader {
        <<value_object>>
        +SectionHeader(eyebrow: String, title: String, description: String, rightSlot: ReactNode) JSX
    }

    class ProjectModal {
        <<service>>
        +ProjectModal(project: Object, labels: Object, onClose: Function) JSX
    }

    class SocialIcon {
        <<value_object>>
        +SocialIcon(name: String, className: String) JSX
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
    ProjectsSection "1" *-- "0..1" ProjectModal : exibe detalhes
    ExperienceSection ..> SectionHeader : cabecalho editorial
    TestimonialsSection ..> SectionHeader : cabecalho com controles
    ContactSection ..> LanguageProvider : useLanguage
```

---

## 3. Especificações e Contratos

### 3.1 Responsabilidades por Módulo

| Módulo | Símbolos Exportados | Responsabilidade |
| :--- | :--- | :--- |
| `src/app/api/contact/route.js` | `POST` | Processa `POST /api/contact` aplicando rate limit por IP, limite de tamanho (10 KB), parsing JSON, validação, montagem de `mailtoUrl` e resposta padronizada. |
| `src/lib/contactValidation.js` | `ContactErrorCode`, `CONTACT_LIMITS`, `sanitizeText`, `getContactErrorMessage`, `validateContactPayload`, `buildContactMailtoUrl` | Contrato compartilhado entre frontend (`ContactSection`) e API (`route.js`), assegurando consistência nos códigos `1001`–`1008` e mensagens em `pt-BR`, `en` e `es`. |
| `src/lib/rateLimit.js` | `checkRateLimit`, `resetRateLimitStore` | Limitador sliding-window em memória (`DEFAULT_MAX_REQUESTS = 5`, `DEFAULT_WINDOW_MS = 60000`) com cálculo de `retryAfterSeconds` e reset isolado para testes. |
| `src/data/portfolioData.js` | `DEFAULT_CONTACT_EMAIL`, `PORTFOLIO_PHOTOS`, `NAV_SECTION_IDS`, `SOCIAL_LINKS`, `TECH_STACK`, `PROJECTS_META`, `EXPERIENCE_BRANDS` | Fonte única de verdade para links reais, caminhos de ativos em `/images/*` e âncoras de navegação. |
| `src/data/translations.js` | `SUPPORTED_LOCALES`, `LOCALE_OPTIONS`, `translations`, `getTranslations` | Dicionário trilíngue (`pt-BR`, `en`, `es`) com fallback seguro para `pt-BR`. |
| `src/providers/ThemeProvider.jsx` | `ThemeProvider`, `useTheme` | Gerencia classe `dark`/`light` em `document.documentElement`, `colorScheme` e persistência sob `portfolio-theme`. |
| `src/providers/LanguageProvider.jsx` | `LanguageProvider`, `useLanguage` | Gerencia idioma ativo, atualiza `document.documentElement.lang` e persiste sob `portfolio-locale`. |
| `src/hooks/useActiveSection.js` | `useActiveSection` | Combina `IntersectionObserver` (`rootMargin: '-25% 0px -55% 0px'`) com listener passivo de `scroll` para destacar a âncora visível na `Navbar`. |
| `src/components/sections/ContactSection.jsx` | `ContactSection` | Formulário controlado (`subject`, `name`, `email`, `message`) com pré-validação client-side via `validateContactPayload`, envio `fetch('/api/contact')`, feedback acessível e link `mailto:`. |
| `src/components/sections/ProjectsSection.jsx` e `src/components/ui/ProjectModal.jsx` | `ProjectsSection`, `ProjectModal` | Vitrine dos projetos (`easy-fin`, `portfolio`, `golden-equation`) com badges de status, gráficos vetoriais e modal acessível com preview, stack e fechamento via `Escape` ou clique no backdrop. |
| `src/components/sections/TestimonialsSection.jsx` | `TestimonialsSection` | Carrossel acessível de recomendações com contador zero-padded (`01 / 01`), `aria-live="polite"` e fallback automático de avatar por iniciais. |

### 3.2 Tratamento de Erros e Resiliência

- **Fallback de armazenamento local**: tanto `ThemeProvider` quanto `LanguageProvider` encapsulam leituras e escritas de `window.localStorage` em blocos `try/catch`, evitando falhas em navegação privada ou ambientes restritos.
- **Fallback visual de imagens**: `TechSection` (`TechCard`), `ExperienceSection` (`BrandCard`) e `TestimonialsSection` tratam `onError` em imagens exibindo badges monoespaçados, tipografia ou iniciais do autor.
- **Validação em duas camadas**: `ContactSection` valida antes da requisição de rede e o Route Handler `POST /api/contact` revalida integralmente no servidor contra envios diretos ou maliciosos.

### 3.3 Arquivos Relacionados

- `script/src/app/layout.jsx`
- `script/src/app/page.jsx`
- `script/src/app/globals.css`
- `script/src/app/api/contact/route.js`
- `script/src/lib/contactValidation.js`
- `script/src/lib/rateLimit.js`
- `script/src/data/portfolioData.js`
- `script/src/data/translations.js`
- `script/src/providers/AppProviders.jsx`
- `script/src/providers/ThemeProvider.jsx`
- `script/src/providers/LanguageProvider.jsx`
- `script/src/hooks/useActiveSection.js`
- `script/src/components/layout/Navbar.jsx`
- `script/src/components/layout/Footer.jsx`
- `script/src/components/ui/SectionHeader.jsx`
- `script/src/components/ui/ProjectModal.jsx`
- `script/src/components/ui/SocialIcons.jsx`
- `script/src/components/sections/HeroSection.jsx`
- `script/src/components/sections/AboutSection.jsx`
- `script/src/components/sections/TechSection.jsx`
- `script/src/components/sections/ProjectsSection.jsx`
- `script/src/components/sections/ExperienceSection.jsx`
- `script/src/components/sections/TestimonialsSection.jsx`
- `script/src/components/sections/ContactSection.jsx`
