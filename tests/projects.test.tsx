import { describe, expect, test } from 'bun:test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { allProjects, getProject } from '../src/content/work'
import { ProjectCard } from '../src/components/projects/project-card'
import { ProjectMedia } from '../src/components/projects/project-media'
import { projectHref, type ProjectEntry } from '../src/lib/project-types'
import { experiments } from '../src/content/experiments'
import { filterExperiments, getLabFilters } from '../src/lib/lab'
import { contactLinks } from '../src/content/contact'
import { profile } from '../src/content/portfolio'

describe('project publishing contract', () => {
  test('every catalog entry has a unique route and an available preview', () => {
    const slugs = allProjects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const project of allProjects) {
      expect(project.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      expect(getProject(project.slug)).toBe(project)
      expect(projectHref(project)).toBe(`/projects/${project.slug}`)
      if (project.media.type === 'image') {
        expect(existsSync(join(process.cwd(), 'public', project.media.src))).toBe(true)
        expect(project.media.alt.length).toBeGreaterThan(10)
      }
    }
    expect(getProject('unknown-project')).toBeUndefined()
  })

  test('interactive controls remain outside the caption navigation link', () => {
    const project: ProjectEntry = {
      slug: 'interactive-test',
      title: 'Interactive study',
      context: 'Component',
      media: {
        type: 'custom',
        label: 'Interactive study preview',
        children: <button type="button">Try component</button>,
      },
    }
    const html = renderToStaticMarkup(<ProjectCard project={project} />)
    expect(html).toContain('<button type="button">Try component</button>')
    expect(html).toContain('aria-label="Interactive study preview"')
    const links = [...html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/g)].map((match) => match[0])
    expect(links).toHaveLength(1)
    expect(links[0]).toContain('href="/projects/interactive-test"')
    expect(links[0]).not.toContain('<button')
    expect(projectHref({ ...project, destination: 'https://example.com/study' })).toBe(
      'https://example.com/study',
    )
  })

  test('video previews reserve space and expose native playback and captions', () => {
    const html = renderToStaticMarkup(
      <ProjectMedia
        aspectRatio={4 / 3}
        media={{
          type: 'video',
          src: '/preview.mp4',
          poster: '/preview.webp',
          label: 'Motion study',
          captions: { src: '/preview.vtt', language: 'en', label: 'English' },
        }}
      />,
    )
    expect(html).toContain('aspect-ratio:')
    expect(html).toContain('controls=""')
    expect(html).toContain('preload="none"')
    expect(html).toContain('kind="captions"')
    expect(html).not.toContain('autoPlay')
    expect(html).not.toContain('autoplay')
  })

  test('images reserve their natural proportions unless an aspect ratio is authored', () => {
    const media = {
      type: 'image' as const,
      src: '/projects/invora.webp',
      alt: 'Invoice editor and live preview',
      width: 1600,
      height: 1235,
      fit: 'contain' as const,
    }
    const natural = renderToStaticMarkup(<ProjectMedia media={media} />)
    expect(natural).toContain(`aspect-ratio:${1600 / 1235}`)
    expect(natural).toContain('object-contain')
    const square = renderToStaticMarkup(<ProjectMedia media={media} aspectRatio={1} />)
    expect(square).toContain('aspect-ratio:1')
  })

  test('lab filters include only real categories and preserve entry order', () => {
    const filters = getLabFilters(experiments)
    expect(filters.map((filter) => filter.value)).toEqual([
      'all',
      'components',
      'motion',
      'design',
    ])
    expect(filterExperiments(experiments, 'all')).toBe(experiments)
    for (const filter of filters.slice(1)) {
      const results = filterExperiments(experiments, filter.value)
      expect(results.length).toBeGreaterThan(0)
      expect(results.every((entry) => entry.category === filter.value)).toBe(true)
      expect(results.map((entry) => experiments.indexOf(entry))).toEqual(
        results.map((entry) => experiments.indexOf(entry)).sort((a, b) => a - b),
      )
    }
    expect(filterExperiments(experiments, 'branding')).toEqual([])
  })

  test('contact surfaces use only the existing profile destinations', () => {
    expect(contactLinks.map((link) => link.href)).toEqual([
      `mailto:${profile.email}`,
      profile.linkedin,
      profile.github,
      profile.x,
    ])
  })
})
