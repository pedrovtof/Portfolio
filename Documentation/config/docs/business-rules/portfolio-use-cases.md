# Casos de Uso — Pedro Fonseca Portfolio

## 1. Visão Geral

Este documento estabelece o perímetro funcional do **Pedro Fonseca Portfolio**, detalhando como visitantes e recrutadores interagem com a aplicação web e com serviços externos (GitHub, demonstrações ao vivo, redes sociais, Gmail Web e cliente de e-mail local).

---

## 2. Diagrama de Casos de Uso

```mermaid
flowchart LR
    %% Atores externos ao sistema
    actor_visitor["👤 Visitante / Recrutador"]
    actor_external_platforms["🌐 GitHub, Site em Produção e Redes Sociais (Externo)"]
    actor_gmail_web["✉️ Gmail Web (Externo)"]
    actor_email_client["📧 Cliente de E-mail Local (Externo)"]

    %% Perimetro do sistema
    subgraph PortfolioSystem ["Sistema: Pedro Fonseca Portfolio"]
        uc_navigate(["Navegar entre Seções com Scroll Spy"])
        uc_mobile_drawer(["Abrir Menu Mobile Responsivo"])
        uc_scroll_top(["Retornar ao Topo da Página"])
        uc_toggle_theme(["Alternar Tema Escuro e Claro"])
        uc_select_locale(["Selecionar Idioma (PT-BR, EN, ES)"])
        uc_view_profile(["Consultar Hero, Trajetória e Redes Sociais"])
        uc_view_stack(["Explorar Stack Técnica por Domínios"])
        uc_view_projects(["Visualizar Projetos em Destaque"])
        uc_project_modal(["Inspecionar Detalhes do Projeto no Modal"])
        uc_view_experience(["Consultar Carreira, Formação e Certificações"])
        uc_testimonials(["Navegar no Carrossel de Recomendações"])
        uc_send_contact(["Enviar Mensagem pelo Formulário de Contato"])
        uc_validate_contact(["Validar e Sanitizar Campos no Navegador"])
        uc_open_gmail(["Abrir Composição Pré-Preenchida no Gmail Web"])
        uc_open_mailto(["Abrir Cliente de E-mail Local (Fallback / Direto)"])
        uc_copy_message(["Copiar Mensagem Formatada"])
        uc_copy_email(["Copiar Endereço de E-mail em 1 Clique"])

        %% Relacoes include e extend
        uc_send_contact -.->|"<<include>>"| uc_validate_contact
        uc_send_contact -.->|"<<include>>"| uc_open_gmail
        uc_open_mailto -.->|"<<extend>>"| uc_send_contact
        uc_copy_message -.->|"<<extend>>"| uc_send_contact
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
    actor_visitor --- uc_open_mailto
    actor_visitor --- uc_copy_email

    %% Interacoes com sistemas externos
    uc_view_profile --> actor_external_platforms
    uc_view_projects --> actor_external_platforms
    uc_project_modal --> actor_external_platforms
    uc_open_gmail --> actor_gmail_web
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
| **Alternar Tema Escuro e Claro** | Ajustar o contraste visual conforme preferência. | `ThemeProvider` inicia em `dark` (tema padrão do portfólio), alterna classe `dark`/`light` e `colorScheme` no elemento raiz `<html>` e persiste em `localStorage` (`portfolio-theme`). |
| **Selecionar Idioma (PT-BR, EN, ES)** | Ler o portfólio no idioma preferido. | `LanguageProvider` alterna dinamicamente todo o conteúdo via `translations.js`, atualiza `<html lang="...">`, sincroniza `document.title` com `meta.title` e persiste em `localStorage` (`portfolio-locale`). Fecha menu ao clicar fora ou pressionar `Escape`. |
| **Consultar Hero, Trajetória e Redes Sociais** | Conhecer o perfil técnico, atuação em back-end/multicloud e redes profissionais. | `HeroSection` apresenta disponibilidade, 3 chips dinâmicos de atuação (`Desenvolvedor Back-end`, `DBA / DBRE Multicloud`, `DevOps & AI-First`), badge técnico (`C# • Python • K8s • GCP & OCI`) e CTAs para `#projetos` e `#contato`; `AboutSection` exibe biografia (localização `Mogi das Cruzes, SP`, ADS concluído em `06/2026`) e 6 links externos (`GitHub`, `LinkedIn`, `Instagram`, `Facebook`, `X / Twitter`, `Discord`) com `rel="noopener noreferrer"`. |
| **Explorar Stack Técnica por Domínios** | Avaliar linguagens, bancos de dados, cloud/DevOps e práticas AI-First dominadas. | `TechSection` exibe **22 tecnologias organizadas em 4 domínios** (`Backend & Frontend`, `Dados & Cache`, `Cloud & DevOps`, `Arquitetura, Observabilidade & AI-First`) a partir de `TECH_GROUPS`, com ícones PNG ou badges monoespaçados nativos (`iconPath: null`) e fallback em `onError`. |
| **Visualizar Projetos em Destaque** | Inspecionar soluções desenvolvidas (`Easy Fin`, `Selo Fácil`, `Nievo-AI`, `Nievo-Sofia`). | `ProjectsSection` exibe grade 2x2 com badges de status (`Ativo`, `Em Produção`, `Em Construção`), arte esquemática `ProjectArtwork` (`compact`), badge **Código Privado** (`Lock`) quando `isPrivateCode: true` e ações condicionais para **Código** (GitHub) ou **Site Oficial** (`https://selofacil.com/`). |
| **Inspecionar Detalhes do Projeto no Modal** | Ler a descrição completa, preview visual e stack integral de um projeto. | `ProjectModal` abre como diálogo acessível (`role="dialog"`, `aria-modal="true"`), exibe screenshot real (quando disponível, com fallback para `ProjectArtwork` `large`), chips `ProjectTechChip` (ícone PNG ou badge monoespaçado), indicador de código privado e fecha via botão fechar, clique no backdrop ou tecla `Escape`. |
| **Consultar Carreira, Formação e Certificações** | Conhecer a trajetória profissional multi-cargo e as credenciais acadêmicas/técnicas. | `ExperienceSection` renderiza cartões em ordem cronológica reversa para **Dotz** (2 cargos: Desenvolvedor Back-end e DBA / DBRE), **Navya — Projeto Selo Fácil** (Tech Lead Full Stack) e **O2B** (2 cargos: Analista de Sistemas/Suporte e Estagiário) com logos ou monograma, além do sub-bloco integrado de **Formação Acadêmica** (ADS — Universidade Cruzeiro do Sul, concluído em Jun/2026), **Idiomas** (Português nativo e Inglês B1) e **4 Certificações técnicas** (`CERTIFICATIONS_META`). |
| **Navegar no Carrossel de Recomendações** | Ler depoimentos de colegas e lideranças. | `TestimonialsSection` oferece controles anterior/próximo (`#rec-prev`, `#rec-next`), contador acessível (`aria-live="polite"`, formato `01 / 01`), desabilitação automática quando há apenas 1 item e fallback de avatar para iniciais. |
| **Enviar Mensagem pelo Formulário de Contato** | Iniciar uma proposta ou conversa profissional. | `ContactSection` valida os dados de forma síncrona no navegador, sem nenhuma requisição HTTP, aciona a abertura pré-preenchida do Gmail Web em nova aba e exibe feedback acessível (`role="status"` com limpeza dos campos e cooldown de `2000ms` em sucesso, ou `role="alert"` preservando os dados em erro de validação ou bloqueio de pop-up). |
| **Validar e Sanitizar Campos no Navegador** | Corrigir dados incompletos ou inválidos antes de iniciar o envio. | `validateContactPayload` aplica `sanitizeText` e os limites de `CONTACT_LIMITS`, acumulando erros por campo com os códigos `1002`–`1006` e mensagens no idioma ativo. Com erro, o formulário é mantido e nenhuma aba ou cliente externo é aberto. |
| **Abrir Composição Pré-Preenchida no Gmail Web** | Enviar a mensagem rapidamente pelo Gmail no navegador. | Com os dados válidos, `buildContactGmailComposeUrl` gera a URL single-encoded (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`) com prefixo de assunto localizado, e `openGmailComposeUrl` abre a nova aba dentro do gesto de envio (neutralizando reverse tabnabbing com `opener = null` sem flag `noopener` para detectar pop-up bloqueado). Tanto o banner de sucesso (`role="status"`) quanto o de falha/bloqueio (`role="alert"`) mantêm o link clicável **Abrir no Gmail** (`target="_blank" rel="noopener noreferrer"`). |
| **Abrir Cliente de E-mail Local (Fallback / Direto)** | Usar o aplicativo de e-mail nativo do sistema quando preferir ou se não usar Gmail. | Disponível como ação de fallback **Abrir cliente de e-mail** (`mailto:` pré-preenchido via `buildContactMailtoUrl`) nos banners de sucesso e bloqueio, além do link direto `mailto:pedrovotf@gmail.com` sempre visível na barra abaixo do botão de envio. |
| **Copiar Mensagem Formatada** | Colar destinatário, assunto e corpo já formatados em qualquer provedor de e-mail. | Nos banners pós-envio (`role="status"` ou `role="alert"`), o botão **Copiar mensagem** aciona `copyTextToClipboard` com o texto localizado gerado por `buildContactCopyText` (`Para`/`Assunto` em `pt-BR`/`es`, `To`/`Subject` em `en`), exibindo confirmação por `2500ms` (`COPY_FEEDBACK_DURATION_MS`) ou aviso `copyError` em caso de falha. |
| **Copiar Endereço de E-mail em 1 Clique** | Copiar `pedrovotf@gmail.com` imediatamente sem preencher o formulário. | A barra de contato direto sempre visível exibe o botão compacto **Copiar e-mail** (`handleCopyEmail`), que aciona `copyTextToClipboard`, confirma por `2500ms` (`t.contact.copiedEmail`) e informa `t.contact.copyError` se a área de transferência estiver indisponível. |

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
- `script/src/components/ui/ProjectArtwork.jsx`
- `script/src/components/ui/ProjectModal.jsx`
- `script/src/components/sections/ExperienceSection.jsx`
- `script/src/components/sections/TestimonialsSection.jsx`
- `script/src/components/sections/ContactSection.jsx`
- `script/src/lib/contactValidation.js`
