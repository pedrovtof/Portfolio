/**
 * Static domain data for Pedro Fonseca's portfolio.
 * Centralizes navigation anchors, social links, categorized technical stack,
 * featured project links/media metadata, work experience brands, credentials
 * metadata, and contact defaults.
 */

export const DEFAULT_CONTACT_EMAIL = 'pedrovotf@gmail.com';

export const PORTFOLIO_PHOTOS = {
  hero: '/images/selfies/pvf_selfie_desk.jpg',
  about: '/images/selfies/pvf_selfie_adventure.jpg',
  contact: '/images/selfies/pvf_selfie_gcp_without_victor.jpg',
  fallbackAvatar: '/images/selfies/null_user_photo.png',
};

/**
 * Primary navigation section identifiers matching the page anchors in order.
 */
export const NAV_SECTION_IDS = [
  'sobre-mim',
  'tecnologias',
  'projetos',
  'experiencia',
  'recomendacoes',
  'contato',
];

/**
 * External social profile links displayed in the About section.
 */
export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/pedrovtof',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pedrovotf/',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/pedrovtof/',
    icon: 'instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/pedrovtof/',
    icon: 'facebook',
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    href: 'https://x.com/PedroVi13262224',
    icon: 'twitter',
  },
  {
    id: 'discord',
    label: 'Discord',
    href: 'https://discord.com',
    icon: 'discord',
  },
];

/**
 * Technical stack organized into four engineering domains for the
 * Technologies section. Entries without a static PNG asset declare
 * `iconPath: null` and render a styled monospace badge directly.
 */
export const TECH_GROUPS = [
  {
    id: 'backend-frontend',
    items: [
      {
        id: 'csharp-dotnet',
        name: 'C# / .NET',
        badge: 'C#',
        iconPath: '/images/tech/csharp.png',
      },
      {
        id: 'python',
        name: 'Python',
        badge: 'PY',
        iconPath: '/images/tech/python.png',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        badge: 'ND',
        iconPath: null,
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        badge: 'JS',
        iconPath: '/images/tech/js.png',
      },
      {
        id: 'react-nextjs',
        name: 'React & Next.js',
        badge: 'RE',
        iconPath: '/images/tech/react.png',
      },
      {
        id: 'tailwind-mui',
        name: 'Tailwind & MUI',
        badge: 'UI',
        iconPath: null,
      },
    ],
  },
  {
    id: 'databases',
    items: [
      {
        id: 'sql-server',
        name: 'SQL Server',
        badge: 'MS',
        iconPath: '/images/tech/sql-server.png',
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        badge: 'PG',
        iconPath: '/images/tech/postgre.png',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        badge: 'MY',
        iconPath: '/images/tech/mysql.png',
      },
      {
        id: 'oracledb',
        name: 'OracleDB',
        badge: 'OR',
        iconPath: null,
      },
      {
        id: 'redis',
        name: 'Redis',
        badge: 'RD',
        iconPath: null,
      },
      {
        id: 'clickhouse-nosql',
        name: 'ClickHouse & MongoDB',
        badge: 'OL',
        iconPath: null,
      },
    ],
  },
  {
    id: 'cloud-devops',
    items: [
      {
        id: 'gcp',
        name: 'Google Cloud (GCP)',
        badge: 'GC',
        iconPath: null,
      },
      {
        id: 'oci',
        name: 'Oracle Cloud (OCI)',
        badge: 'OC',
        iconPath: null,
      },
      {
        id: 'aws',
        name: 'AWS',
        badge: 'AW',
        iconPath: null,
      },
      {
        id: 'docker',
        name: 'Docker',
        badge: 'DK',
        iconPath: '/images/tech/docker.png',
      },
      {
        id: 'kubernetes',
        name: 'Kubernetes (K8s)',
        badge: 'K8',
        iconPath: null,
      },
      {
        id: 'terraform-cicd',
        name: 'Terraform & CI/CD',
        badge: 'TF',
        iconPath: null,
      },
    ],
  },
  {
    id: 'architecture-ai',
    items: [
      {
        id: 'kong',
        name: 'Kong API Gateway',
        badge: 'KG',
        iconPath: '/images/tech/kong-api-gateway.png',
      },
      {
        id: 'observability',
        name: 'Grafana & Prometheus',
        badge: 'OB',
        iconPath: null,
      },
      {
        id: 'linux',
        name: 'Linux',
        badge: 'LX',
        iconPath: null,
      },
      {
        id: 'ai-first',
        name: 'AI-First & MCP',
        badge: 'AI',
        iconPath: null,
      },
    ],
  },
];

/**
 * Flat list of all technologies derived from TECH_GROUPS for convenient lookups.
 */
export const TECH_STACK = TECH_GROUPS.flatMap((group) => group.items);

/**
 * Featured portfolio projects with repository URLs, production links, preview
 * assets, artwork identifiers, privacy flags, and technology badges.
 */
