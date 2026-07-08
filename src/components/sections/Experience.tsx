import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experience } from '../../content/experience'
import { SectionHeader } from '../ui/SectionHeader'
import { cn } from '../../lib/cn'

export function Experience() {
  const [open, setOpen] = useState(experience.find((e) => e.current)?.id ?? experience[0].id)

  return (
    <section id="experience" className="section-shell relative scroll-mt-24 py-28 md:py-36">
      <SectionHeader
        index="05"
        eyebrow="Experience"
        title={['From government', 'to the grid.']}
        description="Enterprise consulting, deep tech research and a founding CTO seat. The throughline is shipping systems that matter."
        className="mb-16"
      />

      <div className="relative pl-8 md:pl-10">
        {/* timeline rail */}
        <div
          className="absolute left-[7px] top-2 bottom-2 w-px md:left-[11px]"
          style={{ background: 'linear-gradient(var(--accent), var(--color-violet), transparent)' }}
        />

        <div className="flex flex-col">
          {experience.map((e) => {
            const isOpen = open === e.id
            return (
              <div key={e.id} className="relative py-5">
                {/* node */}
                <span
                  className="absolute -left-8 top-7 grid h-4 w-4 place-items-center rounded-full md:-left-10"
                  style={{ background: 'var(--bg)' }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      background: e.current ? 'var(--accent-2)' : 'var(--fg-dim)',
                      boxShadow: e.current ? '0 0 12px var(--accent-2)' : 'none',
                    }}
                  />
                </span>

                <button
                  onClick={() => setOpen(isOpen ? '' : e.id)}
                  className="group flex w-full flex-col gap-1 text-left md:flex-row md:items-baseline md:justify-between"
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span
                      className={cn(
                        'font-display text-[clamp(1.3rem,3vw,2rem)] transition-colors',
                        isOpen ? 'text-[color:var(--fg)]' : 'text-[color:var(--fg-muted)] group-hover:text-[color:var(--fg)]',
                      )}
                    >
                      {e.company}
                    </span>
                    {e.current && (
                      <span
                        className="rounded-full px-2 py-0.5 font-mono text-[10px]"
                        style={{
                          background: 'color-mix(in oklab, var(--accent-2) 18%, transparent)',
                          color: 'var(--accent-2)',
                        }}
                      >
                        CURRENT
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-[color:var(--fg-dim)]">{e.period}</span>
                </button>

                <p className="mt-1 text-sm text-[color:var(--fg-muted)]">
                  {e.role} · {e.location}
                </p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4">
                        <ul className="flex flex-col gap-2.5">
                          {e.highlights.map((h, i) => (
                            <li key={i} className="flex gap-3 text-sm leading-relaxed text-[color:var(--fg-muted)]">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                style={{ background: 'var(--accent)' }}
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {e.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border px-2.5 py-1 font-mono text-[11px] text-[color:var(--fg-dim)]"
                              style={{ borderColor: 'var(--border)' }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
