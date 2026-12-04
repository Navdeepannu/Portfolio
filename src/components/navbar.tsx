import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { GridToggle } from './grid-toggle'

import { SideNav } from './side-nav'

export function Navbar() {
  return (
    <header className="bg-transparent fixed inset-x-0 top-0 z-40 flex h-[var(--header-height)] items-center justify-between gap-2 border-b border-[var(--grid-line)] px-[var(--page-gutter)] backdrop-blur-sm lg:static lg:h-0 lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
      {/* Desktop identity */}
      <Link
        href="/"
        className="hidden text-sm font-normal lg:fixed lg:top-3 lg:left-[var(--page-gutter)] lg:z-40 lg:flex lg:min-h-11 lg:items-center"
      >
        Navdeep Singh
      </Link>

      {/* Mobile navigation */}
      <SideNav variant="mobile" />

      {/* Theme switcher */}
      <div className="flex shrink-0 items-center gap-1 lg:fixed lg:top-3 lg:right-[var(--page-gutter)] lg:z-40">
        <GridToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}
