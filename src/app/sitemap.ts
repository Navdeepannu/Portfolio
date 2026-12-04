import type { MetadataRoute } from 'next'
import { profile } from '@/content/portfolio'
import { allProjects } from '@/content/work'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${profile.url}/lab`, changeFrequency: 'monthly', priority: 0.8 },
    ...allProjects.map((project) => ({
      url: `${profile.url}/projects/${project.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
