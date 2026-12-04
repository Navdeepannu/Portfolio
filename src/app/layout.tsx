import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { GeistSerifHeart } from 'geist/font/serif/heart'
import { GeistSerif } from 'geist/font/serif'

import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

import { profile } from '@/content/portfolio'
import { Navbar } from '@/components/navbar'
import { TransitionStyles } from '@/components/motion/transition-styles'

import './globals.css'

const title = 'Navdeep Singh • Design Engineer & Frontend Developer'

const description =
  'Toronto-based design engineer building accessible React interfaces, design systems, and thoughtful digital products.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,

  authors: [
    {
      name: profile.name,
      url: profile.url,
    },
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title,
    description,
    type: 'website',
    url: profile.url,
    siteName: profile.name,
  },

  twitter: {
    card: 'summary',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',

  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#ffffff',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#141414',
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistSerifHeart.variable} ${GeistSerif.variable}`}
    >
      <body>
        <TransitionStyles />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="bg-foreground text-background fixed top-3 left-3 z-50 -translate-y-[200%] px-4 py-3 text-sm focus:translate-y-0"
          >
            Skip to content
          </a>

          <Navbar />

          {children}
        </ThemeProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
