
import Link from 'next/link'
import { RowGuides } from '@/components/grid-guides'
import { ProjectMedia } from './project-media'
import type { ProjectEntry } from '@/lib/project-types'
import { SharedView } from '@/components/motion/shared-view'

/** Expand this layout with verified case-study sections as they become available. */
export function ProjectDetail({ project }: { project: ProjectEntry }) {
  return (
    <article className="pt-12 pb-[var(--section-gap)] lg:pt-[var(--content-start)]">
      <div className="px-[var(--content-inset)] pb-[var(--heading-gap)]">
        <Link
          href="/#work"
          className="text-muted-foreground hover:text-foreground text-sm underline-offset-4 hover:underline"
        >
          ← Selected work
        </Link>
      </div>
      <header className="relative mb-[var(--heading-gap)] p-[var(--content-inset)]">
        <RowGuides />
        <p className="text-muted-foreground mb-3 text-sm">{project.context}</p>
        <SharedView name={`project-title-${project.slug}`} kind="text">
          <h1 className="text-[clamp(2.5rem,4.4vw,5rem)] leading-[1.06] font-medium tracking-[-0.055em] text-balance">
            {project.title}
          </h1>
        </SharedView>
        {project.description && (
          <p className="text-muted-foreground mt-6 max-w-prose text-base leading-relaxed">
            {project.description}
          </p>
        )}
        {project.externalUrl && (
          <a
            href={project.externalUrl}
            className="mt-6 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
          >
            {project.externalLabel ?? 'Visit project'}{' '}
            <span aria-hidden="true" className="ms-2">
              ↗
            </span>
          </a>
        )}
      </header>
      <ProjectMedia
        media={project.media}
        aspectRatio={project.aspectRatio}
        transitionId={project.slug}
      />
    </article>
  )
}
