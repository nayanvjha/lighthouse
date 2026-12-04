import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/content/site'
import { Capabilities, RecognitionRows } from '@/components/Sections'

export const metadata: Metadata = pageMeta({
  title: 'About',
  description: 'Nayan Kumar on building products end to end: engineering, security, AI and taking responsibility for what ships.',
  path: '/about',
  type: 'website',
})

export default function About() {
  return (
    <>
      <header className="container page-head grid" style={{ rowGap: 'var(--space-7)', alignItems: 'end' }}>
        <div className="col-main">
          <h1 className="t-hero">I like owning the whole problem.</h1>
        </div>
        <figure className="about-portrait col-side">
          <div className="portrait">
            <Image src={site.portrait} alt="Nayan Kumar" width={853} height={1280} sizes="(max-width: 960px) 40vw, 22vw" priority />
          </div>
        </figure>
      </header>

      <section className="section">
        <div className="container grid">
          <h2 className="label col-label">
            In my own words
          </h2>
          <div className="prose col-body">
            <p className="lede">
              I work across the full journey from an idea to a product in production: what to build, how it should be
              built, and what happens after people start using it.
            </p>
            <p>
              Today that means two companies. At Tatva Environment I co-founded the company and lead technology and
              product for an AI-first platform that makes building and furnishing a home in India more transparent.
              At Rapidry I lead technology for an on-demand laundry service that went live in Gurgaon in June 2026.
            </p>
            <p>
              Before that I worked with KPMG, EY and Bosch on digital transformation, governance technology and EV
              infrastructure research. Those taught me how large systems actually move, and how much of engineering is
              asking better questions before writing code.
            </p>
            <p>
              My foundation is security. I study computer science with a cybersecurity specialisation at the National
              Forensic Sciences University, and I build with the assumption that someone will try to break what I ship.
            </p>
            <p>
              I am a student, and I would rather say that plainly than dress it up. What I can show is that I have
              taken products from a blank page to real customers and real payments, and stayed responsible for them
              once they were live.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid">
          <h2 className="label col-label">
            How I work
          </h2>
          <div className="col-body-wide">
            <ul className="rows rows--plain">
              <li>
                <strong className="t-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}>Model the messy cases first.</strong>
                <span className="muted">Real life is where orders get stuck and payments half complete. Those paths get built and tested, not left as a TODO.</span>
              </li>
              <li>
                <strong className="t-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}>Tell people the truth on screen.</strong>
                <span className="muted">Show the real state of an order or a check, and label what is a guess, a concept or a screening rather than a promise.</span>
              </li>
              <li>
                <strong className="t-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}>Permissions and data are the product.</strong>
                <span className="muted">The screen is usually the easy part. Who can do what, and keeping data consistent everywhere, is the hard part.</span>
              </li>
              <li>
                <strong className="t-3" style={{ fontFamily: 'var(--font-display)', fontWeight: 400 }}>Ship, then make it last.</strong>
                <span className="muted">Launch on time, then spend the next version on reliability and on removing the manual steps you allowed yourself.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid record">
          <div className="record__col--wide">
            <h2 className="label" style={{ marginBottom: 'var(--space-3)' }}>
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
            <p className="small muted" style={{ marginTop: 'var(--space-5)' }}>
              The full timeline is on the <Link className="link" href="/experience">experience page</Link>.
            </p>
          </div>
          <div className="record__col--side">
            <h2 className="label" style={{ marginBottom: 'var(--space-3)' }}>
              Recognition
            </h2>
            <RecognitionRows />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <h2 className="t-1">What I work in</h2>
          </div>
          <Capabilities />
        </div>
      </section>
    </>
  )
}
