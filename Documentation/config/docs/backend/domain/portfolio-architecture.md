# Arquitetura de Módulos e Componentes

## 1. Visão Geral

O **Pedro Fonseca Portfolio** adota uma arquitetura modular sobre **Next.js 15 App Router**, separando responsabilidades em duas fronteiras claras:

1. **Camada de Domínio de Contato e Catálogos (`src/lib/` e `src/data/`)**: concentra as regras de validação e sanitização executadas no navegador, os códigos de erro de negócio (`ContactErrorCode`), a montagem e abertura do link `mailto:` (`buildContactMailtoUrl` e `openMailtoUrl`) e os catálogos imutáveis de dados e traduções.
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
        +sanitizeText(value: unknown) String
        +getContactErrorMessage(errorCode: String, locale: String) String
        +validateContactPayload(payload: Object, locale: String) ValidationOutcome
        +buildContactMailtoUrl(params: MailtoParams) MailtoDetails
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
        +int MAILTO_COOLDOWN_MS
        -Object form
        -Map fieldErrors
        -Object statusFeedback
        -boolean isSubmitting
        -Object cooldownTimerRef
        -handleFieldChange(field: String) Function
        -handleSubmit(event: FormEvent) void
        +ContactSection(onOpenMailto: Function) JSX
    }

    ContactSection ..> ContactValidationService : valida, gera e abre mailto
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
        +int MAILTO_COOLDOWN_MS
        -Object form
        -Map fieldErrors
        -Object statusFeedback
        -boolean isSubmitting
        -Object cooldownTimerRef
        +ContactSection(onOpenMailto: Function) JSX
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
        +buildContactMailtoUrl(params: MailtoParams) MailtoDetails
        +openMailtoUrl(mailtoUrl: String, targetWindow: Object) boolean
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
    ContactSection ..> ContactValidationService : validateContactPayload e openMailtoUrl
