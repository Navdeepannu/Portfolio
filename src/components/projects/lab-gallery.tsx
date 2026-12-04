'use client'

import { useState } from 'react'
import { ProjectCard } from './project-card'
import { filterExperiments, getLabFilters, type LabFilter } from '@/lib/lab'
import type { ExperimentEntry } from '@/lib/project-types'

export function LabGallery({ entries }: { entries: readonly ExperimentEntry[] }) {
  const [filter, setFilter] = useState<LabFilter>('all')
  const visible = filterExperiments(entries, filter)
  return (
    <>
      <div
        role="group"
        aria-label="Filter lab by category"
        className="flex flex-wrap gap-x-6 gap-y-1 px-[var(--content-inset)] pb-[var(--text-row-gap)]"
      >
        {getLabFilters(entries).map((category) => (
          <button
            key={category.value}
            type="button"
            aria-pressed={filter === category.value}
            aria-controls="lab-results"
            onClick={() => setFilter(category.value)}
            className="text-muted-foreground hover:text-foreground aria-pressed:text-portfolio-accent flex min-h-11 items-center text-sm underline-offset-4 aria-pressed:underline"
          >
            {category.label}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? 'entry' : 'entries'} shown.{' '}
        {getLabFilters(entries).find((category) => category.value === filter)?.label}.
      </p>
      <ul
        id="lab-results"
        aria-label="Lab entries"
        className="grid items-start gap-[var(--grid-gap)]"
        style={{ gridTemplateColumns: 'var(--lab-tracks)' }}
      >
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} compact />
        ))}
      </ul>
    </>
  )
}
