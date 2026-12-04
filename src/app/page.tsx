import { HeroSection } from '@/components/hero-section'
import { PortfolioShell } from '@/components/portfolio-shell'
import { ProjectGrid } from '@/components/projects/project-grid'
import { selectedWork } from '@/content/work'
import { ContactSection } from '@/components/contact-section'

export default function Home() {
  return (
    <PortfolioShell>
      <HeroSection />
      <section id="work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <ProjectGrid projects={selectedWork} label="Selected work" />
      </section>
      <ContactSection />
    </PortfolioShell>
  )
}
