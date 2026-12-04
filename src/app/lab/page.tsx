import type { Metadata } from 'next'
import { PortfolioShell } from '@/components/portfolio-shell'
import { LabGallery } from '@/components/projects/lab-gallery'
import { experiments } from '@/content/experiments'

export const metadata: Metadata = {
  title: 'Lab • Navdeep Singh',
  description: 'Interface components, motion experiments and design studies by Navdeep Singh.',
  alternates: { canonical: '/lab' },
  openGraph: {
    title: 'Lab • Navdeep Singh',
    description: 'Interface components, motion experiments and design studies.',
    url: '/lab',
  },
  twitter: {
    card: 'summary',
    title: 'Lab • Navdeep Singh',
    description: 'Interface components, motion experiments and design studies.',
  },
}

export default function LabPage() {
  return (
    <PortfolioShell gallery>
      <section
        aria-labelledby="lab-heading"
        className="pt-8 pb-[var(--section-gap)] lg:pt-[var(--content-start)]"
      >
        <h1 id="lab-heading" className="sr-only">
          Lab
        </h1>
        <LabGallery entries={experiments} />
      </section>
    </PortfolioShell>
  )
}
