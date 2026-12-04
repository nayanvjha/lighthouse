import Image from 'next/image'
import Link from 'next/link'
import type { Venture, Project } from '@/content/work'
import { capabilities, recognition, roles } from '@/content/site'

export function VentureChapter({ v, index, flip, headingLevel = 3 }: { v: Venture; index: string; flip?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  const shots = v.shots.slice(0, 3)
  return (
    <article className={`grid chapter${flip ? ' chapter--flip' : ''}`} aria-labelledby={`v-${v.slug}`}>
      <div className="chapter__text" data-reveal>
        <span className="chapter__index num">{index}</span>
        <H id={`v-${v.slug}`} className="t-2">
          {v.name}
        </H>
        <p className="ledger__meta">
          <span className="now">{v.role}</span>
          <span>Since {v.since}</span>
        </p>
        <p className="lede">{v.oneLine}</p>
        <p className="muted">{v.problem}</p>
        <ul className="chapter__list" aria-label="What I own">
          {v.contribution.slice(0, 6).map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <p className="small muted">{v.status}</p>
        <div className="actions">
          <Link className="btn" href={`/ventures/${v.slug}`}>
            Read the {v.name.split(' ')[0]} case study
          </Link>
          <a className="link" href={v.url} target="_blank" rel="noopener">
            Visit {v.urlLabel}
          </a>
        </div>
      </div>
      <div className="chapter__media" data-reveal>
        <div className="screens">
          {shots.map((s) => (
            <figure key={s.src}>
              <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 960px) 30vw, 15vw" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </article>
  )
}

export function ProjectIndex({ items, headingLevel = 3 }: { items: Project[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <ol className="index">
      {items.map((p) => (
        <li key={p.slug}>
          <Link className="index__row" href={`/work/${p.slug}`}>
            <span className="index__no num">{p.index}</span>
            <H>{p.name}</H>
            <p className="index__desc">
              <strong>{p.field}</strong>
              {p.oneLine}
            </p>
            <span className="index__year num">{p.year}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}

export function RoleRows({ limit }: { limit?: number }) {
  const list = limit ? roles.slice(0, limit) : roles
  return (
    <ul className="rows">
      {list.map((r) => (
        <li key={r.org}>
          <span className="when num">
            {r.start} to {r.end}
          </span>
          <span>
            <strong>{r.org}</strong>
            <br />
            <span className="muted">{r.role}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

export function RecognitionRows() {
  return (
    <ul className="rows rows--plain">
      {recognition.map((r) => (
        <li key={r.title}>
          <strong>
            {r.title}
            {r.year ? <span className="muted num">, {r.year}</span> : null}
          </strong>
          <span className="small muted">{r.detail}</span>
        </li>
      ))}
    </ul>
  )
}

export function Capabilities() {
  return (
    <div className="caps">
      {capabilities.map((c) => (
        <section key={c.domain} aria-label={c.domain} data-reveal>
          <h3>{c.domain}</h3>
          <ul>
            {c.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
