import Image from 'next/image'
import type { Shot } from '@/content/work'

export interface CsSection {
  id: string
  title: string
  body: React.ReactNode
}

export function CaseStudy({ sections }: { sections: CsSection[] }) {
  return (
    <div className="container grid cs" style={{ paddingBottom: 'var(--section-gap)' }}>
      <aside className="cs__aside">
        <nav aria-label="On this page">
          <p className="label" style={{ marginBottom: 'var(--space-3)' }}>
            On this page
          </p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
      <div className="cs__body">
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} data-reveal>
            <h2 id={`${s.id}-h`}>
              <span className="cs__no num">{String(i + 1).padStart(2, '0')}</span>
              {s.title}
            </h2>
            <div className="prose">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  )
}

export function Gallery({ shots, sizes = '(max-width: 960px) 45vw, 15vw', variant }: { shots: Shot[]; sizes?: string; variant?: 'pair' | 'wide' }) {
  return (
    <div className={variant ? `gallery gallery--${variant}` : 'gallery'}>
      {shots.map((s) => (
        <figure key={s.src}>
          <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes={sizes} />
          <figcaption>{s.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Diagram({ tiers, note, label }: { tiers: { cols: number; nodes: { title: string; text: string; core?: boolean }[] }[]; note: string; label: string }) {
  return (
    <figure className="diagram" aria-label={label} style={{ margin: 'var(--space-7) 0 0' }}>
      {tiers.map((t, i) => (
        <div key={i} className="diagram__tier" style={{ ['--cols' as string]: t.cols }}>
          {t.nodes.map((n) => (
            <div key={n.title} className={`node${n.core ? ' node--core' : ''}`}>
              <strong>{n.title}</strong>
              <span>{n.text}</span>
            </div>
          ))}
        </div>
      ))}
      <figcaption className="diagram__note">{note}</figcaption>
    </figure>
  )
}

export function CsHeader({ title, lede, facts }: { title: string; lede: string; facts: { k: string; v: React.ReactNode }[] }) {
  return (
    <header className="container page-head grid" style={{ rowGap: 'var(--space-7)' }}>
      <div className="col-main">
        <h1 className="t-hero">{title}</h1>
        <p className="lede measure" style={{ marginTop: 'var(--space-6)' }}>
          {lede}
        </p>
      </div>
      <dl className="facts col-main">
        {facts.map((f) => (
          <div key={f.k}>
            <dt>{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
    </header>
  )
}
