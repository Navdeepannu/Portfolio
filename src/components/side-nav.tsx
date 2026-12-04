'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SocialLinks } from '@/components/social-links'
import { cn } from '@/lib/utils'

const navigation = [
  { label: 'Work', href: '/#work', key: 'work' },
  { label: 'Lab', href: '/lab', key: 'lab' },
  { label: 'Contact', href: '/#contact', key: 'contact' },
] as const

type SideNavProps = {
  variant?: 'desktop' | 'mobile'
}

export function SideNav({ variant = 'desktop' }: SideNavProps) {
  const pathname = usePathname()
  const active =
    pathname === '/lab'
      ? 'lab'
      : pathname === '/' || pathname?.startsWith('/projects/')
        ? 'work'
        : null
  const nav = (
    <nav
      aria-label="Portfolio navigation"
      className={
        variant === 'desktop'
          ? 'flex flex-col items-start gap-0.5'
          : 'flex min-w-0 items-center gap-2.5 min-[380px]:gap-4 sm:gap-6 lg:hidden'
      }
    >
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={
            active === item.key
              ? pathname?.startsWith('/projects/')
                ? 'true'
                : 'page'
              : undefined
          }
          className={cn(
            'text-muted-foreground hover:text-foreground relative flex min-h-11 items-center text-xs whitespace-nowrap motion-safe:transition-colors min-[380px]:text-[13px] lg:min-h-8 lg:text-sm',
            active === item.key && 'text-portfolio-accent hover:text-portfolio-accent',
          )}
        >
          {active === item.key && (
            <span
              aria-hidden="true"
              className="bg-portfolio-accent absolute start-0 bottom-0 h-px w-full lg:-start-3 lg:top-1/2 lg:bottom-auto lg:size-1 lg:-translate-y-1/2"
            />
          )}
          {item.label}
        </Link>
      ))}
    </nav>
  )
  return variant === 'mobile' ? (
    nav
  ) : (
    <aside className="hidden lg:fixed lg:top-[var(--content-start)] lg:left-[var(--page-gutter)] lg:z-40 lg:flex lg:flex-col lg:gap-8">
      {nav}
      <SocialLinks compact />
    </aside>
  )
}
