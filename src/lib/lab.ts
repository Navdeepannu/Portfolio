import type { ExperimentEntry, LabCategory } from '@/lib/project-types'

export type LabFilter = 'all' | LabCategory

const categories: readonly { value: LabCategory; label: string }[] = [
  { value: 'components', label: 'Components' },
  { value: 'motion', label: 'Motion' },
  { value: 'design', label: 'Design' },
  { value: 'branding', label: 'Branding' },
  { value: 'code', label: 'Code' },
]

export function getLabFilters(
  entries: readonly ExperimentEntry[],
): { value: LabFilter; label: string }[] {
  return [
    { value: 'all', label: 'All' },
    ...categories.filter((category) =>
      entries.some((entry) => entry.category === category.value),
    ),
  ]
}

export function filterExperiments(entries: readonly ExperimentEntry[], filter: LabFilter) {
  return filter === 'all' ? entries : entries.filter((entry) => entry.category === filter)
}
