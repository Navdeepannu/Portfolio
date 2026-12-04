import { RowGuides } from '@/components/grid-guides'
import { SocialLinks } from '@/components/social-links'

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-[var(--heading-gap)] pb-[var(--section-gap)]"
    >
      <div className="relative p-[var(--content-inset)]">
        <RowGuides />
        <h2 id="contact-heading" className="text-2xl leading-tight font-medium tracking-tight">
          Let&apos;s work together.
        </h2>
        <p className="text-muted-foreground mt-4 mb-5 max-w-prose text-base leading-relaxed">
          I&apos;m open to design engineering, frontend development, and interesting
          collaborations.
        </p>
        <SocialLinks />
      </div>
    </section>
  )
}
