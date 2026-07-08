import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Terminal as TerminalIcon, Trophy, Flag } from 'lucide-react'
import { ctf } from '../../content/ctf'
import { SectionHeader } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

interface RenderedLine {
  cmd: string
  out: string
  typed: string
  done: boolean
}

function Terminal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -20% 0px' })
  const reduced = usePrefersReducedMotion()
  const [lines, setLines] = useState<RenderedLine[]>([])

  useEffect(() => {
    if (!inView) return

    if (reduced) {
      setLines(ctf.boot.map((b) => ({ cmd: b.cmd, out: b.out, typed: b.cmd, done: true })))
      return
    }

    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const run = async () => {
      for (let i = 0; i < ctf.boot.length; i++) {
        if (cancelled) return
        const { cmd, out } = ctf.boot[i]
        setLines((prev) => [...prev, { cmd, out, typed: '', done: false }])
        for (let c = 0; c <= cmd.length; c++) {
          if (cancelled) return
          await new Promise<void>((res) => {
            const t = setTimeout(res, 26)
            timers.push(t)
          })
          setLines((prev) => {
            const next = [...prev]
            next[i] = { ...next[i], typed: cmd.slice(0, c) }
            return next
          })
        }
        await new Promise<void>((res) => {
          const t = setTimeout(res, 160)
          timers.push(t)
        })
        setLines((prev) => {
          const next = [...prev]
          next[i] = { ...next[i], done: true }
          return next
        })
        await new Promise<void>((res) => {
          const t = setTimeout(res, 260)
          timers.push(t)
        })
      }
    }
    run()
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [inView, reduced])

  return (
    <div
      ref={ref}
      className="relative min-w-0 overflow-hidden rounded-2xl border bg-[color:var(--color-void)] font-mono shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* scanline sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.05]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div className="flex items-center gap-2 border-b px-4 py-2.5" style={{ borderColor: 'var(--border)' }}>
        <TerminalIcon size={13} style={{ color: 'var(--accent-2)' }} />
        <span className="text-[11px] text-[color:var(--fg-dim)]">nayan@nfsu · recon</span>
      </div>
      <div className="min-h-[340px] space-y-2 p-5 text-[13px] leading-relaxed">
        {lines.map((l, i) => (
          <div key={i}>
            <div className="flex gap-2">
              <span style={{ color: 'var(--accent-2)' }}>❯</span>
              <span className="text-[color:var(--fg)]">
                {l.typed}
                {!l.done && <span className="caret" />}
              </span>
            </div>
            {l.done && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pl-4 text-[color:var(--fg-muted)]"
              >
                {l.out}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Ctf() {
  return (
    <section id="ctf" className="section-shell relative scroll-mt-24 overflow-hidden py-28 md:py-36">
      <div
        className="aurora"
        style={{ width: '40vw', height: '40vw', bottom: '0%', right: '-8%', background: 'var(--glow-2)' }}
      />
      <SectionHeader
        index="04"
        eyebrow="Capture the flag"
        title={['Security is where', 'I started.']}
        description="Reigning national CTF champion. I break systems to understand how to build ones that hold."
        className="mb-14"
      />

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <Terminal />

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-3">
            {ctf.rankings.map((r, i) => (
              <Reveal
                key={r.event}
                delay={i * 0.06}
                className="flex items-center gap-4 rounded-xl border p-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <Trophy size={18} style={{ color: 'var(--accent)' }} className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-[color:var(--fg)]">{r.event}</div>
                  <div className="text-xs text-[color:var(--fg-dim)]">{r.detail}</div>
                </div>
                <span className="font-display text-lg text-[color:var(--fg)]">{r.placement}</span>
              </Reveal>
            ))}
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 eyebrow">
              <Flag size={12} /> categories
            </div>
            <div className="flex flex-wrap gap-2">
              {ctf.categories.map((c) => (
                <span
                  key={c.name}
                  data-cursor="hover"
                  title={c.focus}
                  className="group relative rounded-lg border px-3 py-2 font-mono text-xs text-[color:var(--fg-muted)] transition-colors hover:text-[color:var(--fg)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <span style={{ color: 'var(--accent-2)' }}>#</span>
                  {c.name}
                  <span className="ml-2 hidden text-[color:var(--fg-dim)] group-hover:inline">
                    {c.focus}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 eyebrow">arsenal</div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-[color:var(--fg-dim)]">
              {ctf.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
