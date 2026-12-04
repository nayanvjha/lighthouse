import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { site } from '@/content/site'

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  description: 'Get in touch with Nayan Kumar by email or LinkedIn.',
  path: '/contact',
  type: 'website',
})

export default function Contact() {
  return (
    <header className="container page-head" style={{ paddingBottom: 'var(--space-9)' }}>
      <h1 className="t-hero">Say hello.</h1>
      <div className="grid" style={{ marginTop: 'var(--space-7)', rowGap: 'var(--space-6)' }}>
        <div className="prose col-main">
          <p className="lede">
            Email is the fastest way to reach me.
          </p>
          <p className="muted">Based in {site.location}.</p>
        </div>
        <dl className="facts col-main">
          <div>
            <dt>Email</dt>
            <dd>
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a className="link" href={site.links.linkedin} target="_blank" rel="noopener">
                nayan-kumar-731132296
              </a>
            </dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a className="link" href={site.links.github} target="_blank" rel="noopener">
                nayanvjha
              </a>
            </dd>
          </div>
          <div>
            <dt>Resume</dt>
            <dd>
              <a className="link" href={site.resume} target="_blank" rel="noopener">
                Download the PDF
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </header>
  )
}
