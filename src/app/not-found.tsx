import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found wrap">
      <span className="section-index">404 / PAGE NOT FOUND</span>
      <h1>This page has moved.</h1>
      <p>The portfolio is now a single page.</p>
      <Link href="/" className="button button-primary">
        See selected work
      </Link>
    </main>
  )
}
