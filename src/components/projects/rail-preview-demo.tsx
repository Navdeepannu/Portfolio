'use client'

import { useState } from 'react'
import { RailNav } from '@/components/rail-nav'

const items = [
  { label: 'Work', href: '#preview-work' },
  { label: 'Experiments', href: '#preview-experiments' },
  { label: 'About', href: '#preview-about' },
]

export function RailPreviewDemo() {
  const [value, setValue] = useState(items[0].href)
  return (
    <div className="flex w-full max-w-60 items-center justify-between gap-4">
      <output aria-live="polite" className="text-muted-foreground text-sm">
        {items.find((item) => item.href === value)?.label}
      </output>
      <RailNav
        items={items}
        value={value}
        onValueChange={setValue}
        trackActive={false}
        preventNavigation
        touchToggle
        defaultExpanded
        label="Preview navigation"
      />
    </div>
  )
}
