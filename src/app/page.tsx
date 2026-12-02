import Image from 'next/image'
import { Arrow } from '@/components/arrow'
import { ProjectCard } from '@/components/project-card'
import {
  capabilities,
  contributions,
  explorations,
  profile,
  projects,
} from '@/content/portfolio'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header wrap">
        <a className="identity" href="#" aria-label="Navdeep Singh home">
          <span className="identity-mark" aria-hidden="true">
            NS
          </span>
          <span>Navdeep Singh</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-resume" href={profile.resume}>
          Resume <Arrow diagonal />
        </a>
      </header>

      <main id="main-content" className="wrap">
        <section className="hero" aria-labelledby="intro">
          <p className="eyebrow">
            <span className="availability-dot" /> Open to opportunities · Toronto, CA
          </p>
          <div className="hero-grid">
            <h1 id="intro">
              Design engineer.
              <br />
              Frontend developer.
            </h1>
            <div className="hero-aside">
              <p>
                I’m Navdeep, a design engineer and frontend developer. I turn complex ideas into
                clean, accessible interfaces and reusable systems.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  View my work <Arrow />
                </a>
                <a className="text-link" href={`mailto:${profile.email}`}>
                  Get in touch <Arrow diagonal />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>DESIGN × ENGINEERING</span>
            <span>Focused on interfaces, systems & interaction.</span>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <header className="section-header">
            <div>
              <span className="section-index">01 / WORK</span>
              <h2 id="work-title">Selected projects</h2>
            </div>
            <p>Independent products, client projects and open-source software.</p>
          </header>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.name} project={project} featured={index === 0} />
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="lab-title">
          <header className="section-header">
            <div>
              <span className="section-index">02 / EXPLORATIONS</span>
              <h2 id="lab-title">Interface experiments</h2>
            </div>
            <p>
              Smaller studies in typography, composition, components and motion. Part of my
              ongoing NavUI practice.
            </p>
          </header>
          <div className="exploration-grid">
            {explorations.map((item) => (
              <figure key={item.title} className="exploration">
                <div className="exploration-media">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 620px) 100vw, (max-width: 900px) 48vw, 520px"
                  />
                </div>
                <figcaption>
                  <span>{item.title}</span>
                  <span>{item.type}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <a className="text-link section-link" href="https://www.navui.dev/">
            More on NavUI <Arrow diagonal />
          </a>
        </section>

        <section className="section contributions" aria-labelledby="contributions-title">
          <header className="section-header">
            <div>
              <span className="section-index">03 / OPEN SOURCE</span>
              <h2 id="contributions-title">Contributing in public</h2>
            </div>
            <p>
              A few examples of improvements I’ve contributed to Kaneo, an open-source project
              management tool.
            </p>
          </header>
          <ul className="contribution-list">
            {contributions.map((item) => (
              <li key={item.href}>
                <a href={item.href}>
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </span>
                  <Arrow diagonal />
                </a>
              </li>
            ))}
          </ul>
          <a className="text-link section-link" href={profile.github}>
            GitHub profile <Arrow diagonal />
          </a>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <header className="section-header">
            <div>
              <span className="section-index">04 / ABOUT</span>
              <h2 id="about-title">How I work</h2>
            </div>
            <p>I care equally about how a product looks, how it works, and how it is built.</p>
          </header>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                I’m based in Toronto and focused on the craft of frontend and design
                engineering. My work spans the path from visual design and prototyping to
                production React interfaces.
              </p>
              <p>
                I build reusable foundations instead of one-off screens, pay attention to the
                details of interaction, and enjoy turning a design into a fast, usable product.
              </p>
              <a className="text-link" href={profile.resume}>
                View resume <Arrow diagonal />
              </a>
            </div>
            <dl className="capability-list">
              {capabilities.map(([name, detail]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <span className="section-index">05 / CONTACT</span>
          <div className="contact-grid">
            <div>
              <h2 id="contact-title">Let’s build something thoughtful.</h2>
              <p>
                Open to frontend and design engineering roles, collaboration and selected client
                work.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${profile.email}`}>
                Email me <Arrow diagonal />
              </a>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <span>© {new Date().getFullYear()} Navdeep Singh</span>
        <div>
          <a href={profile.github}>
            GitHub <Arrow diagonal />
          </a>
          <a href={profile.linkedin}>
            LinkedIn <Arrow diagonal />
          </a>
          <a href={profile.x}>
            X <Arrow diagonal />
          </a>
        </div>
      </footer>
    </>
  )
}
