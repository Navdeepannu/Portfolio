import Image from 'next/image'
import type { Project } from '@/content/portfolio'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project">
      <a
        className="project-link"
        href={project.href}
        aria-label={`${project.name} — ${project.linkLabel ?? 'View project'}`}
      >
        <div
          className={`project-media project-media--${project.preview?.tone ?? 'beam'} project-media--${project.name.toLowerCase().replaceAll(' ', '-')}`}
        >
          {project.preview ? (
            <div className="project-image">
              <Image
                src={project.preview.src}
                alt={project.preview.alt}
                fill
                sizes="(max-width: 700px) 94vw, (max-width: 1000px) 45vw, 40vw"
                loading={index < 2 ? 'eager' : 'lazy'}
              />
            </div>
          ) : (
            <div className="beam-cover" aria-hidden="true">
              <div className="beam-cover-grid" />
              <span className="beam-name">{project.name}</span>
              <span className="beam-tagline">From résumé to website.</span>
            </div>
          )}
          <span className="project-open" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="project-caption">
          <h3>{project.name}</h3>
          <span className="project-kind">
            {project.kind}
            {project.status !== 'Live' ? ` · ${project.status}` : ''}
          </span>
          <span className="project-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </a>
      <p className="project-description">{project.description}</p>
      <p className="project-contribution">{project.contribution}</p>
    </article>
  )
}
