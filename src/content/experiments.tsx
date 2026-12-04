import { explorations } from '@/content/portfolio'
import { RailPreview } from '@/components/projects/rail-preview'
import type { ExperimentEntry } from '@/lib/project-types'

function image(index: number) {
  const source = explorations[index]
  return {
    type: 'image' as const,
    src: source.src,
    alt: source.alt,
    width: source.width,
    height: source.height,
    fit: 'contain' as const,
  }
}

export const experiments: readonly ExperimentEntry[] = [
  {
    slug: 'healthcare-landing-page',
    title: explorations[0].title,
    context: explorations[0].type,
    category: 'design',
    media: image(0),
  },
  {
    slug: 'ai-workspace',
    title: explorations[1].title,
    context: explorations[1].type,
    category: 'design',
    media: image(1),
  },
  {
    slug: 'animated-tabs',
    title: explorations[2].title,
    context: explorations[2].type,
    category: 'motion',
    media: image(2),
  },
  {
    slug: 'feature-layout',
    title: explorations[3].title,
    context: explorations[3].type,
    category: 'design',
    media: image(3),
  },
  {
    slug: 'rail-navigation',
    title: 'Rail navigation',
    context: 'Interactive component',
    category: 'components',
    description: 'A compact navigation component with hover, focus and touch interactions.',
    layout: 'square',
    aspectRatio: 1,
    media: {
      type: 'custom',
      label: 'Interactive rail navigation preview',
      children: <RailPreview />,
    },
  },
]
