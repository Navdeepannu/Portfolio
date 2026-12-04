import Link from 'next/link'
import { SectionDivider } from '@/components/section-divide'
import { cn } from '@/lib/utils'
import { SharedView } from '@/components/motion/shared-view'

type ProjectCaptionProps = {
  title: string
  context: string
  href: string
  description?: string
  compact?: boolean
  transitionId?: string
}

export function ProjectCaption({
  title,
  context,
  href,
  description,
  compact = false,
  transitionId,
}: ProjectCaptionProps) {
  return (
    <div className={cn('relative p-[var(--content-inset)]', compact && 'text-xs')}>
      <SectionDivider />
      <h3 className={cn('text-sm leading-relaxed font-normal', compact && 'text-xs')}>
        <Link href={href} className="underline-offset-4 hover:underline">
          {transitionId ? (
            <SharedView name={`project-title-${transitionId}`} kind="text">
              <span>{title}</span>
            </SharedView>
          ) : (
            title
          )}{' '}
          <span aria-hidden="true" className="text-muted-foreground mx-2">
            /
          </span>{' '}
          <span className="text-muted-foreground">{context}</span>
        </Link>
      </h3>
      {description && (
        <p className="text-muted-foreground mt-2 max-w-prose text-sm leading-relaxed">
          {description}
        </p>
      )}
      <SectionDivider edge="end" />
    </div>
  )
}
