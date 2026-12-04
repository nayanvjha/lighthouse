import Link from 'next/link'

export default function NotFound() {
  return (
    <header className="container page-head" style={{ paddingBottom: 'var(--space-10)' }}>
      <h1 className="t-hero">Not here.</h1>
      <p className="lede measure">This page does not exist, or it moved when the site was rebuilt.</p>
      <div className="actions" style={{ marginTop: 'var(--space-6)' }}>
        <Link className="btn" href="/">
          Go to the home page
        </Link>
        <Link className="link" href="/work">
          See the work
        </Link>
      </div>
    </header>
  )
}
