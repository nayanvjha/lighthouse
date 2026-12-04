import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMeta } from '@/lib/meta'
import { getProject, projects } from '@/content/work'
import { CaseStudy, CsHeader } from '@/components/CaseStudy'
import { JsonLd } from '@/components/Sections'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  return pageMeta({ title: `${p.name}, ${p.field.toLowerCase()}`, description: p.oneLine, path: `/work/${p.slug}`, type: 'article' })
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  const i = projects.findIndex((x) => x.slug === p.slug)
  const next = projects[(i + 1) % projects.length]!

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: p.name,
          description: p.oneLine,
          author: { '@type': 'Person', name: 'Nayan Kumar', url: 'https://nayanvjha.dev' },
          ...(p.repo ? { codeRepository: p.repo } : {}),
        }}
      />
      <CsHeader
        title={p.name}
        lede={p.oneLine}
        facts={[
          { k: 'Field', v: p.field },
          { k: 'Role', v: p.role },
          { k: 'Year', v: <span className="num">{p.year}</span> },
          { k: 'Stack', v: p.stack.join(', ') },
          {
            k: 'Code',
            v: p.repo ? (
              <a className="link" href={p.repo} target="_blank" rel="noopener">
                View the repository on GitHub
              </a>
            ) : (
              p.repoNote ?? 'Not public'
            ),
          },
        ]}
      />
      <CaseStudy
        sections={[
          { id: 'context', title: 'Context', body: <p>{p.context}</p> },
          {
            id: 'built',
            title: 'What I built',
            body: (
              <ul>
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ),
          },
          {
            id: 'decisions',
            title: 'Key decisions',
            body: (
              <ul>
                {p.decisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ),
          },
          {
            id: 'results',
            title: 'Results',
            body: (
              <>
                <ul>
                  {p.results.map((r) => (
                    <li key={r.text}>
                      {r.text} <span className="muted small">(source: {r.source.toLowerCase()})</span>
                    </li>
                  ))}
                </ul>
                <p className="small muted">Figures come from the project&rsquo;s own testing as recorded on Nayan&rsquo;s resume and in its repository. They are not independent audits.</p>
              </>
            ),
          },
          {
            id: 'next',
            title: 'Next project',
            body: (
              <p>
                <Link className="link t-3" style={{ fontFamily: 'var(--font-display)' }} href={`/work/${next.slug}`}>
                  {next.name}
                </Link>
                <br />
                <span className="muted">{next.oneLine}</span>
              </p>
            ),
          },
        ]}
      />
    </>
  )
}
