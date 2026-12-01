/**
 * Localized dictionary for Portuguese (pt-BR), English (en), and Spanish (es).
 * Preserves authentic portfolio biography, technical stack categories, projects,
 * career timeline, academic credentials, testimonials, and contact messaging.
 */

export const SUPPORTED_LOCALES = ['pt-BR', 'en', 'es'];

export const LOCALE_OPTIONS = [
  { code: 'pt-BR', label: 'Português', shortLabel: 'PT' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'es', label: 'Español', shortLabel: 'ES' },
];

export const translations = {
  'pt-BR': {
    meta: {
      title: 'Pedro Fonseca — Desenvolvedor Back-end & DBA / DBRE Cloud',
      description:
        'Portfólio de Pedro Fonseca: desenvolvimento back-end escalável em C#/.NET, Python e Node.js, arquitetura de dados multicloud (GCP, OCI & AWS), DevOps e engenharia AI-First.',
    },
    nav: {
      links: {
        'sobre-mim': 'Sobre mim',
        tecnologias: 'Tecnologias',
        projetos: 'Projetos',
        experiencia: 'Experiência',
        recomendacoes: 'Recomendações',
        contato: 'Contato',
      },
      toggleThemeLabel: 'Alternar tema',
      selectLanguageLabel: 'Selecionar idioma',
      scrollToTopLabel: 'Voltar ao topo',
      openMenuLabel: 'Abrir menu de navegação',
      closeMenuLabel: 'Fechar menu de navegação',
      themeDark: 'Modo escuro',
      themeLight: 'Modo claro',
    },
    hero: {
      availability: 'Disponível para projetos & consultoria',
      prefix: 'Eu sou',
      name: 'Pedro Fonseca',
      roles: ['Desenvolvedor Back-end', 'DBA / DBRE Multicloud', 'DevOps & AI-First'],
      subtitle:
        'Arquitetura de microsserviços e APIs escaláveis em C#/.NET, Python e Node.js, unindo alta disponibilidade em bancos de dados multicloud (GCP, OCI & AWS) e engenharia AI-First.',
      ctaProjects: 'Ver Projetos',
      ctaContact: 'Entrar em contato',
      portraitAlt: 'Retrato de Pedro Fonseca em sua estação de trabalho',
      badgeLabel: 'BACKEND & MULTICLOUD',
      badgeValue: 'C# • Python • K8s • GCP & OCI',
    },
    about: {
      indexLabel: '01 // Sobre mim',
      location: 'Mogi das Cruzes, SP',
      eyebrow: 'Trajetória & Foco',
      title: 'Sobre mim',
      photoAlt: 'Retrato ao ar livre de Pedro Fonseca',
      paragraphs: [
        'Atuando na área de tecnologia desde 2021 e formado em Análise e Desenvolvimento de Sistemas pela Universidade Cruzeiro do Sul (06/2026), hoje trabalho como Desenvolvedor Back-end na Dotz, projetando e sustentando microsserviços, workers, serviços Core e arquiteturas serverless (Cloud Functions) em C# (.NET) e Python sobre Kubernetes em modelo DevOps.',
        'Construí uma base sólida como Administrador de Banco de Dados (DBA / DBRE) em ambientes multi-SGBD (SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB, ClickHouse e Redis) e multicloud (Google Cloud, Oracle Cloud e AWS) — liderando migrações zero-downtime (AWS RDS para GCP Cloud SQL), Infraestrutura como Código com Terraform e liderança técnica full-stack em integrações com ERP Sankhya.',
        'Direto e pragmático na resolução de incidentes em produção, aplico engenharia AI-First (Claude, Gemini, orquestração multiagente e MCP) combinada a testes automatizados, revisão de código e observabilidade com Grafana e Prometheus para entregar sistemas confiáveis e escaláveis.',
      ],
      socialHeading: 'Redes sociais',
    },
    tech: {
      indexLabel: '02 // Stack Técnica',
      title: 'Tecnologias',
      description:
        'Linguagens, bancos de dados, plataformas multicloud e práticas de observabilidade e engenharia AI-First aplicadas em produção.',
      groups: {
        'backend-frontend': 'Backend & Frontend',
        databases: 'Dados & Cache',
        'cloud-devops': 'Cloud & DevOps',
        'architecture-ai': 'Arquitetura, Observabilidade & AI-First',
      },
      categories: {
        'csharp-dotnet': 'Microsserviços & Core APIs',
        python: 'FastAPI, Alembic & Automação',
        nodejs: 'Express & Integrações ERP',
        javascript: 'Fullstack & ESM',
        'react-nextjs': 'Interfaces Modernas & SSR',
        'tailwind-mui': 'Design Systems & UI',
        'sql-server': 'SGBD Corporativo & T-SQL',
        postgresql: 'Primário/Réplica & RDBMS',
        mysql: 'Alta Performance & Cloud SQL',
        oracledb: 'OCI DB System & SQL',
        redis: 'Cache & Rate Limiting',
        'clickhouse-nosql': 'Analytics, BigQuery & NoSQL',
        gcp: 'Cloud SQL, Functions & Run',
        oci: 'DB System, Redes & VMs',
        aws: 'RDS, Migrações & Deploy',
        docker: 'Containers & Compose',
        kubernetes: 'Orquestração em Escala',
        'terraform-cicd': 'IaC, Terragrunt & Jenkins',
        kong: 'JWT, CORS & Roteamento',
        observability: 'Métricas & Dashboards',
        linux: 'Debian, Ubuntu & Rocky',
        'ai-first': 'Claude, Gemini & Agentes',
      },
    },
    projects: {
      indexLabel: '03 // Portfólio',
      title: 'Projetos',
      description:
        'Sistemas distribuídos, produtos em produção e frameworks AI-First desenhados com foco em clareza arquitetural, escala e confiabilidade.',
      statusLabels: {
        active: 'Ativo',
        production: 'Em Produção',
        inProgress: 'Em Construção',
      },
      codeButton: 'Código',
      privateCodeLabel: 'Código Privado',
      demoButton: 'Demo',
      liveSiteButton: 'Site Oficial',
      detailsButton: 'Detalhes',
      modalTechTitle: 'Tecnologias utilizadas',
      closeModalLabel: 'Fechar detalhes do projeto',
      items: {
        'easy-fin': {
          name: 'Easy Fin',
          summary:
            'Plataforma full-stack de finanças pessoais em .NET 10, React 19, Kong API Gateway, PostgreSQL e ClickHouse.',
          description:
            'Plataforma full-stack de gestão financeira pessoal construída com microsserviços .NET 10 (APIs Auth e Core com EF Core, Dapper, FluentValidation, JWT e Google SSO), 26 migrações versionadas em Python/Alembic e frontend React 19 + Vite + MUI 5. Conta com Kong API Gateway com rate limiting distribuído em Redis, PostgreSQL Primário/Réplica, cluster analítico ClickHouse, Docker Compose e CI com testes xUnit e WireMock.',
        },
        'selo-facil': {
          name: 'Selo Fácil',
          summary:
            'Plataforma corporativa e app mobile (Android/iOS) integrados em tempo real ao ERP Sankhya para descentralização comercial.',
          description:
            'Plataforma corporativa e aplicativo mobile (Android/iOS) desenvolvidos para a Navya com integração nativa em tempo real ao ERP Sankhya para descentralização comercial, gestão de selos/incentivos e reembolsos em PDV. Atuei na liderança técnica de microsserviços Node.js/Express, modelagem MySQL, pipelines CI/CD com Docker na AWS, observabilidade com Grafana e Prometheus e landing page AI-First via Google Gemini.',
        },
        'nievo-ai': {
          name: 'Nievo-AI',
          summary:
            'Framework open-source de engenharia AI-First consumido como Git Submodule com 5 agentes especialistas e 28 skills canônicas.',
          description:
            'Framework open-source de engenharia AI-First adotado como Git Submodule nos repositórios NIEVO. Define 5 agentes especialistas (nievo-orchestrator, dotnet-admin, javascript-front-admin, documentation-admin e git-admin), 28 skills canônicas, manifestos YAML anti-misrouting, integração com Docker MCP Gateway (GitHub, Postman, Terraform e Brave) + Google Stitch MCP e code reviews automatizados em PRs via Gemini.',
        },
        'nievo-sofia': {
          name: 'Nievo-Sofia',
          summary:
            'Rede social open-source para leitores com microsserviço Auth em Python/FastAPI, SQLAlchemy 2.0, Alembic e PostgreSQL.',
          description:
            'Rede social colaborativa open-source para leitores e comunidades acompanharem progresso de leitura, publicarem resenhas e compartilharem avaliações em tempo real. Estruturada com microsserviço Auth em arquitetura limpa (Python, FastAPI, SQLAlchemy 2.0, Alembic, Pydantic, PostgreSQL, bcrypt e pytest), documentação DBML/Mermaid em MkDocs Material e o Design System Midnight Nebula.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Carreira & Formação',
      title: 'Experiências',
      description:
        'Trajetória profissional unindo engenharia back-end, administração de bancos de dados multicloud e liderança técnica.',
      items: {
        dotz: {
          companyName: 'Dotz',
          eyebrow: 'Fidelidade & Ecossistema Digital',
          period: 'Fev 2024 – Atual',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Desenvolvedor Back-end',
              period: 'Mar 2026 – Atual',
              current: true,
              highlights: [
                'Desenvolvimento e sustentação de microsserviços, workers, serviços Core e arquiteturas serverless (Cloud Functions) em C# (.NET) e Python.',
                'Gestão do ciclo de vida em modelo DevOps com Kubernetes, CI/CD, revisão de código, testes automatizados e investigação de incidentes complexos em produção.',
                'Implementação de estratégias de desenvolvimento AI-First integrando Claude e Gemini ao fluxo de engenharia.',
              ],
            },
            {
              title: 'Administrador de Banco de Dados (DBA / DBRE)',
              period: 'Fev 2024 – Mar 2026',
              current: false,
              highlights: [
                'Administração e otimização multi-SGBD (SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB e ClickHouse) em Docker, GCP Cloud SQL e Oracle Cloud DB System.',
                'Execução de migrações críticas zero-downtime (AWS RDS para GCP Cloud SQL com replicação em tempo real via Striim) e ambiente SQL Server 2022 em Debian 12 para expurgo de tabelas massivas.',
                'Infraestrutura como código (Terraform / Terragrunt) em OCI/GCP e automações com PowerShell, Procedures, Jobs e Triggers.',
              ],
            },
          ],
        },
        navya: {
          companyName: 'Navya — Projeto Selo Fácil',
          eyebrow: 'Tech Lead • Prestação de Serviço',
          period: 'Set 2025 – Fev 2026',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Engenheiro de Software Full Stack (Tech Lead)',
              period: 'Prestação de serviço',
              current: false,
              highlights: [
                'Liderança técnica e arquitetura de microsserviços Node.js/Express integrados em tempo real ao ERP Sankhya (app mobile Android/iOS).',
                'Pipelines de CI/CD, builds Docker, modelagem e otimização MySQL e liderança de revisão de Pull Requests.',
                'Monitoramento com Grafana e Prometheus (dashboards analíticos) e criação de site de captação com abordagem AI-First (Google Gemini).',
              ],
            },
          ],
        },
        o2b: {
          companyName: 'O2B',
          eyebrow: 'Tecnologia & Dados',
          period: 'Set 2021 – Fev 2024',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Analista de Sistemas / Analista de Suporte',
              period: 'Mai 2022 – Fev 2024',
              current: false,
              highlights: [
                'Análise e administração SQL (Oracle, MySQL, BigQuery e SQL Server), manutenção de rotinas FTP/SFTP, VisualCron e gestão de PRBs.',
                'Automações em Python (Selenium) para fechamento de faturamento/demandas e portal web centralizado (LinkTree) via requisições HTTP para consultas internas.',
              ],
            },
            {
              title: 'Estagiário de Tecnologia',
              period: 'Set 2021 – Jun 2022',
              current: false,
              highlights: [
                'Controle de Service Desk (FreshWorks Service), gerenciamento de acessos/desligamentos e suporte ao faturamento.',
              ],
            },
          ],
        },
      },
      credentials: {
        indexLabel: 'Formação, Idiomas & Certificações',
        educationHeading: 'Formação Acadêmica',
        completedBadge: 'Concluído',
        degree: 'Análise e Desenvolvimento de Sistemas (CST)',
        institution: 'Universidade Cruzeiro do Sul',
        period: 'Fev 2023 – Jun 2026',
        languagesHeading: 'Idiomas',
        languages: [
          { name: 'Português', level: 'Nativo' },
          { name: 'Inglês', level: 'Intermediário B1 — CCAA / EF SET' },
        ],
        certificationsHeading: 'Certificações',
      },
    },
    testimonials: {
      indexLabel: '05 // Depoimentos',
      title: 'Recomendações',
      prevLabel: 'Recomendação anterior',
      nextLabel: 'Próxima recomendação',
      items: [
        {
          id: 'victor-machado',
          name: 'Victor Machado',
          role: 'Analista de Dados',
          company: 'Dotz',
          avatar: '/images/selfies/null_user_photo.png',
          quote:
            'Tive o privilégio de trabalhar na mesma equipe que o Pedro em um pequeno trecho da minha jornada profissional, e foi um ganho absurdo de conhecimento. Mesmo com pouco tempo de carreira, ele demonstrou uma determinação e uma curva de aprendizado fora do comum, que o destacaram e o impulsionaram de forma admirável. Pedro é um profissional cuidadoso, prestativo e comprometido, que entende a importância de um processo bem estruturado, capaz de gerar resultados concretos. Tenho absoluta certeza de que, independentemente do desafio apresentado, ele não apenas irá cumprir com excelência, como também excederá as expectativas.',
        },
      ],
    },
    contact: {
      indexLabel: '06 // Vamos conversar',
      title: 'Contato',
      subtitle:
        'Tem um desafio de back-end, arquitetura de dados multicloud ou oportunidade de consultoria? Envie uma mensagem.',
      photoAlt: 'Retrato de Pedro Fonseca em evento da Google Cloud Platform',
      fields: {
        subjectLabel: 'Assunto',
        subjectPlaceholder: 'Proposta, consultoria ou projeto',
        nameLabel: 'Nome',
        namePlaceholder: 'Seu nome',
        emailLabel: 'E-mail (opcional)',
        emailPlaceholder: 'voce@empresa.com',
        messageLabel: 'Mensagem',
        messagePlaceholder: 'Escreva sua mensagem...',
      },
      submitButton: 'Enviar',
      submittingButton: 'Abrindo...',
      subjectPrefix: 'Portfólio proposta - ',
      openGmail: 'Abrir no Gmail',
      openEmailClient: 'Abrir cliente de e-mail',
      copyMessage: 'Copiar mensagem',
      copiedMessage: 'Mensagem copiada!',
      copyEmail: 'Copiar e-mail',
      copiedEmail: 'E-mail copiado!',
      copyError: 'Não foi possível copiar automaticamente.',
      directEmailHint:
        'Se preferir, você também pode abrir diretamente seu cliente de e-mail ou escrever para',
      feedback: {
        success:
          'Abrimos o Gmail Web em uma nova aba com sua mensagem preenchida! Caso não tenha aberto automaticamente, use as opções abaixo ou escreva para pedrovotf@gmail.com.',
        error:
          'O navegador bloqueou a abertura automática do Gmail em uma nova aba. Use os botões abaixo para abrir no Gmail, usar seu cliente de e-mail ou copiar a mensagem.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Engenharia Backend, Cloud & Dados',
    },
  },

  en: {
    meta: {
      title: 'Pedro Fonseca — Backend Developer & Cloud DBA / DBRE',
      description:
        'Portfolio of Pedro Fonseca: scalable backend engineering in C#/.NET, Python, and Node.js, multicloud database architecture (GCP, OCI & AWS), DevOps, and AI-First development.',
    },
    nav: {
      links: {
        'sobre-mim': 'About Me',
        tecnologias: 'Technologies',
        projetos: 'Projects',
        experiencia: 'Experience',
        recomendacoes: 'Recommendations',
        contato: 'Contact',
      },
      toggleThemeLabel: 'Toggle theme',
      selectLanguageLabel: 'Select language',
      scrollToTopLabel: 'Back to top',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      themeDark: 'Dark mode',
      themeLight: 'Light mode',
    },
    hero: {
      availability: 'Available for projects & consulting',
      prefix: "I'm",
      name: 'Pedro Fonseca',
      roles: ['Backend Developer', 'Multicloud DBA / DBRE', 'DevOps & AI-First'],
      subtitle:
        'Scalable microservices and API architecture in C#/.NET, Python, and Node.js, combining high-availability multicloud databases (GCP, OCI & AWS) with AI-First engineering.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in touch',
      portraitAlt: 'Portrait of Pedro Fonseca at his workstation',
      badgeLabel: 'BACKEND & MULTICLOUD',
      badgeValue: 'C# • Python • K8s • GCP & OCI',
    },
    about: {
      indexLabel: '01 // About Me',
      location: 'Mogi das Cruzes, SP',
      eyebrow: 'Background & Focus',
      title: 'About Me',
      photoAlt: 'Outdoor portrait of Pedro Fonseca',
      paragraphs: [
        'Working in technology since 2021 and holding a degree in Systems Analysis and Development from Universidade Cruzeiro do Sul (06/2026), I currently serve as a Backend Developer at Dotz, designing and maintaining microservices, workers, Core services, and serverless Cloud Functions in C# (.NET) and Python running on Kubernetes under a DevOps model.',
        'My work is grounded in deep experience as a Database Administrator (DBA / DBRE) across SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB, ClickHouse, and Redis in multicloud environments (Google Cloud, Oracle Cloud, and AWS) — including zero-downtime migrations (AWS RDS to GCP Cloud SQL), Terraform Infrastructure as Code, and full-stack technical leadership on ERP Sankhya integrations.',
        'Direct and pragmatic when resolving production incidents, I combine AI-First engineering (Claude, Gemini, multi-agent orchestration, and MCP) with automated testing, rigorous code reviews, and Grafana & Prometheus observability to ship reliable, scalable systems.',
      ],
      socialHeading: 'Social profiles',
    },
    tech: {
      indexLabel: '02 // Tech Stack',
      title: 'Technologies',
      description:
        'Languages, database engines, multicloud infrastructure, observability tools, and AI-First workflows used in production.',
      groups: {
        'backend-frontend': 'Backend & Frontend',
        databases: 'Data & Caching',
        'cloud-devops': 'Cloud & DevOps',
        'architecture-ai': 'Architecture, Observability & AI-First',
      },
      categories: {
        'csharp-dotnet': 'Microservices & Core APIs',
        python: 'FastAPI, Alembic & Automation',
        nodejs: 'Express & ERP Integrations',
        javascript: 'Fullstack & ESM',
        'react-nextjs': 'Modern UI & SSR',
        'tailwind-mui': 'Design Systems & UI',
        'sql-server': 'Enterprise RDBMS & T-SQL',
        postgresql: 'Primary/Replica & RDBMS',
        mysql: 'High Performance & Cloud SQL',
        oracledb: 'OCI DB System & SQL',
        redis: 'Caching & Rate Limiting',
        'clickhouse-nosql': 'Analytics, BigQuery & NoSQL',
        gcp: 'Cloud SQL, Functions & Run',
        oci: 'DB System, Networking & VMs',
        aws: 'RDS, Migrations & Deploy',
        docker: 'Containers & Compose',
        kubernetes: 'Scale Orchestration',
        'terraform-cicd': 'IaC, Terragrunt & Jenkins',
        kong: 'JWT, CORS & Routing',
        observability: 'Metrics & Dashboards',
        linux: 'Debian, Ubuntu & Rocky',
        'ai-first': 'Claude, Gemini & Agents',
      },
    },
    projects: {
      indexLabel: '03 // Portfolio',
      title: 'Projects',
      description:
        'Distributed platforms, production products, and AI-First frameworks engineered for architectural clarity, scale, and reliability.',
      statusLabels: {
        active: 'Active',
        production: 'In Production',
        inProgress: 'Under Construction',
      },
      codeButton: 'Code',
      privateCodeLabel: 'Private Code',
      demoButton: 'Demo',
      liveSiteButton: 'Live Site',
      detailsButton: 'Details',
      modalTechTitle: 'Technologies used',
      closeModalLabel: 'Close project details',
      items: {
        'easy-fin': {
          name: 'Easy Fin',
          summary:
            'Full-stack personal finance platform powered by .NET 10, React 19, Kong API Gateway, PostgreSQL, and ClickHouse.',
          description:
            'Full-stack personal finance platform featuring .NET 10 microservices (Auth and Core APIs with EF Core, Dapper, FluentValidation, JWT, and Google SSO), 26 versioned Python/Alembic migrations, and a React 19 + Vite + MUI 5 web app. Runs behind Kong API Gateway with Redis distributed rate limiting, PostgreSQL Primary/Replica, a ClickHouse analytics cluster, Docker Compose, and CI with xUnit and WireMock.',
        },
        'selo-facil': {
          name: 'Selo Fácil',
          summary:
            'Corporate platform and mobile app (Android/iOS) natively integrated in real time with ERP Sankhya for commercial decentralization.',
          description:
            'Corporate platform and mobile app (Android/iOS) engineered for Navya with native real-time integration to ERP Sankhya for commercial decentralization, incentive stamp management, and POS reimbursements. Led the architecture of Node.js/Express microservices, MySQL modeling, Docker CI/CD pipelines on AWS, Grafana & Prometheus observability, and an AI-First acquisition site powered by Google Gemini.',
        },
        'nievo-ai': {
          name: 'Nievo-AI',
          summary:
            'Open-source AI-First engineering framework consumed as a Git Submodule with 5 specialist agents and 28 canonical skills.',
          description:
            'Open-source AI-First engineering framework embedded as a Git Submodule across NIEVO repositories. Defines 5 specialist agents (nievo-orchestrator, dotnet-admin, javascript-front-admin, documentation-admin, and git-admin), 28 canonical skills, anti-misrouting YAML manifests, project-scoped Docker MCP Gateway (GitHub, Postman, Terraform, Brave) + Google Stitch MCP integration, and automated Gemini PR code reviews.',
        },
        'nievo-sofia': {
          name: 'Nievo-Sofia',
          summary:
            'Open-source reading social network built around a clean-architecture Python/FastAPI Auth service, SQLAlchemy 2.0, and PostgreSQL.',
          description:
            'Collaborative open-source social network for readers and communities to track reading progress, publish reviews, and share ratings in real time. Built with a clean-architecture Auth microservice (Python, FastAPI, SQLAlchemy 2.0, Alembic, Pydantic, PostgreSQL, bcrypt, and pytest), DBML/Mermaid documentation in MkDocs Material, and the Midnight Nebula Design System.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Career & Education',
      title: 'Work Experiences',
      description:
        'Career path uniting scalable backend engineering, multicloud database administration, and full-stack technical leadership.',
      items: {
        dotz: {
          companyName: 'Dotz',
          eyebrow: 'Loyalty & Digital Ecosystem',
          period: 'Feb 2024 – Present',
          location: 'São Paulo, Brazil',
          roles: [
            {
              title: 'Backend Developer',
              period: 'Mar 2026 – Present',
              current: true,
              highlights: [
                'Development and maintenance of microservices, workers, Core services, and serverless architectures (Cloud Functions) in C# (.NET) and Python.',
                'End-to-end DevOps lifecycle management with Kubernetes, CI/CD, code reviews, automated testing, and complex production incident investigation.',
                'Adoption of AI-First software engineering strategies integrating Claude and Gemini into day-to-day workflows.',
              ],
            },
            {
              title: 'Database Administrator (DBA / DBRE)',
              period: 'Feb 2024 – Mar 2026',
              current: false,
              highlights: [
                'Multi-DBMS administration and tuning (SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB, and ClickHouse) across Docker, GCP Cloud SQL, and Oracle Cloud DB System.',
                'Execution of mission-critical zero-downtime migrations (AWS RDS to GCP Cloud SQL with real-time Striim replication) and a SQL Server 2022 environment on Debian 12 for massive table purging.',
                'Infrastructure as Code (Terraform / Terragrunt) across OCI/GCP and operational automation with PowerShell, Stored Procedures, Jobs, and Triggers.',
              ],
            },
          ],
        },
        navya: {
          companyName: 'Navya — Selo Fácil Project',
          eyebrow: 'Tech Lead • Consulting Engagement',
          period: 'Sep 2025 – Feb 2026',
          location: 'São Paulo, Brazil',
          roles: [
            {
              title: 'Full Stack Software Engineer (Tech Lead)',
              period: 'Consulting engagement',
              current: false,
              highlights: [
                'Technical leadership and architecture of Node.js/Express microservices integrated in real time with ERP Sankhya (Android/iOS mobile app).',
                'CI/CD pipelines, Docker builds, MySQL schema modeling and tuning, and Pull Request review leadership.',
                'Grafana and Prometheus observability dashboards and AI-First lead-generation landing page built with Google Gemini.',
              ],
            },
          ],
        },
        o2b: {
          companyName: 'O2B',
          eyebrow: 'Technology & Data',
          period: 'Sep 2021 – Feb 2024',
          location: 'São Paulo, Brazil',
          roles: [
            {
              title: 'Systems Analyst / Support Analyst',
              period: 'May 2022 – Feb 2024',
              current: false,
              highlights: [
                'SQL analysis and database administration (Oracle, MySQL, BigQuery, and SQL Server), FTP/SFTP routines, VisualCron scheduling, and PRB management.',
                'Python (Selenium) automations for billing closure workflows and a centralized internal HTTP lookup web portal (LinkTree).',
              ],
            },
            {
              title: 'Technology Intern',
              period: 'Sep 2021 – Jun 2022',
              current: false,
              highlights: [
                'Service Desk operations (FreshWorks Service), user access provisioning/offboarding, and billing support.',
              ],
            },
          ],
        },
      },
      credentials: {
        indexLabel: 'Education, Languages & Certifications',
        educationHeading: 'Academic Education',
        completedBadge: 'Completed',
        degree: 'Systems Analysis and Development (Associate Degree / CST)',
        institution: 'Universidade Cruzeiro do Sul',
        period: 'Feb 2023 – Jun 2026',
        languagesHeading: 'Languages',
        languages: [
          { name: 'Portuguese', level: 'Native' },
          { name: 'English', level: 'Intermediate B1 — CCAA / EF SET' },
        ],
        certificationsHeading: 'Certifications',
      },
    },
    testimonials: {
      indexLabel: '05 // Testimonials',
      title: 'Recommendations',
      prevLabel: 'Previous recommendation',
      nextLabel: 'Next recommendation',
      items: [
        {
          id: 'victor-machado',
          name: 'Victor Machado',
          role: 'Data Analyst',
          company: 'Dotz',
          avatar: '/images/selfies/null_user_photo.png',
          quote:
            'I had the privilege of working on the same team as Pedro during a brief part of my professional journey, and it was an incredible learning experience. Despite having a short career at the time, he showed exceptional determination and an outstanding learning curve that made him stand out and progress remarkably. Pedro is a careful, helpful, and committed professional who understands the importance of a well-structured process capable of delivering concrete results. I am absolutely confident that, regardless of the challenge, he will not only perform with excellence but also exceed expectations.',
        },
      ],
    },
    contact: {
      indexLabel: '06 // Let us talk',
      title: 'Contact',
      subtitle:
        'Have a backend engineering challenge, multicloud data architecture need, or consulting opportunity? Send me a message.',
      photoAlt: 'Portrait of Pedro Fonseca at a Google Cloud Platform event',
      fields: {
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Inquiry, consulting, or project',
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email (optional)',
        emailPlaceholder: 'you@company.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Type your message here...',
      },
      submitButton: 'Submit',
      submittingButton: 'Opening...',
      subjectPrefix: 'Portfolio inquiry - ',
      openGmail: 'Open in Gmail',
      openEmailClient: 'Open email client',
      copyMessage: 'Copy message',
      copiedMessage: 'Message copied!',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied!',
      copyError: 'Could not copy automatically.',
      directEmailHint:
        'If you prefer, you can also open your email client directly or write to',
      feedback: {
        success:
          'Gmail Web opened in a new tab with your pre-filled message! If it did not open automatically, use the options below or write to pedrovotf@gmail.com.',
        error:
          'Your browser may have blocked opening Gmail automatically in a new tab. Use the actions below to open Gmail directly, launch your email client, or copy your message.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Backend, Cloud & Data Engineering',
    },
  },

  es: {
    meta: {
      title: 'Pedro Fonseca — Desarrollador Backend y DBA / DBRE Cloud',
      description:
        'Portafolio de Pedro Fonseca: desarrollo backend escalable en C#/.NET, Python y Node.js, arquitectura de datos multicloud (GCP, OCI y AWS), DevOps e ingeniería AI-First.',
    },
    nav: {
      links: {
        'sobre-mim': 'Sobre mí',
        tecnologias: 'Tecnologías',
        projetos: 'Proyectos',
        experiencia: 'Experiencia',
        recomendacoes: 'Recomendaciones',
        contato: 'Contacto',
      },
      toggleThemeLabel: 'Cambiar tema',
      selectLanguageLabel: 'Seleccionar idioma',
      scrollToTopLabel: 'Volver arriba',
      openMenuLabel: 'Abrir menú de navegación',
      closeMenuLabel: 'Cerrar menú de navegación',
      themeDark: 'Modo oscuro',
      themeLight: 'Modo claro',
    },
    hero: {
      availability: 'Disponible para proyectos y consultoría',
      prefix: 'Soy',
      name: 'Pedro Fonseca',
      roles: ['Desarrollador Backend', 'DBA / DBRE Multicloud', 'DevOps & AI-First'],
      subtitle:
        'Arquitectura de microservicios y APIs escalables en C#/.NET, Python y Node.js, combinando bases de datos multicloud de alta disponibilidad (GCP, OCI y AWS) e ingeniería AI-First.',
      ctaProjects: 'Ver Proyectos',
      ctaContact: 'Ponerse en contacto',
      portraitAlt: 'Retrato de Pedro Fonseca en su estación de trabajo',
      badgeLabel: 'BACKEND & MULTICLOUD',
      badgeValue: 'C# • Python • K8s • GCP & OCI',
    },
    about: {
      indexLabel: '01 // Sobre mí',
      location: 'Mogi das Cruzes, SP',
      eyebrow: 'Trayectoria y Enfoque',
      title: 'Sobre mí',
      photoAlt: 'Retrato al aire libre de Pedro Fonseca',
      paragraphs: [
        'Actuando en tecnología desde 2021 y graduado en Análisis y Desarrollo de Sistemas por la Universidade Cruzeiro do Sul (06/2026), hoy me desempeño como Desarrollador Backend en Dotz, diseñando y manteniendo microservicios, workers, servicios Core y arquitecturas serverless (Cloud Functions) en C# (.NET) y Python sobre Kubernetes en un modelo DevOps.',
        'Cuento con una sólida trayectoria como Administrador de Bases de Datos (DBA / DBRE) en múltiples SGBD (SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB, ClickHouse y Redis) en entornos multicloud (Google Cloud, Oracle Cloud y AWS) — incluyendo migraciones zero-downtime (AWS RDS a GCP Cloud SQL), Infraestructura como Código con Terraform y liderazgo técnico full-stack en integraciones con ERP Sankhya.',
        'Directo y pragmático al resolver incidentes en producción, aplico ingeniería AI-First (Claude, Gemini, orquestación multiagente y MCP) junto con pruebas automatizadas, revisiones de código y observabilidad con Grafana y Prometheus para entregar sistemas confiables y escalables.',
      ],
      socialHeading: 'Redes sociales',
    },
    tech: {
      indexLabel: '02 // Stack Técnico',
      title: 'Tecnologías',
      description:
        'Lenguajes, motores de bases de datos, plataformas multicloud, observabilidad e ingeniería AI-First aplicadas en producción.',
      groups: {
        'backend-frontend': 'Backend y Frontend',
        databases: 'Datos y Caché',
        'cloud-devops': 'Cloud y DevOps',
        'architecture-ai': 'Arquitectura, Observabilidad e AI-First',
      },
      categories: {
        'csharp-dotnet': 'Microservicios y Core APIs',
        python: 'FastAPI, Alembic y Automatización',
        nodejs: 'Express e Integraciones ERP',
        javascript: 'Fullstack y ESM',
        'react-nextjs': 'Interfaces Modernas y SSR',
        'tailwind-mui': 'Design Systems y UI',
        'sql-server': 'SGBD Corporativo y T-SQL',
        postgresql: 'Primario/Réplica y RDBMS',
        mysql: 'Alto Rendimiento y Cloud SQL',
        oracledb: 'OCI DB System y SQL',
        redis: 'Caché y Rate Limiting',
        'clickhouse-nosql': 'Analytics, BigQuery y NoSQL',
        gcp: 'Cloud SQL, Functions y Run',
        oci: 'DB System, Redes y VMs',
        aws: 'RDS, Migraciones y Deploy',
        docker: 'Contenedores y Compose',
        kubernetes: 'Orquestación a Escala',
        'terraform-cicd': 'IaC, Terragrunt y Jenkins',
        kong: 'JWT, CORS y Enrutamiento',
        observability: 'Métricas y Dashboards',
        linux: 'Debian, Ubuntu y Rocky',
        'ai-first': 'Claude, Gemini y Agentes',
      },
    },
    projects: {
      indexLabel: '03 // Portafolio',
      title: 'Proyectos',
      description:
        'Sistemas distribuidos, productos en producción y frameworks AI-First diseñados con foco en claridad arquitectónica, escala y confiabilidad.',
      statusLabels: {
        active: 'Activo',
        production: 'En Producción',
        inProgress: 'En Construcción',
      },
      codeButton: 'Código',
      privateCodeLabel: 'Código Privado',
      demoButton: 'Demo',
      liveSiteButton: 'Sitio Oficial',
      detailsButton: 'Detalles',
      modalTechTitle: 'Tecnologías utilizadas',
      closeModalLabel: 'Cerrar detalles del proyecto',
      items: {
        'easy-fin': {
          name: 'Easy Fin',
          summary:
            'Plataforma full-stack de finanzas personales con .NET 10, React 19, Kong API Gateway, PostgreSQL y ClickHouse.',
          description:
            'Plataforma full-stack de finanzas personales construida con microservicios .NET 10 (APIs Auth y Core con EF Core, Dapper, FluentValidation, JWT y Google SSO), 26 migraciones en Python/Alembic y aplicación web React 19 + Vite + MUI 5. Opera tras Kong API Gateway con rate limiting distribuido en Redis, PostgreSQL Primario/Réplica, clúster ClickHouse, Docker Compose y CI con xUnit y WireMock.',
        },
        'selo-facil': {
          name: 'Selo Fácil',
          summary:
            'Plataforma corporativa y app móvil (Android/iOS) integradas en tiempo real al ERP Sankhya para descentralización comercial.',
          description:
            'Plataforma corporativa y aplicación móvil (Android/iOS) desarrolladas para Navya con integración nativa en tiempo real al ERP Sankhya para descentralización comercial, gestión de sellos/incentivos y reembolsos en PDV. Liderazgo técnico de microservicios Node.js/Express, modelado MySQL, pipelines CI/CD con Docker en AWS, observabilidad con Grafana y Prometheus y landing page AI-First con Google Gemini.',
        },
        'nievo-ai': {
          name: 'Nievo-AI',
          summary:
            'Framework open-source de ingeniería AI-First consumido como Git Submodule con 5 agentes especialistas y 28 skills canónicas.',
          description:
            'Framework open-source de ingeniería AI-First integrado como Git Submodule en los repositorios NIEVO. Define 5 agentes especialistas (nievo-orchestrator, dotnet-admin, javascript-front-admin, documentation-admin y git-admin), 28 skills canónicas, manifiestos YAML anti-misrouting, Docker MCP Gateway (GitHub, Postman, Terraform y Brave) + Google Stitch MCP y revisiones automatizadas de PR con Gemini.',
        },
        'nievo-sofia': {
          name: 'Nievo-Sofia',
          summary:
            'Red social open-source para lectores con microservicio Auth en Python/FastAPI, SQLAlchemy 2.0, Alembic y PostgreSQL.',
          description:
            'Red social colaborativa open-source para que lectores y comunidades sigan su progreso de lectura, publiquen reseñas y compartan calificaciones en tiempo real. Construida con microservicio Auth en arquitectura limpia (Python, FastAPI, SQLAlchemy 2.0, Alembic, Pydantic, PostgreSQL, bcrypt y pytest), documentación DBML/Mermaid en MkDocs Material y el Design System Midnight Nebula.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Carrera y Formación',
      title: 'Experiencias',
      description:
        'Trayectoria profesional combinando ingeniería backend, administración de bases de datos multicloud y liderazgo técnico.',
      items: {
        dotz: {
          companyName: 'Dotz',
          eyebrow: 'Fidelidad y Ecosistema Digital',
          period: 'Feb 2024 – Actualidad',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Desarrollador Backend',
              period: 'Mar 2026 – Actualidad',
              current: true,
              highlights: [
                'Desarrollo y mantenimiento de microservicios, workers, servicios Core y arquitecturas serverless (Cloud Functions) en C# (.NET) y Python.',
                'Gestión del ciclo de vida en modelo DevOps con Kubernetes, CI/CD, revisión de código, pruebas automatizadas e investigación de incidentes complejos en producción.',
                'Implementación de estrategias de ingeniería AI-First integrando Claude y Gemini al flujo de desarrollo.',
              ],
            },
            {
              title: 'Administrador de Bases de Datos (DBA / DBRE)',
              period: 'Feb 2024 – Mar 2026',
              current: false,
              highlights: [
                'Administración y optimización multi-SGBD (SQL Server, PostgreSQL, MySQL, OracleDB, MongoDB y ClickHouse) en Docker, GCP Cloud SQL y Oracle Cloud DB System.',
                'Ejecución de migraciones críticas zero-downtime (AWS RDS hacia GCP Cloud SQL con replicación en tiempo real mediante Striim) y entorno SQL Server 2022 en Debian 12 para depuración de tablas masivas.',
                'Infraestructura como código (Terraform / Terragrunt) en OCI/GCP y automatizaciones con PowerShell, Procedures, Jobs y Triggers.',
              ],
            },
          ],
        },
        navya: {
          companyName: 'Navya — Proyecto Selo Fácil',
          eyebrow: 'Tech Lead • Prestación de Servicios',
          period: 'Sep 2025 – Feb 2026',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Ingeniero de Software Full Stack (Tech Lead)',
              period: 'Prestación de servicios',
              current: false,
              highlights: [
                'Liderazgo técnico y arquitectura de microservicios Node.js/Express integrados en tiempo real al ERP Sankhya (app móvil Android/iOS).',
                'Pipelines CI/CD, builds Docker, modelado y optimización MySQL y liderazgo en revisión de Pull Requests.',
                'Monitoreo con Grafana y Prometheus (dashboards analíticos) y creación de sitio de captación con enfoque AI-First (Google Gemini).',
              ],
            },
          ],
        },
        o2b: {
          companyName: 'O2B',
          eyebrow: 'Tecnología y Datos',
          period: 'Sep 2021 – Feb 2024',
          location: 'São Paulo, Brasil',
          roles: [
            {
              title: 'Analista de Sistemas / Analista de Soporte',
              period: 'May 2022 – Feb 2024',
              current: false,
              highlights: [
                'Análisis y administración SQL (Oracle, MySQL, BigQuery y SQL Server), mantenimiento de rutinas FTP/SFTP, VisualCron y gestión de PRBs.',
                'Automatizaciones en Python (Selenium) para cierre de facturación/demandas y portal web centralizado (LinkTree) vía solicitudes HTTP para consultas internas.',
              ],
            },
            {
              title: 'Becario de Tecnología',
              period: 'Sep 2021 – Jun 2022',
              current: false,
              highlights: [
                'Control de Service Desk (FreshWorks Service), gestión de accesos y bajas, y soporte a facturación.',
              ],
            },
          ],
        },
      },
      credentials: {
        indexLabel: 'Formación, Idiomas y Certificaciones',
        educationHeading: 'Formación Académica',
        completedBadge: 'Finalizado',
        degree: 'Análisis y Desarrollo de Sistemas (CST)',
        institution: 'Universidade Cruzeiro do Sul',
        period: 'Feb 2023 – Jun 2026',
        languagesHeading: 'Idiomas',
        languages: [
          { name: 'Portugués', level: 'Nativo' },
          { name: 'Inglés', level: 'Intermedio B1 — CCAA / EF SET' },
        ],
        certificationsHeading: 'Certificaciones',
      },
    },
    testimonials: {
      indexLabel: '05 // Testimonios',
      title: 'Recomendaciones',
      prevLabel: 'Recomendación anterior',
      nextLabel: 'Siguiente recomendación',
      items: [
        {
          id: 'victor-machado',
          name: 'Victor Machado',
          role: 'Analista de Datos',
          company: 'Dotz',
          avatar: '/images/selfies/null_user_photo.png',
          quote:
            'Tuve el privilegio de trabajar en el mismo equipo que Pedro durante un breve tramo de mi trayectoria profesional, y fue una experiencia de aprendizaje increíble. A pesar de estar al inicio de su carrera, se destacó como Analista de Datos gracias a su gran determinación y a una curva de aprendizaje excepcional, que impulsaron su crecimiento de manera admirable. Pedro es un profesional cuidadoso, colaborador y comprometido, que entiende la importancia de un proceso bien estructurado, capaz de generar resultados concretos. Estoy absolutamente seguro de que, independientemente del desafío que se le presente, no solo cumplirá con excelencia, sino que superará las expectativas.',
        },
      ],
    },
    contact: {
      indexLabel: '06 // Conversemos',
      title: 'Contacto',
      subtitle:
        '¿Tienes un desafío backend, arquitectura de datos multicloud u oportunidad de consultoría? Envía un mensaje.',
      photoAlt: 'Retrato de Pedro Fonseca en un evento de Google Cloud Platform',
      fields: {
        subjectLabel: 'Asunto',
        subjectPlaceholder: 'Consulta, consultoría o proyecto',
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre',
        emailLabel: 'Correo electrónico (opcional)',
        emailPlaceholder: 'tu@empresa.com',
        messageLabel: 'Mensaje',
        messagePlaceholder: 'Escribe tu mensaje aquí...',
      },
      submitButton: 'Enviar',
      submittingButton: 'Abriendo...',
      subjectPrefix: 'Consulta sobre el portafolio - ',
      openGmail: 'Abrir en Gmail',
      openEmailClient: 'Abrir cliente de correo',
      copyMessage: 'Copiar mensaje',
      copiedMessage: '¡Mensaje copiado!',
      copyEmail: 'Copiar correo',
      copiedEmail: '¡Correo copiado!',
      copyError: 'No se pudo copiar automáticamente.',
      directEmailHint:
        'Si lo prefieres, también puedes abrir tu cliente de correo o escribir directamente a',
      feedback: {
        success:
          '¡Abrimos Gmail Web en una nueva pestaña con tu mensaje completado! Si no se abrió automáticamente, usa las opciones de abajo o escribe a pedrovotf@gmail.com.',
        error:
          'Tu navegador pudo haber bloqueado la apertura automática de Gmail en una nueva pestaña. Usa las acciones de abajo para abrir Gmail, usar tu cliente de correo o copiar el mensaje.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Ingeniería Backend, Cloud y Datos',
    },
  },
};

/**
 * Returns the translation dictionary for the given locale, falling back to pt-BR.
 *
 * @param {string} locale - Requested locale code ('pt-BR', 'en', or 'es').
 * @returns {object} Resolved translation bundle.
 */
export function getTranslations(locale) {
  return translations[locale] || translations['pt-BR'];
}
