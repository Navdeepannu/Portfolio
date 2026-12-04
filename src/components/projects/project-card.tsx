import { projectHref, type ProjectEntry, type ProjectLayout } from '@/lib/project-types'
import { ProjectCaption } from './project-caption'
import { ProjectMedia } from './project-media'

const layouts: Record<ProjectLayout, number> = {
  featured: 16 / 9,
  landscape: 16 / 10,
  portrait: 3 / 4,
  square: 1,
}

export function ProjectCard({
  project,
  showDescription = false,
  compact = false,
}: {
  project: ProjectEntry
  showDescription?: boolean
  compact?: boolean
}) {
  const aspectRatio =
    project.aspectRatio ??
    (project.media.type === 'image' && project.media.width && project.media.height
      ? undefined
      : layouts[project.layout ?? 'landscape'])
  return (
    <li className="min-w-0">
      <article className="relative min-w-0">
        <ProjectMedia
          media={project.media}
          transitionId={project.slug}
          aspectRatio={aspectRatio}
          sizes={
            compact
              ? '(min-width: 1560px) 18vw, (min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw'
              : '(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw'
          }
        />
        <ProjectCaption
          title={project.title}
          context={project.context}
          href={projectHref(project)}
          description={showDescription ? project.description : undefined}
          compact={compact}
          transitionId={project.slug}
        />
      </article>
    </li>
  )
}
