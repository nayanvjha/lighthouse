import { FileText, Microscope, Lightbulb } from 'lucide-react'
import { research } from '../../content/research'
import { SectionHeader } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'

const kindIcon = {
  Paper: FileText,
  Focus: Microscope,
  Idea: Lightbulb,
}

export function Research() {
  const paper = research.find((r) => r.kind === 'Paper')
  const rest = research.filter((r) => r.kind !== 'Paper')

  return (
    <section id="research" className="section-shell relative scroll-mt-24 py-28 md:py-36">
      <SectionHeader
        index="08"
        eyebrow="Research"
        title={['Ideas worth', 'publishing.']}
        description="Where I go deep: post quantum risk, behavioral AI security and knowledge graph reasoning."
        className="mb-14"
      />

      <div className="flex flex-col gap-5">
        {paper && (
          <Reveal
            className="relative overflow-hidden rounded-3xl border p-7 md:p-9"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="aurora"
              style={{ width: '24vw', height: '24vw', top: '-30%', right: '0%', background: 'var(--glow-3)' }}
            />
            <div className="relative flex items-center gap-2 eyebrow" style={{ color: 'var(--accent)' }}>
              <FileText size={13} /> Published paper
            </div>
            <h3 className="relative mt-4 max-w-3xl font-display text-[clamp(1.4rem,3.2vw,2.1rem)] leading-tight text-[color:var(--fg)]">
              {paper.title}
            </h3>
            <p className="relative mt-3 font-mono text-xs text-[color:var(--fg-dim)]">{paper.meta}</p>
            <p className="relative mt-4 max-w-2xl text-sm leading-relaxed text-[color:var(--fg-muted)]">
              {paper.detail}
            </p>
          </Reveal>
        )}

        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((r, i) => {
            const Icon = kindIcon[r.kind]
            return (
              <Reveal
                key={r.title}
                delay={i * 0.06}
                className="flex flex-col gap-3 rounded-2xl border p-6"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} style={{ color: r.kind === 'Idea' ? 'var(--color-ember)' : 'var(--accent-2)' }} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--fg-dim)]">
                    {r.kind}
                  </span>
                </div>
                <h4 className="font-display text-lg leading-snug text-[color:var(--fg)]">{r.title}</h4>
                <p className="font-mono text-[11px] text-[color:var(--fg-dim)]">{r.meta}</p>
                <p className="text-sm leading-relaxed text-[color:var(--fg-muted)]">{r.detail}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
