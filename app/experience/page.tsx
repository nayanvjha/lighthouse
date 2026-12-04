import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import Link from 'next/link'
import { roles, site } from '@/content/site'
import { RecognitionRows } from '@/components/Sections'

export const metadata: Metadata = pageMeta({
  title: 'Experience',
  description: 'Co-founder and CTO at Tatva Environment, CTO at Rapidry, and internships at KPMG India, Bosch, EY and C-DAC.',
  path: '/experience',
  type: 'website',
})

export default function Experience() {
  return (
    <>
      <header className="container page-head">
        <h1 className="t-1">Experience</h1>
        <p className="lede measure">
          Two startups I lead technology for, and the consulting and research work before them.
        </p>
      </header>

      <section className="container" aria-label="Roles">
        <ol className="index">
          {roles.map((r) => (
            <li key={r.org} className="grid" style={{ paddingBlock: 'var(--space-7)', borderBottom: '1px solid var(--color-rule)', rowGap: 'var(--space-4)' }} data-reveal>
              <div className="exp-when col-label">
                <p className="small muted num">
                  {r.start} to {r.end}
                </p>
                <p className="small muted">{r.place}</p>
              </div>
              <div className="stack exp-body col-body-wide">
                <div>
                  <h2 className="t-2">{r.org}</h2>
                  <p className="ledger__meta" style={{ marginTop: 'var(--space-2)' }}>
                    <span className={r.current ? 'now' : undefined}>{r.role}</span>
                  </p>
                </div>
                <p className="lede measure">{r.summary}</p>
                <ul className="prose" style={{ display: 'grid', gap: 'var(--space-2)' }}>
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="small muted">Skills: {r.skills.join(', ')}</p>
                {r.href ? (
                  <Link className="link" href={r.href}>
                    Read the {r.org} case study
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="container grid record">
          <div className="record__col--wide">
            <h2 className="t-2" style={{ marginBottom: 'var(--space-5)' }}>
              Education
            </h2>
            <dl className="facts">
              <div>
                <dt>University</dt>
                <dd>{site.education.school}</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>{site.education.degree}</dd>
              </div>
              <div>
                <dt>Years</dt>
                <dd className="num">{site.education.years}</dd>
              </div>
            </dl>
          </div>
          <div className="record__col--side">
            <h2 className="t-2" style={{ marginBottom: 'var(--space-5)' }}>
              Recognition
            </h2>
            <RecognitionRows />
          </div>
        </div>
      </section>
    </>
  )
}
