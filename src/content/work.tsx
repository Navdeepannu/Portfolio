import { projects } from '@/content/portfolio'
import { experiments } from '@/content/experiments'
import type { ProjectEntry } from '@/lib/project-types'

// Reuse the existing project facts. New standalone entries can be authored here.
function existingProject(name: string) {
  const source = projects.find((project) => project.name === name)
  if (!source) throw new Error(`Missing portfolio project: ${name}`)
  return {
    title: source.name,
    context: source.kind,
    description: source.description,
    externalUrl: source.href,
    externalLabel: source.linkLabel,
    media: source.preview
      ? {
          type: 'image' as const,
          src: source.preview.src,
          alt: source.preview.alt,
          width: source.preview.width,
          height: source.preview.height,
          fit: 'contain' as const,
        }
      : { type: 'placeholder' as const, label: source.name },
  }
}

export const selectedWork: readonly ProjectEntry[] = [
  {
    ...existingProject('NavUI'),
    slug: 'navui',
    context: 'Design system, open source',
    layout: 'landscape',
  },
  {
    ...existingProject('CableLink Solutions'),
    slug: 'cablelink-solutions',
    context: 'Website design & development',
    layout: 'landscape',
  },
  {
    ...existingProject('Invora'),
    slug: 'invora',
    context: 'Product design & engineering',
    layout: 'portrait',
  },
  {
    ...existingProject('Beam'),
    slug: 'beam',
    context: 'Product design & engineering',
    layout: 'square',
  },
]

export const allProjects = [...selectedWork, ...experiments]

export function getProject(slug: string) {
  return allProjects.find((project) => project.slug === slug)
}
