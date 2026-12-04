import Image from 'next/image'
import Link from 'next/link'
import { credits, site } from '@/content/site'
import { projects, ventures } from '@/content/work'
import { FlowMedia } from '@/components/FlowMedia'
import { flow } from '@/content/flow'
import { Capabilities, JsonLd, ProjectIndex, RecognitionRows, RoleRows, VentureChapter } from '@/components/Sections'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  image: `${site.url}${site.portrait}`,
  jobTitle: 'Co-founder and CTO',
  worksFor: [
    { '@type': 'Organization', name: 'Tatva Environment', url: 'https://tatvaenvironment.com/' },
    { '@type': 'Organization', name: 'Rapidry', url: 'https://rapidry.in/' },
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.school },
  sameAs: [site.links.linkedin, site.links.github, site.links.x],
  address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressCountry: 'IN' },
}

export default function Home() {
  return (
    <>
      <JsonLd data={person} />

      <section className="hero" aria-labelledby="hero-name">
        <div className="container grid hero__grid">
          <div className="hero__text">
            <h1 id="hero-name" className="t-hero hero__name">
              Nayan Kumar
            </h1>
            <p className="lede">
              I build technology, engineer products <span className="soft">and turn complex ideas into working systems.</span>
            </p>
            <p className="hero__sentence">
              Co-founder and CTO at Tatva Environment, CTO at Rapidry, and a computer science and cybersecurity
              student at NFSU.
            </p>
            <div className="actions">
              <Link className="btn" href="#ventures">
                View selected work
              </Link>
              <Link className="link" href="/contact">
                Get in touch
              </Link>
              <a className="link" href={site.resume} target="_blank" rel="noopener">
                Resume (PDF)
              </a>
            </div>
          </div>
          <figure className="hero__portrait">
            <div className="portrait">
              <Image src={site.portrait} alt="Nayan Kumar" width={853} height={1280} priority sizes="(max-width: 640px) 168px, 25vw" />
            </div>
          </figure>

          <div className="hero__ledger ledger" aria-labelledby="now-title">
            <div className="ledger__head">
              <h2 id="now-title" className="label">
                Now building
              </h2>
              <span className="label">Gurugram</span>
            </div>
            <div className="ledger__rows">
              {ventures.map((v) => (
                <Link key={v.slug} className="ledger__row" href={`/ventures/${v.slug}`}>
                  <h3>{v.name}</h3>
                  <p className="ledger__meta">
                    <span className="now">{v.role}</span>
                    <span>Since {v.since}</span>
                  </p>
                  <p className="small muted">{v.oneLine}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="credits" aria-label="Organisations">
          <div className="credits__row">
            <span className="label">Worked with</span>
            <p className="credits__names">
              {credits.worked.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
          </div>
          <div className="credits__row">
            <span className="label">Won, ranked or shortlisted at</span>
            <p className="credits__names">
              {credits.recognised.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
          </div>
        </div>
        <FlowMedia asset={flow.hero!} className="flow--band" />
      </div>

      <section className="section" id="ventures" aria-labelledby="ventures-title">
        <div className="container">
          <div className="head" data-reveal>
            <h2 id="ventures-title" className="t-1">
              Two companies, built from the first line of code.
            </h2>
            <p>I lead technology at both. The product decisions, the architecture and the production systems are mine to own.</p>
          </div>
          {ventures.map((v, i) => (
            <VentureChapter key={v.slug} v={v} index={`0${i + 1}`} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <div className="container">
        <FlowMedia asset={flow.transition!} />
      </div>

      <section className="section" id="work" aria-labelledby="work-title">
        <div className="container">
          <div className="head" data-reveal>
            <h2 id="work-title" className="t-1">
              Selected engineering work
            </h2>
            <p>Security, applied AI and distributed systems. Each one has its own write-up.</p>
          </div>
          <ProjectIndex items={projects} />
        </div>
      </section>

      <section className="section" aria-labelledby="record-title">
        <div className="container">
          <div className="head" data-reveal>
            <h2 id="record-title" className="t-1">
              The record
            </h2>
            <p>
              Startups, consulting and research, in order. <Link className="link" href="/experience">Full experience</Link>
            </p>
          </div>
          <div className="grid record">
            <div className="record__col--wide" data-reveal>
              <h3 className="label" style={{ marginBottom: 'var(--space-3)' }}>
                Experience
              </h3>
              <RoleRows />
            </div>
            <div className="record__col--side" data-reveal>
              <h3 className="label" style={{ marginBottom: 'var(--space-3)' }}>
                Recognition
              </h3>
              <RecognitionRows />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="caps-title">
        <div className="container">
          <div className="head" data-reveal>
            <h2 id="caps-title" className="t-1">
              What I work in
            </h2>
            <p>Four areas, each used in shipped work above. No logo wall.</p>
          </div>
          <Capabilities />
        </div>
      </section>

      <section className="section" aria-labelledby="note-title">
        <div className="container grid">
          <h2 id="note-title" className="label col-label">
            A note
          </h2>
          <div className="prose col-body" data-reveal>
            <p className="t-3" style={{ fontFamily: 'var(--font-display)' }}>
              I care less about how a product looks in a demo and more about what happens on the day it meets real
              people, real money and real failure. That is where software stops being a demo.
            </p>
            <p className="muted">
              I am still a student, and I say so plainly. I am also the one responsible when a live order gets
              stuck. <Link className="link" href="/about">More about me</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
