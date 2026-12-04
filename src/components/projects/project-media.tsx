import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { ProjectMediaSource } from '@/lib/project-types'
import { SectionDivider } from '@/components/section-divide'
import { SharedView } from '@/components/motion/shared-view'

export function ProjectMedia({
  media,
  aspectRatio,
  sizes = '(min-width: 1024px) 70vw, 100vw',
  transitionId,
}: {
  media: ProjectMediaSource
  aspectRatio?: number
  sizes?: string
  transitionId?: string
}) {
  const frame = (
    <div
      className="bg-muted relative isolate min-w-0 overflow-hidden"
      style={{
        aspectRatio:
          aspectRatio ??
          (media.type === 'image' && media.width && media.height
            ? media.width / media.height
            : 16 / 10),
      }}
    >
      {media.type === 'image' && (
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          loading="lazy"
          className={cn(
            'object-top',
            media.fit === 'contain' ? 'object-contain' : 'object-cover',
          )}
        />
      )}
      {media.type === 'video' && (
        <video
          controls
          playsInline
          preload="none"
          poster={media.poster}
          aria-label={media.label}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={media.src} />
          {media.captions && (
            <track
              kind="captions"
              src={media.captions.src}
              srcLang={media.captions.language}
              label={media.captions.label}
              default
            />
          )}
          <a href={media.src}>Download {media.label}</a>
        </video>
      )}
      {media.type === 'custom' && (
        <div role="group" aria-label={media.label} className="absolute inset-0 overflow-auto">
          {media.children}
        </div>
      )}
      {media.type === 'placeholder' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-[var(--content-inset)] text-center">
          <span className="text-xl font-medium tracking-tight">{media.label}</span>
          <span className="text-muted-foreground text-xs">Preview forthcoming</span>
        </div>
      )}
      <SectionDivider />
    </div>
  )
  return transitionId ? (
    <SharedView name={`project-media-${transitionId}`}>{frame}</SharedView>
  ) : (
    frame
  )
}
