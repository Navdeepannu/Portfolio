import Image from 'next/image'
import Link from 'next/link'
import { CommandMenu } from '@/components/command-menu'
import { GitHubIcon } from '@/components/icons'
import { SectionNavigation, ThemeToggle, TypeStudy } from '@/components/portfolio-controls'
import { ProjectCard } from '@/components/project-card'
import { TypeBreak } from '@/components/type-break'
import {
  contributions,
  explorations,
  profile,
  profileLinks,
  projects,
} from '@/content/portfolio'

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header wrap">
        <Link className="site-name" href="/">
          <span className="identity-mark" aria-hidden="true">
            N<span>.</span>
          </span>
          <span>{profile.name}</span>
        </Link>
        <div className="header-actions">
          <ThemeToggle />
          <a
            className="icon-button"
            href={profile.github}
            aria-label="GitHub profile"
            title="GitHub profile"
          >
            <GitHubIcon />
          </a>
          <CommandMenu />
        </div>
      </header>

      <div className="portfolio-layout wrap">
        <aside className="left-rail">
          <SectionNavigation />
          <div className="rail-note">
            <span className="rail-note-line" aria-hidden="true" />
            <span>Toronto, Canada</span>
            <span>Design & engineering</span>
          </div>
        </aside>

        <main id="main-content" className="canvas" tabIndex={-1}>
          <section id="work" className="work-section">
            <div className="intro">
              <p className="intro-eyebrow">
                <span className="ink-dot" aria-hidden="true" /> DESIGN ENGINEER / FRONTEND
                DEVELOPER
              </p>
              <h1>
                I design and build
                <br className="desktop-break" /> software for the <em>web.</em>
              </h1>
              <div className="intro-bottom">
                <p>
                  I’m Navdeep Singh. I work on interfaces, design systems, and web products,
                  from the first sketch to the final implementation.
                </p>
                <p className="intro-current">
                  Currently building{' '}
                  <a href="https://www.navui.dev/">
                    NavUI <span aria-hidden="true">↗</span>
                  </a>
                  , an open-source React component library.
                </p>
              </div>
            </div>
            <div className="section-heading">
              <h2>Selected work</h2>
              <span className="mono-label">
                01 — {String(projects.length).padStart(2, '0')}
              </span>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </div>
          </section>

          <section id="experiments" className="portfolio-section">
            <div className="section-heading">
              <div>
                <h2>Experiments</h2>
                <p>
                  Interface studies, small components, and things I build to see how they feel.
                </p>
              </div>
              <span className="mono-label">THE LAB</span>
            </div>
            <div className="experiment-grid">
              {explorations.map((item) => (
                <figure key={item.title} className="experiment">
                  <a
                    href={item.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View full-size ${item.title} preview`}
                  >
                    <div className="experiment-media">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 700px) 94vw, 40vw"
                      />
                      <span className="project-open" aria-hidden="true">
                        ↗
                      </span>
                    </div>
                    <figcaption>
                      <span>{item.title}</span>
                      <span>{item.type}</span>
                    </figcaption>
                  </a>
                </figure>
              ))}
            </div>
            <div className="lab-grid">
              <TypeStudy />
              <TypeBreak />
            </div>
          </section>

          <section id="open-source" className="portfolio-section">
            <div className="section-heading">
              <div>
                <h2>Open source</h2>
                <p>A few contributions to software I use and care about.</p>
              </div>
              <GitHubIcon />
            </div>
            <div className="contribution-list">
              {contributions.map((item) => (
                <a key={item.href} className="contribution" href={item.href}>
                  <span className="contribution-repo">Kaneo</span>
                  <span className="contribution-title">{item.title}</span>
                  <span className="contribution-meta">{item.description}</span>
                  <span aria-hidden="true" className="project-arrow">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </section>

          <footer id="contact" className="portfolio-section site-footer">
            <div className="footer-top">
              <div>
                <h2>Let’s make something.</h2>
                <a className="contact-email" href={`mailto:${profile.email}`}>
                  {profile.email} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <a className="back-to-top" href="#work">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </div>
            <div className="footer-bottom">
              <nav aria-label="Profile links">
                {profileLinks
                  .filter((link) => link.id !== 'email')
                  .map((link) => (
                    <a key={link.id} href={link.href}>
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
              </nav>
              <span>Built by Navdeep.</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
