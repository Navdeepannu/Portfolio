'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'open-source', label: 'Open source' },
  { id: 'contact', label: 'Contact' },
] as const

export function SectionNavigation() {
  const [active, setActive] = useState<string>('work')

  useEffect(() => {
    let frame = 0
    const update = () => {
      const threshold = Math.min(window.innerHeight * 0.35, 240)
      let current: string = 'work'

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= threshold) current = section.id
      }

      // Contact can be shorter than the viewport; still mark it at the end.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = 'contact'
      }
      setActive(current)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <nav className="section-nav" aria-label="Portfolio sections">
      {sections.map((section, index) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          aria-current={active === section.id ? 'location' : undefined}
        >
          <span className="nav-index" aria-hidden="true">
            0{index + 1}
          </span>
          <span>{section.label}</span>
        </a>
      ))}
    </nav>
  )
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <svg
        className="theme-sun"
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </svg>
      <svg
        className="theme-moon"
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.4 15.1A8.8 8.8 0 0 1 8.9 3.6 8.8 8.8 0 1 0 20.4 15.1Z" />
      </svg>
    </button>
  )
}

const typeChoices = [
  { id: 'editorial', name: 'Editorial', sample: 'Aa', detail: 'Newsreader' },
  { id: 'grotesk', name: 'Grotesk', sample: 'Aa', detail: 'Geist' },
  { id: 'mono', name: 'Mono', sample: 'Aa', detail: 'Geist Mono' },
] as const
type TypeChoice = (typeof typeChoices)[number]['id']

export function TypeStudy() {
  const [choice, setChoice] = useState<TypeChoice>('editorial')

  useEffect(() => {
    document.documentElement.dataset.type = choice
    return () => {
      delete document.documentElement.dataset.type
    }
  }, [choice])

  return (
    <div className="type-study">
      <div className="lab-caption">
        <div>
          <h3>Type study</h3>
          <p>Change the headline type across this page.</p>
        </div>
        <span className="mono-label">01 / 02</span>
      </div>
      <div className="type-options" role="group" aria-label="Headline typography">
        {typeChoices.map((item) => (
          <button
            key={item.id}
            className={`type-option type-option--${item.id}`}
            aria-pressed={choice === item.id}
            type="button"
            onClick={() => setChoice(item.id)}
          >
            <span className="type-sample" aria-hidden="true">
              {item.sample}
            </span>
            <span className="type-name">{item.name}</span>
            <span className="type-detail">{item.detail}</span>
          </button>
        ))}
      </div>
      <a className="text-link" href="#work">
        Look at the headline <span aria-hidden="true">↑</span>
      </a>
    </div>
  )
}
