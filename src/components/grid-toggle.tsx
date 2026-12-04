'use client'

import { useState } from 'react'
import { Grid2X2 } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function GridToggle() {
  const [visible, setVisible] = useState(true)

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      data-grid-toggle=""
      aria-pressed={visible}
      aria-label="Show layout grid"
      title={visible ? 'Hide grid lines' : 'Show grid lines'}
      onClick={() => setVisible((previous) => !previous)}
      className="text-muted-foreground aria-pressed:text-foreground size-8 min-[360px]:size-11"
    >
      <Grid2X2 aria-hidden="true" />
    </Button>
  )
}
