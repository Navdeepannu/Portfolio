import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found wrap">
      <h1>Page not found</h1>
      <p>This page may have moved.</p>
      <Link href="/">Return home</Link>
    </main>
  )
}
