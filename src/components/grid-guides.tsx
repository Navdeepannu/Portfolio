import { SectionDivider } from '@/components/section-divide'

/** One overlay owns every vertical guide, above all media and below page controls. */
export function GridGuides({ gallery = false }: { gallery?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-grid-guide=""
      className="pointer-events-none absolute inset-0 z-30 grid gap-x-[var(--grid-gap)]"
      style={{
        gridTemplateColumns: gallery ? 'var(--lab-tracks)' : 'var(--content-tracks)',
        viewTransitionName: 'portfolio-grid',
      }}
    >
      <span className="border-x border-[var(--grid-line)]" />
      <span className="hidden border-x border-[var(--grid-line)] min-[640px]:block" />
      {gallery && (
        <>
          <span className="hidden border-x border-[var(--grid-line)] @min-[960px]/editorial:block" />
          <span className="hidden border-x border-[var(--grid-line)] @min-[960px]/editorial:block" />
        </>
      )}
    </div>
  )
}

/** Mount inside a positioned row; its height comes entirely from the content. */
export function RowGuides() {
  return (
    <div
      aria-hidden="true"
      data-grid-guide=""
      className="pointer-events-none absolute inset-0 z-20"
    >
      <SectionDivider />
      <SectionDivider edge="end" />
    </div>
  )
}
