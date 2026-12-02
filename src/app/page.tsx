import Link from 'next/link'
import { CommandMenu } from '@/components/command-menu'
import { GitHubIcon } from '@/components/icons'
import { profile, profileLinks } from '@/content/portfolio'

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header wrap">
        <Link className="site-name" href="/">
          {profile.name}
        </Link>
        <div className="header-actions">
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

      <main id="main-content" className="canvas wrap" tabIndex={-1}>
        <h1 className="sr-only">{profile.name} — Portfolio</h1>
      </main>

      <footer className="site-footer wrap">
        <nav aria-label="Profile links">
          {profileLinks
            .filter((link) => link.id !== 'github')
            .map((link) => (
              <a key={link.id} href={link.href}>
                {link.label}
              </a>
            ))}
        </nav>
      </footer>
    </div>
  )
}
