import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { notes, recognition, site } from '@/content/site'

export const metadata: Metadata = pageMeta({
  title: 'Writing',
  description: 'Notes from building Tatva Environment and Rapidry, and published research by Nayan Kumar.',
  path: '/writing',
  type: 'website',
})

export default function Writing() {
  const paper = recognition.find((r) => r.title === 'Paper accepted')
  return (
    <>
      <header className="container page-head">
        <h1 className="t-1">Writing</h1>
        <p className="lede measure">
          Written while building, about what a demo never shows.
        </p>
      </header>

      <section className="container" aria-labelledby="notes-title" style={{ paddingBottom: 'var(--space-9)' }}>
        <h2 id="notes-title" className="t-2" style={{ marginBottom: 'var(--space-6)' }}>
          Notes from building
        </h2>
        <ol className="index">
          {notes.map((n) => (
            <li key={n.title}>
              <div className="index__row index__row--static">
                <span className="index__no num">{n.when}</span>
                <h3>{n.title}</h3>
                <p className="index__desc">{n.summary}</p>
                <span className="index__year">{n.where}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="small muted" style={{ marginTop: 'var(--space-5)' }}>
          The full posts live on LinkedIn.{' '}
          <a className="link" href={site.links.linkedinActivity} target="_blank" rel="noopener">
            All posts on LinkedIn
          </a>
        </p>
      </section>

      {paper ? (
        <section className="section" aria-labelledby="paper-title">
          <div className="container grid">
            <h2 id="paper-title" className="label col-label">
              Research
            </h2>
            <div className="prose col-body">
              <p className="t-3" style={{ fontFamily: 'var(--font-display)' }}>
                Telecom-Enabled Frauds in the AI Era: Modus Operandi, Techno-Legal Frameworks, and Active Defense
              </p>
              <p className="muted">Accepted at the NFSU National Conference, {paper.year}.</p>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
