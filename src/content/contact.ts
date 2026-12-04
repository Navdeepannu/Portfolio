import { profile } from '@/content/portfolio'

/** All contact surfaces use the existing profile URLs. */
export const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'X', href: profile.x },
] as const
