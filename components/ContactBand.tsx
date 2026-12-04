import { site } from '@/content/site'

export function ContactBand() {
  const year = new Date().getFullYear()
  return (
    <footer className="on-ink" id="contact">
      <section className="contact" aria-labelledby="contact-title">
        <div className="container grid contact__grid">
          <h2 id="contact-title" className="t-1 contact__head" data-reveal>
            Have something ambitious in mind? Let&rsquo;s build it.
          </h2>
          <a className="contact__email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <nav aria-label="Elsewhere" className="contact__links">
            <a href={site.links.linkedin} target="_blank" rel="noopener">
              <span>LinkedIn</span>
              <span>Career and notes</span>
            </a>
            <a href={site.links.github} target="_blank" rel="noopener">
              <span>GitHub</span>
              <span>Code and projects</span>
            </a>
            <a href={site.resume} target="_blank" rel="noopener">
              <span>Resume</span>
              <span>PDF</span>
            </a>
            <a href={site.links.x} target="_blank" rel="noopener">
              <span>X</span>
              <span>@nayanvjha</span>
            </a>
          </nav>
        </div>
      </section>
      <div className="footer">
        <div className="container footer__inner">
          <span>&copy; {year} Nayan Kumar</span>
          <span>{site.location}</span>
        </div>
      </div>
    </footer>
  )
}
