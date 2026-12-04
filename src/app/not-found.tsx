import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="px-[var(--page-gutter)] pt-28 lg:pt-[var(--content-start)]"
    >
      <h1 className="text-4xl font-medium tracking-tight">Page not found</h1>

      <p className="text-muted-foreground mt-4">This page may have moved.</p>

      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
      >
        Return home
      </Link>
    </main>
  )
}
