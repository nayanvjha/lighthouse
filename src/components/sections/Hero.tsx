import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { personal } from '../../content/personal'
import { HeroBackground } from '../three/HeroBackground'
import { MagneticButton } from '../ui/MagneticButton'
import { maskChild } from '../../lib/motion'

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % personal.roles.length), 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="relative inline-flex h-[1.2em] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-110%' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {personal.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const headlineWords = personal.headline.map((line, li) => ({ line, li }))

export function Hero() {
  let wi = 0
  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden pt-28">
      <div className="absolute inset-0 -z-0">
        <HeroBackground />
      </div>

      <div className="section-shell relative z-10 grid w-full gap-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-3 eyebrow"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--accent-2)', boxShadow: '0 0 10px var(--accent-2)' }}
          />
          {personal.name} · {personal.location}
        </motion.div>

        <h1 className="font-display text-[clamp(2.9rem,10vw,8.2rem)] leading-[0.94] tracking-[-0.04em]">
          {headlineWords.map(({ line, li }) => {
            const isLast = li === headlineWords.length - 1
            return (
              <span key={li} className="block">
                {line.split(' ').map((word, k) => {
                  const idx = wi++
                  return (
                    <span key={k} className="reveal-mask mr-[0.22em]">
                      <motion.span
                        custom={idx}
                        variants={maskChild}
                        initial="hidden"
                        animate="show"
                        className={isLast ? 'text-gradient' : 'text-[color:var(--fg)]'}
                      >
                        {word}
                      </motion.span>
                    </span>
                  )
                })}
              </span>
            )
          })}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="max-w-xl text-lg leading-relaxed text-[color:var(--fg-muted)]"
        >
          {personal.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <div className="font-display text-lg text-[color:var(--fg)]">
            <span className="text-[color:var(--fg-dim)]">I’m a </span>
            <RotatingRole />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#work">View selected work</MagneticButton>
            <MagneticButton href="#contact" variant="ghost" arrow={false}>
              Get in touch
            </MagneticButton>
          </div>
        </motion.div>

        {/* Floating stat chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.9 }}
          className="mt-2 flex flex-wrap gap-3"
        >
          {personal.heroStats.map((s) => (
            <div
              key={s.label}
              className="glass flex items-center gap-3 rounded-2xl px-4 py-2.5"
              data-cursor="hover"
            >
              <span className="font-display text-xl text-[color:var(--fg)]">{s.value}</span>
              <span className="max-w-[8rem] text-xs leading-tight text-[color:var(--fg-muted)]">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[color:var(--fg-dim)]"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  )
}
