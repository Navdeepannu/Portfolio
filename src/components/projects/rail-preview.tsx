'use client'

import { useState, type ComponentType } from 'react'
import { Button } from '@/components/ui/button'

/** Import and mount the motion component only after explicit activation. */
export function RailPreview() {
  const [Demo, setDemo] = useState<ComponentType | null>(null)
  const [active, setActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function togglePreview() {
    if (active) {
      setActive(false)
      return
    }
    if (Demo) {
      setActive(true)
      return
    }
    setLoading(true)
    setError(false)
    try {
      const previewModule = await import('./rail-preview-demo')
      setDemo(() => previewModule.RailPreviewDemo)
      setActive(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-[var(--content-inset)]">
      <div className="flex min-h-0 w-full flex-1 items-center justify-center overflow-auto">
        {active && Demo ? (
          <Demo />
        ) : (
          <p className="text-xl font-medium tracking-tight">Rail navigation</p>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-center gap-2">
        <Button
          variant="outline"
          disabled={loading}
          aria-pressed={active}
          onClick={togglePreview}
        >
          {loading ? 'Loading preview…' : active ? 'Stop preview' : 'Load interactive preview'}
        </Button>
        <p aria-live="polite" className="text-muted-foreground text-xs">
          {error
            ? 'Preview could not load. Try again.'
            : active
              ? 'Hover, focus or tap to explore.'
              : 'Interactive navigation study'}
        </p>
      </div>
    </div>
  )
}
