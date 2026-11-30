/**
 * Localized dictionary for Portuguese (pt-BR), English (en), and Spanish (es).
 * Preserves authentic portfolio biography, projects, experiences, and testimonials.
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
      title: 'Pedro Fonseca — Desenvolvedor & Adm Banco de Dados',
      description:
        'Portfólio de Pedro Fonseca: arquitetura de dados de alta disponibilidade, administração de bancos de dados em nuvem (GCP & OCI) e desenvolvimento backend escalável.',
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
      roles: ['Desenvolvedor', 'Adm Banco de dados'],
      subtitle:
        'Arquitetura de dados de alta disponibilidade e desenvolvimento backend escalável em ambientes Cloud.',
      ctaProjects: 'Ver Projetos',
      ctaContact: 'Entrar em contato',
      portraitAlt: 'Retrato de Pedro Fonseca em sua estação de trabalho',
      badgeLabel: 'CLOUD INFRA',
      badgeValue: '15+ Instâncias GCP & OCI',
    },
    about: {
      indexLabel: '01 // Sobre mim',
      location: 'Brasília, DF',
      eyebrow: 'Trajetória & Foco',
      title: 'Sobre mim',
      photoAlt: 'Retrato ao ar livre de Pedro Fonseca',
      paragraphs: [
        'Sou um profissional brasileiro da área de tecnologia, com experiência em administração de Banco de Dados e infraestrutura em nuvem. Minha trajetória começou aos 18 anos, atuando na operação interna de tecnologia e na administração de SGBD (banco de dados) em modelos IaaS e SaaS. Já fui responsável por automações internas e gerenciamento de mais de 15 instâncias distribuídas em mais de 4 SGBDs em Cloud da Google Cloud (GCP) e Oracle Cloud (OCI).',
        'Atualmente, estou aprimorando minhas habilidades em Java, Python e JavaScript, com o objetivo de integrar backend e infraestrutura de forma estratégica. Além disso, tenho planos de ingressar em uma pós-graduação e MBA, fortalecendo minha base acadêmica e visão de negócios.',
        'Movido por desafios e pelo aprendizado contínuo, busco oportunidades para aplicar e aprimorar meus conhecimentos.',
      ],
      socialHeading: 'Redes sociais',
    },
    tech: {
      indexLabel: '02 // Stack Técnica',
      title: 'Tecnologias',
      description:
        'Ferramentas, linguagens e bancos de dados utilizados no dia a dia para construir sistemas resilientes.',
      categories: {
        javascript: 'Frontend & Runtime',
        python: 'Automação & Backend',
        java: 'Sistemas Corporativos',
        react: 'Interfaces Modernas',
        nextjs: 'Fullstack SSR',
        'sql-server': 'SGBD Corporativo',
        postgresql: 'Open Source RDBMS',
        mysql: 'Alta Performance',
      },
    },
    projects: {
      indexLabel: '03 // Portfólio',
      title: 'Projetos',
      description:
        'Soluções desenvolvidas com foco em clareza arquitetural, usabilidade e código limpo.',
      statusLabels: {
        inProgress: 'Em Construção',
        completed: 'Finalizado',
      },
      codeButton: 'Código',
      demoButton: 'Demo',
      detailsButton: 'Detalhes',
      modalTechTitle: 'Tecnologias utilizadas',
      closeModalLabel: 'Fechar detalhes do projeto',
      items: {
        'easy-fin': {
          name: 'Controle de orçamento',
          summary: 'Serviço de controle de orçamento pessoal.',
          description:
            'Plataforma web PaaS voltada para registro de metas, demonstrativo da evolução ao longo do período e controle de gastos mensais por categorias como Mercado, Jogos e Cuidados pessoais para identificar padrões de consumo.',
        },
        portfolio: {
          name: 'Portfolio',
          summary: 'Portfolio pessoal.',
          description:
            'Portfólio pessoal desenvolvido em JavaScript com React, Next.js e Tailwind CSS apresentando projetos, trajetória técnica e canal direto de contato.',
        },
        'golden-equation': {
          name: 'Golden Equation',
          summary: 'Projeto para calcular Bhaskara.',
          description:
            'Projeto desenvolvido com Lovable focado em resolver equações quadráticas passo a passo utilizando a fórmula de Bhaskara.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Carreira',
      title: 'Experiências',
      items: {
        o2b: {
          eyebrow: 'Tecnologia & Dados',
          description: 'Administração de bancos de dados e infraestrutura Cloud.',
        },
        dotz: {
          eyebrow: 'Fidelidade & Ecossistema',
          description: 'Operação de ambientes críticos de alta disponibilidade.',
        },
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
        'Tem um projeto, desafio de banco de dados ou oportunidade? Envie uma mensagem.',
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
      submittingButton: 'Enviando...',
      subjectPrefix: 'Portfólio proposta - ',
      openEmailClient: 'Abrir cliente de e-mail',
      directEmailHint:
        'Se preferir, você também pode abrir diretamente seu cliente de e-mail ou escrever para',
      feedback: {
        success:
          'Mensagem validada e registrada com sucesso! Você pode abrir o cliente de e-mail ou enviar diretamente para pedrovotf@gmail.com.',
        networkError:
          'Não foi possível processar o envio agora. Tente novamente ou envie diretamente para pedrovotf@gmail.com.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Obsidian Studio • Next.js & Cloud Data Engineering',
    },
  },

  en: {
    meta: {
      title: 'Pedro Fonseca — Developer & Database Administrator',
      description:
        'Portfolio of Pedro Fonseca: high-availability data architecture, cloud database administration (GCP & OCI), and scalable backend engineering.',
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
      roles: ['Developer', 'Database Administrator'],
      subtitle:
        'High-availability data architecture and scalable backend engineering in Cloud environments.',
      ctaProjects: 'View Projects',
      ctaContact: 'Get in touch',
      portraitAlt: 'Portrait of Pedro Fonseca at his workstation',
      badgeLabel: 'CLOUD INFRA',
      badgeValue: '15+ GCP & OCI Instances',
    },
    about: {
      indexLabel: '01 // About Me',
      location: 'Brasília, DF',
      eyebrow: 'Background & Focus',
      title: 'About Me',
      photoAlt: 'Outdoor portrait of Pedro Fonseca',
      paragraphs: [
        'I am a Brazilian technology professional with experience in Database Administration and cloud infrastructure. My journey began at the age of 18, working in internal technology operations and managing DBMS (database systems) in IaaS and SaaS models. I have been responsible for internal automations and the management of more than 15 instances distributed across more than 4 DBMS in the cloud, using Google Cloud (GCP) and Oracle Cloud (OCI).',
        'Currently, I am improving my skills in Java, Python, and JavaScript, aiming to strategically integrate backend development and infrastructure. Additionally, I plan to pursue a postgraduate degree and an MBA to strengthen my academic foundation and business vision.',
        'Driven by challenges and continuous learning, I seek opportunities to apply and enhance my knowledge.',
      ],
      socialHeading: 'Social profiles',
    },
    tech: {
      indexLabel: '02 // Tech Stack',
      title: 'Technologies',
      description:
        'Tools, languages, and databases used every day to design resilient systems.',
      categories: {
        javascript: 'Frontend & Runtime',
        python: 'Automation & Backend',
        java: 'Enterprise Systems',
        react: 'Modern Interfaces',
        nextjs: 'Fullstack SSR',
        'sql-server': 'Enterprise RDBMS',
        postgresql: 'Open Source RDBMS',
        mysql: 'High Performance',
      },
    },
    projects: {
      indexLabel: '03 // Portfolio',
      title: 'Projects',
      description:
        'Solutions engineered with a focus on architectural clarity, usability, and clean code.',
      statusLabels: {
        inProgress: 'Under Construction',
        completed: 'Completed',
      },
      codeButton: 'Code',
      demoButton: 'Demo',
      detailsButton: 'Details',
      modalTechTitle: 'Technologies used',
      closeModalLabel: 'Close project details',
      items: {
        'easy-fin': {
          name: 'Budget Control',
          summary: 'Personal budget management service.',
          description:
            'Web PaaS platform designed for goal tracking, progress monitoring over time, and categorizing monthly expenses such as groceries, games, and personal care to uncover spending patterns.',
        },
        portfolio: {
          name: 'Portfolio',
          summary: 'Personal portfolio.',
          description:
            'Personal portfolio built in JavaScript with React, Next.js, and Tailwind CSS showcasing projects, technical career, and direct contact.',
        },
        'golden-equation': {
          name: 'Golden Equation',
          summary: "Project to calculate quadratic equations using Bhaskara's formula.",
          description:
            'Vibe coding project built with Lovable — a quadratic equation solver powered by Bhaskara’s formula.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Career',
      title: 'Work Experiences',
      items: {
        o2b: {
          eyebrow: 'Technology & Data',
          description: 'Database administration and cloud infrastructure management.',
        },
        dotz: {
          eyebrow: 'Loyalty & Ecosystem',
          description: 'Operation of mission-critical high-availability data environments.',
        },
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
        'Have a project, database challenge, or opportunity? Send me a message.',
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
      submittingButton: 'Sending...',
      subjectPrefix: 'Portfolio inquiry - ',
      openEmailClient: 'Open email client',
      directEmailHint:
        'If you prefer, you can also open your email client directly or write to',
      feedback: {
        success:
          'Message validated and submitted! You can also open your email client or write directly to pedrovotf@gmail.com.',
        networkError:
          'Could not process your submission right now. Please try again or email pedrovotf@gmail.com directly.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Obsidian Studio • Next.js & Cloud Data Engineering',
    },
  },

  es: {
    meta: {
      title: 'Pedro Fonseca — Desarrollador y Administrador de Bases de Datos',
      description:
        'Portafolio de Pedro Fonseca: arquitectura de datos de alta disponibilidad, administración de bases de datos en la nube (GCP y OCI) y desarrollo backend escalable.',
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
      roles: ['Desarrollador', 'Adm. de Bases de Datos'],
      subtitle:
        'Arquitectura de datos de alta disponibilidad y desarrollo backend escalable en entornos Cloud.',
      ctaProjects: 'Ver Proyectos',
      ctaContact: 'Ponerse en contacto',
      portraitAlt: 'Retrato de Pedro Fonseca en su estación de trabajo',
      badgeLabel: 'CLOUD INFRA',
      badgeValue: '15+ Instancias GCP y OCI',
    },
    about: {
      indexLabel: '01 // Sobre mí',
      location: 'Brasilia, DF',
      eyebrow: 'Trayectoria y Enfoque',
      title: 'Sobre mí',
      photoAlt: 'Retrato al aire libre de Pedro Fonseca',
      paragraphs: [
        'Soy un profesional brasileño del área de tecnología, con experiencia en Administración de Bases de Datos e infraestructura en la nube. Mi trayectoria comenzó a los 18 años, trabajando en operaciones internas de tecnología y en la administración de SGBD (sistemas de bases de datos) en modelos IaaS y SaaS. He sido responsable de automatizaciones internas y de la gestión de más de 15 instancias distribuidas en más de 4 SGBD en la nube de Google Cloud (GCP) y Oracle Cloud (OCI).',
        'Actualmente, estoy mejorando mis habilidades en Java, Python y JavaScript, con el objetivo de integrar estratégicamente el backend y la infraestructura. Además, tengo planes de cursar un posgrado y un MBA para fortalecer mi base académica y mi visión de negocios.',
        'Impulsado por los desafíos y el aprendizaje continuo, busco oportunidades para aplicar y mejorar mis conocimientos.',
      ],
      socialHeading: 'Redes sociales',
    },
    tech: {
      indexLabel: '02 // Stack Técnico',
      title: 'Tecnologías',
      description:
        'Herramientas, lenguajes y bases de datos utilizadas a diario para construir sistemas resilientes.',
      categories: {
        javascript: 'Frontend y Runtime',
        python: 'Automatización y Backend',
        java: 'Sistemas Corporativos',
        react: 'Interfaces Modernas',
        nextjs: 'Fullstack SSR',
        'sql-server': 'SGBD Corporativo',
        postgresql: 'Open Source RDBMS',
        mysql: 'Alto Rendimiento',
      },
    },
    projects: {
      indexLabel: '03 // Portafolio',
      title: 'Proyectos',
      description:
        'Soluciones desarrolladas con enfoque en claridad arquitectónica, usabilidad y código limpio.',
      statusLabels: {
        inProgress: 'En construcción',
        completed: 'Finalizado',
      },
      codeButton: 'Código',
      demoButton: 'Demo',
      detailsButton: 'Detalles',
      modalTechTitle: 'Tecnologías utilizadas',
      closeModalLabel: 'Cerrar detalles del proyecto',
      items: {
        'easy-fin': {
          name: 'Control de presupuesto',
          summary: 'Servicio de control de presupuesto personal.',
          description:
            'Plataforma web PaaS orientada al registro de metas, seguimiento de evolución y control de gastos mensuales por categorías como Mercado, Juegos y Cuidado personal para identificar patrones de gasto.',
        },
        portfolio: {
          name: 'Portafolio',
          summary: 'Portafolio personal.',
          description:
            'Portafolio personal desarrollado en JavaScript con React, Next.js y Tailwind CSS que presenta proyectos, experiencia técnica y contacto directo.',
        },
        'golden-equation': {
          name: 'Golden Equation',
          summary: 'Proyecto para calcular ecuaciones cuadráticas con Bhaskara.',
          description:
            'Proyecto creado con Lovable enfocado en resolver ecuaciones cuadráticas mediante la fórmula de Bhaskara.',
        },
      },
    },
    experience: {
      indexLabel: '04 // Carrera',
      title: 'Experiencias',
      items: {
        o2b: {
          eyebrow: 'Tecnología y Datos',
          description: 'Administración de bases de datos e infraestructura en la nube.',
        },
        dotz: {
          eyebrow: 'Fidelidad y Ecosistema',
          description: 'Operación de entornos críticos de alta disponibilidad.',
        },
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
        '¿Tienes un proyecto, desafío de bases de datos u oportunidad? Envía un mensaje.',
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
      submittingButton: 'Enviando...',
      subjectPrefix: 'Consulta sobre el portafolio - ',
      openEmailClient: 'Abrir cliente de correo',
      directEmailHint:
        'Si lo prefieres, también puedes abrir tu cliente de correo o escribir directamente a',
      feedback: {
        success:
          '¡Mensaje validado y enviado con éxito! También puedes abrir tu cliente de correo o escribir a pedrovotf@gmail.com.',
        networkError:
          'No fue posible procesar el envío ahora. Inténtalo de nuevo o escribe a pedrovotf@gmail.com.',
      },
    },
    footer: {
      copyright: '©pedrovotf',
      tagline: 'Obsidian Studio • Next.js & Cloud Data Engineering',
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
