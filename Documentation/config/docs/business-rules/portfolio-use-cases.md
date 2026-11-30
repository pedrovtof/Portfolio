# Casos de Uso — Pedro Fonseca Portfolio

## 1. Visão Geral

Este documento estabelece o perímetro funcional do **Pedro Fonseca Portfolio** (Design System **Obsidian Studio**), detalhando como visitantes e recrutadores interagem com a aplicação web e com serviços externos (GitHub, demonstrações ao vivo, redes sociais e cliente de e-mail nativo).

---

## 2. Diagrama de Casos de Uso

```mermaid
flowchart LR
    %% Atores externos ao sistema
    actor_visitor["👤 Visitante / Recrutador"]
    actor_external_platforms["🌐 GitHub, Demos e Redes Sociais (Externo)"]
    actor_email_client["📧 Cliente de E-mail (Externo)"]

    %% Perimetro do sistema
    subgraph PortfolioSystem ["Sistema: Pedro Fonseca Portfolio (Obsidian Studio)"]
        uc_navigate(["Navegar entre Seções com Scroll Spy"])
        uc_mobile_drawer(["Abrir Menu Mobile Responsivo"])
        uc_scroll_top(["Retornar ao Topo da Página"])
        uc_toggle_theme(["Alternar Tema Escuro e Claro"])
        uc_select_locale(["Selecionar Idioma (PT-BR, EN, ES)"])
        uc_view_profile(["Consultar Hero, Trajetória e Redes Sociais"])
        uc_view_stack(["Explorar Stack Técnica e Categorias"])
        uc_view_projects(["Visualizar Projetos em Destaque"])
        uc_project_modal(["Inspecionar Detalhes do Projeto no Modal"])
        uc_view_experience(["Consultar Experiências Profissionais"])
        uc_testimonials(["Navegar no Carrossel de Recomendações"])
        uc_send_contact(["Enviar Mensagem pelo Formulário de Contato"])
        uc_validate_contact(["Validar Campos e Aplicar Rate Limit"])
        uc_open_mailto(["Abrir Cliente de E-mail Pré-Preenchido"])

        %% Relacoes include e extend
        uc_send_contact -.->|"<<include>>"| uc_validate_contact
        uc_open_mailto -.->|"<<extend>>"| uc_send_contact
        uc_project_modal -.->|"<<extend>>"| uc_view_projects
        uc_mobile_drawer -.->|"<<extend>>"| uc_navigate
        uc_scroll_top -.->|"<<extend>>"| uc_navigate
    end

    %% Associacoes dos atores
    actor_visitor --- uc_navigate
    actor_visitor --- uc_toggle_theme
    actor_visitor --- uc_select_locale
    actor_visitor --- uc_view_profile
    actor_visitor --- uc_view_stack
    actor_visitor --- uc_view_projects
    actor_visitor --- uc_view_experience
    actor_visitor --- uc_testimonials
    actor_visitor --- uc_send_contact

    %% Interacoes com sistemas externos
    uc_view_profile --> actor_external_platforms
    uc_view_projects --> actor_external_platforms
    uc_project_modal --> actor_external_platforms
    uc_open_mailto --> actor_email_client
```

---

## 3. Especificações e Regras Funcionais

### 3.1 Catálogo de Casos de Uso

