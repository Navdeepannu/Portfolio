import Image from 'next/image'
import type { Project } from '@/content/portfolio'
import { Arrow } from './arrow'

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  const content = (
    <>
      <div className="project-title-row">
        <h3>{project.name}</h3>
        {project.href && <Arrow diagonal />}
      </div>
      <p className="project-description">{project.description}</p>
    </>
  )

  return (
    <article
      className={`project${featured ? ' project-featured' : ''}${project.preview ? '' : ' project-compact'}`}
    >
      {project.preview && (
        <div className={`project-preview preview-${project.preview.tone}`}>
          <Image
            src={project.preview.src}
            alt={project.preview.alt}
            fill
            sizes={
              featured ? '(max-width: 768px) 100vw, 1088px' : '(max-width: 768px) 100vw, 520px'
            }
            className="project-image"
            {...(featured ? { preload: true } : {})}
          />
        </div>
      )}
      <div className="project-info">
        <div className="project-meta">
          <span>{project.kind}</span>
          <span className="project-status">{project.status}</span>
        </div>
        {project.href ? (
          <a className="project-link" href={project.href}>
            {content}
          </a>
        ) : (
          content
        )}
        <p className="project-contribution">{project.contribution}</p>
        <ul className="tech-list" aria-label="Technologies">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
