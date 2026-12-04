import { contactLinks } from '@/content/contact'
import { cn } from '@/lib/utils'

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      aria-label="Contact and social links"
      className={cn(
        'flex flex-wrap flex-col text-sm',
        compact && 'max-w-40 gap-x-3 text-xs',
      )}
    >
      {contactLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            className="text-muted-foreground hover:text-foreground inline-flex min-h-8 items-center underline-offset-4 hover:underline"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
