import type { ReactNode } from 'react'

export type ProjectLayout = 'featured' | 'landscape' | 'portrait' | 'square'

export type ProjectMediaSource =
  | {
      type: 'image'
      src: string
      alt: string
      width?: number
      height?: number
      fit?: 'cover' | 'contain'
    }
  | {
      type: 'video'
      src: string
      poster: string
      label: string
      captions?: { src: string; language: string; label: string }
    }
  | { type: 'custom'; label: string; children: ReactNode }
  | { type: 'placeholder'; label: string }

export type ProjectEntry = {
  slug: string
  title: string
  context: string
  description?: string
  /** Overrides the caption destination; otherwise /projects/[slug]. */
  destination?: string
  externalUrl?: string
  externalLabel?: string
  layout?: ProjectLayout
  /** Width / height. Overrides natural image dimensions or the layout's default. */
  aspectRatio?: number
  media: ProjectMediaSource
}

export type LabCategory = 'components' | 'motion' | 'design' | 'branding' | 'code'
export type ExperimentEntry = ProjectEntry & { category: LabCategory }

export function projectHref(project: Pick<ProjectEntry, 'slug' | 'destination'>) {
  return project.destination ?? `/projects/${project.slug}`
}
