import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { personal } from '../../content/personal'
import { socials } from '../../content/socials'

function useLocalClock(timeZone: string) {
  const [time, setTime] = useState('')
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}

export function Footer() {
  const time = useLocalClock(personal.timezone)
  const year = new Date().getFullYear()

  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="section-shell py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
              <span className="font-display text-lg">Nayan Kumar</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--fg-muted)]">
              Engineer, founder and security researcher building the next generation of software.
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[color:var(--fg-dim)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent-2)' }} />
              {personal.location} · {time} IST
            </div>
          </div>

          <div className="flex gap-14">
            <nav className="flex flex-col gap-2">
              <span className="mb-1 eyebrow">Elsewhere</span>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-[color:var(--fg-muted)] transition-colors hover:text-[color:var(--fg)]"
                >
                  {s.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-2">
              <span className="mb-1 eyebrow">Say hello</span>
              <a
                href={`mailto:${personal.email}`}
                className="text-sm text-[color:var(--fg-muted)] transition-colors hover:text-[color:var(--fg)]"
              >
                {personal.email}
              </a>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[color:var(--fg-muted)] transition-colors hover:text-[color:var(--fg)]"
              >
                Résumé
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row" style={{ borderColor: 'var(--border)' }}>
          <p className="font-mono text-xs text-[color:var(--fg-dim)]">
            © {year} Nayan Kumar · Built with React, Three.js & GSAP
          </p>
          <a
            href="#top"
            className="group flex items-center gap-2 font-mono text-xs text-[color:var(--fg-muted)] hover:text-[color:var(--fg)]"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border transition-transform group-hover:-translate-y-0.5" style={{ borderColor: 'var(--border)' }}>
              <ArrowUp size={13} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
