import type { ProjectEntry } from '@/lib/project-types'
import { ProjectCard } from './project-card'

export function ProjectGrid({
  projects,
  label,
}: {
  projects: readonly ProjectEntry[]
  label: string
}) {
  return (
    <div className="@container/projects">
      <ul
        aria-label={label}
        className="grid items-start gap-[var(--grid-gap)]"
        style={{ gridTemplateColumns: 'var(--content-tracks)' }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </div>
  )
}
