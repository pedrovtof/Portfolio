/**
 * Static domain data for Pedro Fonseca's portfolio.
 * Centralizes navigation anchors, social links, core technical stack,
 * project links/media metadata, work experience brands, and contact defaults.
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
 * Core technical stack displayed in the Technologies section.
 */
export const TECH_STACK = [
  {
    id: 'javascript',
    name: 'JavaScript',
    badge: 'JS',
    iconPath: '/images/tech/js.png',
  },
  {
    id: 'python',
    name: 'Python',
    badge: 'PY',
    iconPath: '/images/tech/python.png',
  },
  {
    id: 'java',
    name: 'Java',
    badge: 'JV',
    iconPath: '/images/tech/java.png',
  },
  {
    id: 'react',
    name: 'React',
    badge: 'RE',
    iconPath: '/images/tech/react.png',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    badge: 'NX',
    iconPath: '/images/tech/next-js.png',
  },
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
];

/**
 * Featured portfolio projects with repository URLs, live demos, previews,
 * artwork style identifiers, and associated technology badges.
 */
export const PROJECTS_META = [
  {
    id: 'easy-fin',
    statusType: 'inProgress',
    artworkType: 'budgetChart',
    preview: '/images/projects/easy_fin.png',
    linkCode: 'https://github.com/pedrovtof/Nievo-easy-fin',
    linkDemo: 'https://github.com/pedrovtof/Nievo-easy-fin',
    technologies: [
      { name: 'JavaScript', icon: '/images/tech/js.png' },
      { name: 'Python', icon: '/images/tech/python.png' },
      { name: 'PostgreSQL', icon: '/images/tech/postgre.png' },
      { name: 'C#', icon: '/images/tech/csharp.png' },
      { name: 'Kong API Gateway', icon: '/images/tech/kong-api-gateway.png' },
      { name: 'Docker', icon: '/images/tech/docker.png' },
    ],
  },
  {
    id: 'portfolio',
    statusType: 'completed',
    artworkType: 'portfolioCode',
    preview: '/images/projects/portfolio.png',
    linkCode: 'https://github.com/pedrovtof/Portfolio',
    linkDemo: 'https://portfolio-two-blush-90.vercel.app/',
    technologies: [
      { name: 'JavaScript', icon: '/images/tech/js.png' },
      { name: 'React', icon: '/images/tech/react.png' },
      { name: 'Next.js', icon: '/images/tech/next-js.png' },
    ],
  },
  {
    id: 'golden-equation',
    statusType: 'completed',
    artworkType: 'bhaskaraFormula',
    preview: '/images/projects/lovable_math_bask.png',
    linkCode: 'https://github.com/pedrovtof/golden-aqua-solver',
    linkDemo: 'https://golden-aqua-solver.lovable.app/',
    technologies: [
      { name: 'JavaScript', icon: '/images/tech/js.png' },
      { name: 'React', icon: '/images/tech/react.png' },
      { name: 'Lovable', icon: '/images/tech/lovable_logo_icon.png' },
    ],
  },
];

/**
 * Work experience brand metadata including static logos.
 */
export const EXPERIENCE_BRANDS = [
  {
    id: 'o2b',
    name: 'O2B',
    logo: '/images/brands/02b-logo.png',
    accent: 'neutral',
  },
  {
    id: 'dotz',
    name: 'Dotz',
    logo: '/images/brands/dotz-logo.png',
    accent: 'primary',
  },
];
