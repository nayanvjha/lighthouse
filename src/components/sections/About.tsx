import { motion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { personal } from '../../content/personal'
import { SectionHeader } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'
import { Counter } from '../ui/Counter'
import { Chip } from '../ui/Chip'
import { viewportOnce } from '../../lib/motion'

export function About() {
  return (
    <section id="about" className="section-shell relative scroll-mt-24 overflow-hidden py-28 md:py-36">
      <div
        className="aurora"
        style={{ width: '38vw', height: '38vw', top: '10%', left: '-10%', background: 'var(--glow-1)' }}
      />
      <SectionHeader
        index="01"
        eyebrow="About"
        title={['The builder', 'behind the work.']}
        className="mb-16"
      />

      <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-6">
          {personal.about.map((para, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-[color:var(--fg-muted)] first:text-[color:var(--fg)]">
                {para}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.1}>
            <div className="glass mt-4 rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-[color:var(--fg)]">
                <GraduationCap size={18} style={{ color: 'var(--accent)' }} />
                <span className="font-display text-base">{personal.education.school}</span>
              </div>
              <p className="text-sm text-[color:var(--fg-muted)]">{personal.education.degree}</p>
              <p className="mt-1 text-xs text-[color:var(--fg-dim)]">{personal.education.note}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[color:var(--fg-muted)]">
                <span>{personal.education.years}</span>
                <span>
                  CGPA <span className="text-[color:var(--fg)]">{personal.education.cgpa}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} /> {personal.location}
                </span>
              </div>
              <p className="mt-3 text-xs text-[color:var(--fg-dim)]">{personal.education.mentor}</p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-2">
              {personal.certifications.map((c) => (
                <Chip key={c} accent="var(--accent-2)">
                  {c}
                </Chip>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.1 }}
            whileInView={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border"
            style={{ borderColor: 'var(--border)' }}
          >
            <img
              src={personal.portrait}
              alt="Nayan Kumar"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--bg)] via-transparent to-transparent" />
            <div className="glass absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                  style={{ background: 'var(--accent-2)' }}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: 'var(--accent-2)' }} />
              </span>
              <span className="text-xs text-[color:var(--fg-muted)]">{personal.status.label}</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {personal.counters.map((c, i) => (
              <Reveal
                key={c.label}
                delay={i * 0.06}
                className="rounded-2xl border p-5"
                style={{ borderColor: 'var(--border)' }}
              >
                <Counter
                  value={c.value}
                  suffix={c.suffix}
                  className="font-display text-4xl text-[color:var(--fg)]"
                />
                <p className="mt-2 text-xs leading-tight text-[color:var(--fg-muted)]">{c.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
