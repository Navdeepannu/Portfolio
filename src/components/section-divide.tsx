import { cn } from '@/lib/utils'

export function SectionDivider({ edge = 'start' }: { edge?: 'start' | 'end' }) {
  return (
    <div
      data-grid-guide=""
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 h-px bg-[var(--grid-line)]',
        edge === 'start' ? 'top-0' : 'bottom-0',
      )}
    />
  )
}
