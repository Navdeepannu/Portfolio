import type { ReactNode } from 'react'
import { GridGuides } from '@/components/grid-guides'
import { SideNav } from '@/components/side-nav'
import { cn } from '@/lib/utils'
import { PageView } from '@/components/motion/shared-view'

/** The existing page grid, shared by the index and project detail routes. */
export function PortfolioShell({
  children,
  gallery = false,
}: {
  children: ReactNode
  gallery?: boolean
}) {
  return (
    <div className="pt-[var(--header-height)] lg:pt-0">
      <SideNav />
      <div
        className="grid gap-x-[var(--grid-gap)] px-[var(--page-gutter)]"
        style={{ gridTemplateColumns: 'var(--page-tracks)' }}
      >
        <div
          className="@container/editorial min-w-0"
          style={{ gridColumn: 'var(--content-placement)' }}
        >
          <PageView>
            <main
              id="main-content"
              tabIndex={-1}
              className={cn(
                'relative isolate min-w-0',
                gallery &&
                  '[--lab-tracks:repeat(var(--lab-columns),minmax(0,1fr))] @min-[960px]/editorial:[--lab-columns:4]',
              )}
            >
              <GridGuides gallery={gallery} />
              {children}
            </main>
          </PageView>
        </div>
      </div>
    </div>
  )
}
