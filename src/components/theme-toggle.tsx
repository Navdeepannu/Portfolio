'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  function toggleTheme() {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-11"
      onClick={toggleTheme}
      aria-label="Toggle light and dark mode"
      title="Toggle theme"
    >
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />

      <Moon aria-hidden="true" className="size-4 dark:hidden" />
    </Button>
  )
}
