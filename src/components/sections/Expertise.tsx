import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { pillars } from '../../content/expertise'
import { SectionHeader } from '../ui/SectionHeader'
import { cn } from '../../lib/cn'

export function Expertise() {
  const [open, setOpen] = useState(pillars[0].id)

  return (
    <section id="expertise" className="section-shell relative scroll-mt-24 py-28 md:py-36">
      <SectionHeader
        index="02"
        eyebrow="Expertise"
        title={['Eight disciplines,', 'one builder.']}
        description="I work across the whole stack, from the model and the backend to the interface and the security around all of it. Expand any pillar."
        className="mb-16"
      />

      <div className="flex flex-col">
        {pillars.map((p) => {
          const isOpen = open === p.id
          const Icon = p.icon
          return (
            <div key={p.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={() => setOpen(isOpen ? '' : p.id)}
                className="group flex w-full items-center gap-4 py-6 text-left"
                aria-expanded={isOpen}
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors duration-300"
                  style={{
                    borderColor: isOpen ? 'transparent' : 'var(--border)',
                    background: isOpen ? 'color-mix(in oklab, var(--accent) 16%, transparent)' : 'transparent',
                    color: isOpen ? 'var(--accent)' : 'var(--fg-muted)',
                  }}
                >
                  <Icon size={20} />
                </span>
                <span
                  className={cn(
                    'flex-1 font-display text-[clamp(1.3rem,3.2vw,2.1rem)] transition-colors duration-300',
                    isOpen ? 'text-[color:var(--fg)]' : 'text-[color:var(--fg-muted)] group-hover:text-[color:var(--fg)]',
                  )}
                >
                  {p.title}
                </span>
                <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                  <Plus size={22} className="text-[color:var(--fg-dim)]" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-8 pl-[3.75rem] md:grid-cols-[1.2fr_1fr]">
                      <div>
                        <p className="max-w-lg text-base leading-relaxed text-[color:var(--fg-muted)]">
                          {p.blurb}
                        </p>
                        <p className="mt-4 flex items-center gap-2 text-sm text-[color:var(--fg)]">
                          <span className="h-1 w-1 rounded-full" style={{ background: 'var(--accent-2)' }} />
                          {p.proof}
                        </p>
                      </div>
                      <div className="flex flex-wrap content-start gap-2">
                        {p.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border px-3 py-1 font-mono text-xs text-[color:var(--fg-muted)]"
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
    </section>
  )
}