export const PROJECTS_META = [
  {
    id: 'easy-fin',
    statusType: 'active',
    artworkType: 'easyFinArchitecture',
    preview: '/images/projects/easy_fin.png',
    linkCode: 'https://github.com/pedrovtof/Nievo-easy-fin',
    linkDemo: null,
    isPrivateCode: false,
    technologies: [
      { name: 'C# / .NET 10', icon: '/images/tech/csharp.png', badge: 'C#' },
      { name: 'React 19 + MUI', icon: '/images/tech/react.png', badge: 'RE' },
      { name: 'Python / Alembic', icon: '/images/tech/python.png', badge: 'PY' },
      { name: 'PostgreSQL', icon: '/images/tech/postgre.png', badge: 'PG' },
      { name: 'Redis', icon: null, badge: 'RD' },
      { name: 'ClickHouse', icon: null, badge: 'CH' },
      { name: 'Kong API Gateway', icon: '/images/tech/kong-api-gateway.png', badge: 'KG' },
      { name: 'Docker', icon: '/images/tech/docker.png', badge: 'DK' },
    ],
  },
  {
    id: 'selo-facil',
    statusType: 'production',
    artworkType: 'seloFacilErp',
    preview: null,
    linkCode: null,
    linkDemo: 'https://selofacil.com/',
    isPrivateCode: true,
    technologies: [
      { name: 'Node.js / Express', icon: null, badge: 'ND' },
      { name: 'MySQL', icon: '/images/tech/mysql.png', badge: 'MY' },
      { name: 'ERP Sankhya', icon: null, badge: 'ERP' },
      { name: 'Docker', icon: '/images/tech/docker.png', badge: 'DK' },
      { name: 'AWS', icon: null, badge: 'AWS' },
      { name: 'Grafana & Prometheus', icon: null, badge: 'OBS' },
      { name: 'Google Gemini', icon: null, badge: 'AI' },
    ],
  },
  {
    id: 'nievo-ai',
    statusType: 'active',
    artworkType: 'nievoAiAgents',
    preview: null,
    linkCode: 'https://github.com/pedrovtof/Nievo-AI',
    linkDemo: null,
    isPrivateCode: false,
    technologies: [
      { name: 'Multi-Agent Orchestration', icon: null, badge: 'AI' },
      { name: 'Docker MCP Gateway', icon: '/images/tech/docker.png', badge: 'DK' },
      { name: 'Google Stitch MCP', icon: null, badge: 'MCP' },
      { name: 'YAML Manifests', icon: null, badge: 'YML' },
      { name: 'Git Submodule', icon: null, badge: 'GIT' },
      { name: 'Gemini Code Review', icon: null, badge: 'GCI' },
    ],
  },
  {
    id: 'nievo-sofia',
    statusType: 'inProgress',
    artworkType: 'nievoSofiaSocial',
    preview: null,
    linkCode: 'https://github.com/pedrovtof/Nievo-Sofia',
    linkDemo: null,
    isPrivateCode: false,
    technologies: [
      { name: 'Python', icon: '/images/tech/python.png', badge: 'PY' },
      { name: 'FastAPI', icon: null, badge: 'API' },
      { name: 'SQLAlchemy 2.0', icon: null, badge: 'ORM' },
      { name: 'Alembic', icon: null, badge: 'MIG' },
      { name: 'PostgreSQL', icon: '/images/tech/postgre.png', badge: 'PG' },
      { name: 'pytest', icon: null, badge: 'TST' },
      { name: 'Docker', icon: '/images/tech/docker.png', badge: 'DK' },
      { name: 'MkDocs Material', icon: null, badge: 'DOC' },
    ],
  },
];

/**
 * Work experience brand metadata in reverse chronological order,
 * including static logos and monogram fallbacks.
 */
export const EXPERIENCE_BRANDS = [
  {
    id: 'dotz',
    name: 'Dotz',
    logo: '/images/brands/dotz-logo.png',
    monogram: 'DZ',
    accent: 'primary',
  },
  {
    id: 'navya',
    name: 'Navya — Projeto Selo Fácil',
    logo: null,
    monogram: 'NV',
    accent: 'primary',
  },
  {
    id: 'o2b',
    name: 'O2B',
    logo: '/images/brands/02b-logo.png',
    monogram: 'O2B',
    accent: 'neutral',
  },
];

/**
 * Technical certifications metadata displayed within the Experience & Education section.
 */
export const CERTIFICATIONS_META = [
  {
    id: 'gcp-foundations',
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google Cloud',
  },
  {
    id: 'agile-scrum',
    title: 'Agile Projects in SCRUM',
    issuer: 'SCRUM',
  },
  {
    id: 'csharp-foundations',
    title: 'C# Foundations — Literal & Variable Values (Microsoft)',
    issuer: 'Microsoft',
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding',
    issuer: 'AI-First Engineering',
  },
];