| Caso de Uso | Objetivo do Usuário | Comportamento e Regras Principais |
| :--- | :--- | :--- |
| **Navegar entre Seções com Scroll Spy** | Percorrer rapidamente as 6 seções (`#sobre-mim`, `#tecnologias`, `#projetos`, `#experiencia`, `#recomendacoes`, `#contato`). | A barra flutuante `Navbar` utiliza `useActiveSection` (`IntersectionObserver` + fallback de scroll) destacando o link ativo com `aria-current="location"`. |
| **Abrir Menu Mobile Responsivo** | Navegar em telas menores que `md`. | Alterna o drawer `#mobile-navigation-drawer` (`aria-expanded`), fechando automaticamente ao selecionar uma âncora ou pressionar `Escape`. |
| **Retornar ao Topo da Página** | Voltar imediatamente ao Hero. | Botão de perfil na `Navbar` executa `window.scrollTo({ top: 0, behavior: 'smooth' })` e fecha o menu mobile se aberto. |
| **Alternar Tema Escuro e Claro** | Ajustar o contraste visual conforme preferência. | `ThemeProvider` inicia em `dark` (padrão Obsidian Studio), alterna classe `dark`/`light` e `colorScheme` no elemento raiz `<html>` e persiste em `localStorage` (`portfolio-theme`). |
| **Selecionar Idioma (PT-BR, EN, ES)** | Ler o portfólio no idioma preferido. | `LanguageProvider` alterna dinamicamente todo o conteúdo via `translations.js`, atualiza `<html lang="...">` e persiste em `localStorage` (`portfolio-locale`). Fecha menu ao clicar fora ou pressionar `Escape`. |
| **Consultar Hero, Trajetória e Redes Sociais** | Conhecer o perfil técnico, disponibilidade em nuvem (GCP e OCI) e redes profissionais. | `HeroSection` apresenta disponibilidade, cargos e CTAs para `#projetos` e `#contato`; `AboutSection` exibe biografia e 6 links externos (`GitHub`, `LinkedIn`, `Instagram`, `Facebook`, `X / Twitter`, `Discord`) com `rel="noopener noreferrer"`. |
| **Explorar Stack Técnica e Categorias** | Avaliar linguagens, frameworks e SGBDs dominados. | `TechSection` exibe 8 tecnologias (`JavaScript`, `Python`, `Java`, `React`, `Next.js`, `SQL Server`, `PostgreSQL`, `MySQL`) com fallback de badge monoespaçado em caso de erro no ícone. |
| **Visualizar Projetos em Destaque** | Inspecionar soluções desenvolvidas (`Controle de orçamento`, `Portfolio`, `Golden Equation`). | `ProjectsSection` exibe badges de status (`Em Construção` / `Finalizado`), arte vetorial e acesso direto a **Código** e **Demo**. |
| **Inspecionar Detalhes do Projeto no Modal** | Ler a descrição completa, preview real e stack integral de um projeto. | `ProjectModal` abre como diálogo acessível (`role="dialog"`, `aria-modal="true"`), fecha via botão fechar, clique no backdrop ou tecla `Escape`. |
| **Consultar Experiências Profissionais** | Conhecer atuação corporativa em **O2B** e **Dotz**. | `ExperienceSection` renderiza cartões com resumo de atuação e logotipo oficial com fallback tipográfico. |
| **Navegar no Carrossel de Recomendações** | Ler depoimentos de colegas e lideranças. | `TestimonialsSection` oferece controles anterior/próximo (`#rec-prev`, `#rec-next`), contador acessível (`aria-live="polite"`, formato `01 / 01`), desabilitação automática quando há apenas 1 item e fallback de avatar para iniciais. |
| **Enviar Mensagem pelo Formulário de Contato** | Iniciar uma proposta ou conversa profissional. | `ContactSection` executa pré-validação via `validateContactPayload`, envia `POST /api/contact`, limpa os campos em caso de sucesso e exibe feedback acessível (`role="status"` ou `role="alert"`). |
| **Validar Campos e Aplicar Rate Limit** | Proteger o canal contra dados inválidos e spam. | Validação dupla (cliente + servidor) com limites `CONTACT_LIMITS`, sanitização `sanitizeText` e cota de 5 requisições por 60 segundos por IP (`rateLimit.js`). |
| **Abrir Cliente de E-mail Pré-Preenchido** | Enviar a mensagem pelo aplicativo de e-mail local. | Após `200 OK`, o usuário recebe o link `mailtoUrl` já formatado com prefixo localizado de assunto e corpo, além do link direto para `pedrovotf@gmail.com`. |

### 3.2 Arquivos Relacionados

- `script/src/app/page.jsx`
- `script/src/components/layout/Navbar.jsx`
- `script/src/components/layout/Footer.jsx`
- `script/src/providers/ThemeProvider.jsx`
- `script/src/providers/LanguageProvider.jsx`
- `script/src/hooks/useActiveSection.js`
- `script/src/components/sections/HeroSection.jsx`
- `script/src/components/sections/AboutSection.jsx`
- `script/src/components/sections/TechSection.jsx`
- `script/src/components/sections/ProjectsSection.jsx`
- `script/src/components/ui/ProjectModal.jsx`
- `script/src/components/sections/ExperienceSection.jsx`
- `script/src/components/sections/TestimonialsSection.jsx`
- `script/src/components/sections/ContactSection.jsx`
