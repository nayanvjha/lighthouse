import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../content/projects'
import { SectionHeader } from '../ui/SectionHeader'
import { ProjectVisual } from '../ui/ProjectVisual'
import { cn } from '../../lib/cn'

function ProjectAct({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const visualY = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const flipped = index % 2 === 1

  return (
    <article ref={ref} className="relative min-h-[120vh]">
      <div className="sticky top-0 flex min-h-svh items-center overflow-hidden py-24">
        <motion.div
          aria-hidden
          className="aurora"
          style={{
            width: '46vw',
            height: '46vw',
            top: '18%',
            [flipped ? 'left' : 'right']: '-6%',
            background: project.glow,
            opacity: glowOpacity,
          }}
        />

        <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-2">
          {/* Info */}
          <div className={cn('flex flex-col gap-6', flipped && 'lg:order-2')}>
            <div className="flex items-center gap-3 eyebrow">
              <span style={{ color: project.accent }}>{String(index + 1).padStart(2, '0')}</span>
              <span className="h-px w-8 bg-[color:var(--border-strong)]" />
              <span>{project.category}</span>
            </div>

            <div>
              <h3 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-[color:var(--fg)]">
                {project.name}
              </h3>
              <p className="mt-2 font-mono text-xs tracking-[0.3em] text-[color:var(--fg-dim)]">
                {project.codename} · {project.role} · {project.year}
              </p>
            </div>

            <p className="max-w-xl text-lg leading-snug text-[color:var(--fg)]">{project.tagline}</p>
            <p className="max-w-xl text-sm leading-relaxed text-[color:var(--fg-muted)]">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-6 border-y py-4" style={{ borderColor: 'var(--border)' }}>
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-xl" style={{ color: project.accent }}>
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[color:var(--fg-dim)]">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border px-2.5 py-1 font-mono text-[11px] text-[color:var(--fg-muted)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="group inline-flex items-center gap-1.5 text-sm text-[color:var(--fg)] transition-colors"
                  style={{ color: 'var(--fg)' }}
                >
                  <span
                    className="border-b pb-0.5 transition-colors"
                    style={{ borderColor: project.accent }}
                  >
                    {l.label}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Visual */}
          <motion.div style={{ y: visualY }} className={cn(flipped && 'lg:order-1')}>
            <div
              className="rounded-3xl p-[1px]"
              style={{
                background: `linear-gradient(140deg, ${project.accent}33, transparent 60%)`,
              }}
            >
              <ProjectVisual kind={project.visual} accent={project.accent} />
            </div>
          </motion.div>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 pt-28 md:pt-36">
      <div className="section-shell">
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title={['Products, not', 'portfolio pieces.']}
          description="Each of these shipped to real users, research teams or enterprise stakeholders. Screenshots are representative, and real captures drop into the same frames."
          className="mb-8"
        />
      </div>
      {projects.map((p, i) => (
        <ProjectAct key={p.id} project={p} index={i} />
      ))}
    </section>
  )
}
