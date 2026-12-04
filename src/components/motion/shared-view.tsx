'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import { AnimateView } from 'motion/react-animate-view'
import { useReducedMotion } from 'motion/react'
import { spring } from 'motion'

export function SharedView({
  children,
  name,
  kind = 'media',
}: {
  children: React.ReactNode
  name: string
  kind?: 'page' | 'media' | 'text'
}) {
  const reducedMotion = useReducedMotion()
  // Next supplies the canary renderer; standalone React 19.2 SSR stays static.
  if (!React.ViewTransition) return <>{children}</>

  if (kind === 'page') {
    return (
      <React.ViewTransition
        name={name}
        share="portfolio-page"
        enter="portfolio-page"
        exit="portfolio-page"
        update="none"
        default="none"
      >
        {children}
      </React.ViewTransition>
    )
  }

  const reduced = reducedMotion !== false
  return (
    <AnimateView
      name={name}
      transition={{
        duration: reduced ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
        layout: { type: spring, bounce: 0, duration: reduced ? 0 : 0.36 },
      }}
      enter={{ opacity: [0, 1] }}
      exit={{ opacity: [1, 0], transition: { duration: reduced ? 0 : 0.16 } }}
      share={{ opacity: [0, 1], filter: reduced ? 'none' : ['blur(1.5px)', 'blur(0px)'] }}
      update={{ transition: { duration: 0 } }}
    >
      {children}
    </AnimateView>
  )
}

export function PageView({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <SharedView key={pathname} name="portfolio-page" kind="page">
      {children}
    </SharedView>
  )
}
