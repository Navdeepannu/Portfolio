import { RowGuides } from '@/components/grid-guides'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative grid gap-x-[var(--grid-gap)] gap-y-6 pt-32 pb-12 lg:pt-[var(--content-start)]"
      style={{
        gridTemplateColumns: 'var(--content-tracks)',
      }}
    >
      <div className="relative col-span-full min-w-0">
        <RowGuides />
        <div className="">
          <h1
            id="hero-heading"
            className="font-serif text-[clamp(2.5rem,4.4vw,5rem)] leading-[1.06] tracking-tight text-balance"
          >
            I design interfaces and build them for the web
          </h1>
        </div>
      </div>

      <div className="relative col-span-full grid min-w-0 grid-cols-subgrid gap-y-[var(--text-row-gap)]">
        <RowGuides />
        <p
          className="text-muted-foreground min-w-0 text-base leading-relaxed"
          style={{ gridColumn: 'var(--content-left)' }}
        >
          I&apos;m Navdeep Singh, a design engineer working across visual identity, product
          design, and frontend development.
          {/* <Link
            href="/#contact"
            className="text-foreground mt-[var(--text-row-gap)] block w-fit text-sm underline underline-offset-4"
          >
            Get in touch
          </Link> */}
        </p>

        <p
          className="text-muted-foreground min-w-0 text-base leading-relaxed lg:text-[17px]"
          style={{ gridColumn: 'var(--content-right)' }}
        >
          Currently building{' '}
          <a
            href="https://navui.dev"
            className="text-foreground underline-offset-4 hover:underline"
          >
            NavUI
          </a>
          , an open-source library for building better interfaces.
        </p>
      </div>
    </section>
  )
}
