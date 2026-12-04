export const profile = {
  name: 'Navdeep Singh',
  role: 'Design engineer & frontend developer',
  location: 'Toronto, Canada',
  email: 'navdeepannu0@gmail.com',
  github: 'https://github.com/Navdeepannu',
  linkedin: 'https://www.linkedin.com/in/navdeepsingh0/',
  x: 'https://x.com/navdeepannu0',
  resume: '/resume/resume.pdf',
  url: 'https://navdeepsingh.dev',
} as const

type Preview = {
  src: string
  alt: string
  width: number
  height: number
  tone: 'neutral' | 'blue' | 'green'
}

export type Project = {
  name: string
  kind: string
  status: string
  description: string
  contribution: string
  stack: readonly string[]
  preview?: Preview
  href?: string
  linkLabel?: string
}

export const projects: readonly Project[] = [
  {
    name: 'NavUI',
    kind: 'Open-source library',
    status: 'Live',
    description:
      'A collection of reusable React interfaces, accessible primitives, motion patterns and production-ready page blocks.',
    contribution:
      'Design system, component APIs, registry architecture, implementation and docs.',
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    preview: {
      src: '/projects/navui.webp',
      width: 1600,
      height: 871,
      alt: 'NavUI library homepage and reusable interface previews',
      tone: 'neutral',
    },
    href: 'https://www.navui.dev/',
    linkLabel: 'Explore NavUI',
  },
  {
    name: 'CableLink Solutions',
    kind: 'Client website',
    status: 'Live',
    description: 'A responsive marketing website for a Canadian telecommunications business.',
    contribution: 'Interface design, responsive development, content structure and deployment.',
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    preview: {
      src: '/projects/cablelink.webp',
      width: 1600,
      height: 883,
      alt: 'CableLink Solutions marketing homepage with service navigation and cabling illustration',
      tone: 'blue',
    },
    href: 'https://www.cablelinksolutions.ca/',
    linkLabel: 'Visit website',
  },
  {
    name: 'Invora',
    kind: 'Independent product',
    status: 'Prototype',
    description:
      'An invoice builder with dynamic forms, live totals and a print-ready document preview.',
    contribution: 'Product interface, form behavior and document layout.',
    stack: ['React', 'TypeScript', 'Next.js'],
    preview: {
      src: '/projects/invora.webp',
      width: 1600,
      height: 1235,
      alt: 'Invora website and invoice editor with a live document preview',
      tone: 'green',
    },
    href: 'https://invora-rust.vercel.app/',
    linkLabel: 'View prototype',
  },
  {
    name: 'Beam',
    kind: 'Independent product',
    status: 'In development',
    description:
      'A resume-to-website builder that helps turn an existing resume into a personal site.',
    contribution: 'Product design, upload flow, resume parsing and website generation.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'AI'],
    href: 'https://www.mybeam.page/',
    linkLabel: 'Explore Beam',
  },
]

export const explorations = [
  {
    title: 'Healthcare landing page',
    type: 'Marketing block',
    src: '/projects/healthcare.webp',
    width: 1600,
    height: 888,
    alt: 'Dark healthcare landing-page design with a mobile app preview',
  },
  {
    title: 'AI workspace',
    type: 'Marketing block',
    src: '/projects/workspace.webp',
    width: 1567,
    height: 1600,
    alt: 'Light AI workspace landing-page concept with a dashboard preview',
  },
  {
    title: 'Animated tabs',
    type: 'Interaction pattern',
    src: '/projects/animated-tabs.webp',
    width: 1600,
    height: 910,
    alt: 'Animated tabs component preview',
  },
  {
    title: 'Feature layout',
    type: 'Page block',
    src: '/projects/features.webp',
    width: 1600,
    height: 910,
    alt: 'Responsive feature-section design',
  },
] as const

export const contributions = [
  {
    title: 'Configurable Saturday week start',
    href: 'https://github.com/usekaneo/kaneo/pull/1416',
    description: 'Calendar settings · Merged',
  },
  {
    title: 'Constrain workflow column drag preview',
    href: 'https://github.com/usekaneo/kaneo/pull/1397',
    description: 'Drag and drop UX · Merged',
  },
] as const

export const capabilities = [
  ['Interface engineering', 'React, Next.js, TypeScript, HTML, CSS'],
  ['Design systems', 'Accessible components, tokens, Figma, Tailwind CSS'],
  ['Motion & interaction', 'Motion, CSS transitions, keyboard and focus states'],
  ['Product delivery', 'Node.js, PostgreSQL, Git, Vercel'],
] as const

export type SearchLink = {
  id: string
  label: string
  href: string
  keywords?: string[]
}

export const profileLinks: SearchLink[] = [
  { id: 'github', label: 'GitHub', href: profile.github, keywords: ['code', 'open source'] },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${profile.email}`,
    keywords: ['contact', 'message'],
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.linkedin,
    keywords: ['career', 'profile'],
  },
  { id: 'resume', label: 'Resume', href: profile.resume, keywords: ['cv', 'experience'] },
  { id: 'x', label: 'X', href: profile.x, keywords: ['twitter'] },
]

// Only real destinations are searchable while the landing page is being rebuilt.
export const searchGroups: { heading: string; items: SearchLink[] }[] = [
  { heading: 'Links', items: profileLinks },
  {
    heading: 'Projects',
    items: projects.flatMap((project) =>
      project.href
        ? [
            {
              id: project.name,
              label: project.name,
              href: project.href,
              keywords: [project.kind, ...project.stack],
            },
          ]
        : [],
    ),
  },
  {
    heading: 'Open source',
    items: contributions.map((item) => ({
      id: item.href,
      label: item.title,
      href: item.href,
      keywords: [item.description, 'Kaneo'],
    })),
  },
]
