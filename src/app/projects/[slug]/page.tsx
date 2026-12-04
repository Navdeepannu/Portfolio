import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectDetail } from '@/components/projects/project-detail'
import { allProjects, getProject } from '@/content/work'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return {
    title: `${project.title} • Navdeep Singh`,
    description: project.description ?? project.context,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} • Navdeep Singh`,
      description: project.description ?? project.context,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: 'summary',
      title: `${project.title} • Navdeep Singh`,
      description: project.description ?? project.context,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return <ProjectDetail key={project.slug} project={project} />
}