```

---

## 3. Especificações e Contratos

### 3.1 Responsabilidades por Módulo

| Módulo | Símbolos Exportados | Responsabilidade |
| :--- | :--- | :--- |
| `src/lib/contactValidation.js` | `ContactErrorCode`, `CONTACT_LIMITS`, `sanitizeText`, `getContactErrorMessage`, `validateContactPayload`, `buildContactMailtoUrl`, `openMailtoUrl` | Regras de contato executadas no navegador: sanitização, validação acumulativa com códigos `1002`–`1006` e mensagens em `pt-BR`, `en` e `es`, montagem do `mailto:` com prefixo de assunto localizado e abertura direta do cliente de e-mail via `openMailtoUrl(mailtoUrl, targetWindow)` atribuindo `targetWindow.location.href` em bloco `try/catch` após validar esquema `mailto:`, destino não vazio, ausência de `\r`/`\n` e disponibilidade de `targetWindow.location`. |
| `src/data/portfolioData.js` | `DEFAULT_CONTACT_EMAIL`, `PORTFOLIO_PHOTOS`, `NAV_SECTION_IDS`, `SOCIAL_LINKS`, `TECH_GROUPS`, `TECH_STACK`, `PROJECTS_META`, `EXPERIENCE_BRANDS`, `CERTIFICATIONS_META` | Fonte única de verdade para links reais, caminhos de ativos em `/images/*`, âncoras de navegação, 4 grupos de stack técnica (`TECH_GROUPS`, 22 tecnologias com `TECH_STACK` derivado), 4 projetos em destaque, empresas em ordem cronológica reversa (`dotz`, `navya`, `o2b`) e certificações (`CERTIFICATIONS_META`). |
| `src/data/translations.js` | `SUPPORTED_LOCALES`, `LOCALE_OPTIONS`, `translations`, `getTranslations` | Dicionário trilíngue (`pt-BR`, `en`, `es`) com paridade completa entre seções (incluindo `contact.submittingButton` e `contact.feedback.error`), metadados SEO (`meta.title`/`meta.description`) e fallback seguro para `pt-BR`. |
| `src/providers/ThemeProvider.jsx` | `ThemeProvider`, `useTheme` | Gerencia classe `dark`/`light` em `document.documentElement`, `colorScheme` e persistência sob `portfolio-theme`. |
| `src/providers/LanguageProvider.jsx` | `LanguageProvider`, `useLanguage` | Gerencia idioma ativo, atualiza `document.documentElement.lang`, sincroniza `document.title` com `meta.title` do idioma selecionado (`applyDocumentLocale`) e persiste sob `portfolio-locale`. |
| `src/hooks/useActiveSection.js` | `useActiveSection` | Combina `IntersectionObserver` (`rootMargin: '-25% 0px -55% 0px'`) com listener passivo de `scroll` para destacar a âncora visível na `Navbar`. |
| `src/components/sections/HeroSection.jsx` | `HeroSection` | Banner principal do portfólio com disponibilidade, 3 chips dinâmicos de atuação (`Code2`, `Database`, `Sparkles`), CTAs e badge flutuante Back-end & Multicloud. |
| `src/components/sections/TechSection.jsx` | `TechSection` | Grade agrupada em 4 domínios (`TECH_GROUPS`, 22 tecnologias) com `TechCard`, suporte direto a badges monoespaçados (`iconPath: null`) e fallback automático em `onError`. |
| `src/components/ui/ProjectArtwork.jsx` | `ProjectArtwork` | Arte arquitetural esquemática vetorial (`easyFinArchitecture`, `seloFacilErp`, `nievoAiAgents`, `nievoSofiaSocial`) nas variantes `compact` (cards) e `large` (fallback no modal quando `preview` é `null` ou falha). |
| `src/components/sections/ProjectsSection.jsx` e `src/components/ui/ProjectModal.jsx` | `ProjectsSection`, `ProjectModal` | Vitrine em grade 2x2 de 4 projetos (`easy-fin`, `selo-facil`, `nievo-ai`, `nievo-sofia`) com badges de status (`active`, `production`, `inProgress`), `ProjectArtwork`, badge **Código Privado** (`Lock`), ações condicionais (`Código` / `Site Oficial`) e modal acessível com preview de screenshot ou `ProjectArtwork` (`large`), `ProjectTechChip` (ícone PNG ou badge monoespaçado) e fechamento via `Escape` ou clique no backdrop. |
| `src/components/sections/ExperienceSection.jsx` | `ExperienceSection` | Linha do tempo profissional em ordem cronológica reversa (`Dotz` 2 cargos, `Navya — Projeto Selo Fácil`, `O2B` 2 cargos) via `ExperienceCard` com logos/monograma e sub-bloco integrado de **Formação Acadêmica, Idiomas e Certificações** (`CERTIFICATIONS_META`). |
| `src/components/sections/TestimonialsSection.jsx` | `TestimonialsSection` | Carrossel acessível de recomendações com contador zero-padded (`01 / 01`), `aria-live="polite"` e fallback automático de avatar por iniciais. |
| `src/components/sections/ContactSection.jsx` | `ContactSection`, `MAILTO_COOLDOWN_MS` | Formulário controlado (`subject`, `name`, `email`, `message`) com validação síncrona via `validateContactPayload`, montagem do `mailto:` via `buildContactMailtoUrl` e disparo de `onOpenMailto` (padrão `openMailtoUrl`) em `try/catch`. Em falha de abertura (exceção ou retorno `false`), limpa `fieldErrors`, **preserva os campos preenchidos**, mantém o botão habilitado e exibe banner `role="alert"` (`t.contact.feedback.error`) com link `mailto:` clicável de reserva. Em sucesso, redefine o formulário, ativa o cooldown `isSubmitting` de `2000ms` (`MAILTO_COOLDOWN_MS`, com `aria-busy="true"`, ícone `Loader2`, texto `t.contact.submittingButton` e `clearTimeout` no `unmount`) e exibe banner `role="status"` com o mesmo link de reserva; `pedrovotf@gmail.com` permanece sempre visível abaixo do botão. |

### 3.2 Tratamento de Erros e Resiliência

- **Fallback de armazenamento local**: tanto `ThemeProvider` quanto `LanguageProvider` encapsulam leituras e escritas de `window.localStorage` em blocos `try/catch`, evitando falhas em navegação privada ou ambientes restritos.
- **Fallback visual de imagens e previews**: `TechSection` (`TechCard`), `ExperienceSection` (`ExperienceCard`), `ProjectModal` (`ProjectTechChip` e `previewFailed` com fallback para `ProjectArtwork` `variant="large"`) e `TestimonialsSection` tratam `iconPath: null`, `preview: null` ou falhas `onError`, exibindo badges monoespaçados, arte arquitetural, monogramas tipográficos ou iniciais do autor.
- **Contato sem servidor e resiliência de abertura**: `ContactSection` valida e sanitiza os dados no navegador e aciona `window.location.href` via `openMailtoUrl` dentro de `try/catch`, sem enviar dados para nenhum backend próprio. Entradas inválidas, alvo vazio, caracteres `\r`/`\n` ou falhas de navegação retornam `false` sem quebrar a página; nesse caso, `ContactSection` preserva os campos preenchidos, mantém o botão de envio habilitado e renderiza `role="alert"` com link `mailto:` clicável de reserva. Em sucesso, um cooldown de `2000ms` (`MAILTO_COOLDOWN_MS`, limpo automaticamente no `unmount`) evita submissões duplicadas enquanto o banner `role="status"` e o endereço `pedrovotf@gmail.com` seguem disponíveis caso não haja cliente de e-mail padrão configurado.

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
