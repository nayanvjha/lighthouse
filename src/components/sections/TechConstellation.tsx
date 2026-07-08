import { useMemo } from 'react'
import { techGroups, techNodes, type TechGroup } from '../../content/tech'
import { SectionHeader } from '../ui/SectionHeader'
import { useIsMobile } from '../../hooks/useMediaQuery'

const W = 1000
const H = 560
const CX = W / 2
const CY = H / 2

interface Placed {
  name: string
  group: TechGroup
  color: string
  x: number
  y: number
  hx: number
  hy: number
  delay: number
}

function useLayout() {
  return useMemo(() => {
    const groupColor = new Map(techGroups.map((g) => [g.id, g.color]))
    const hubs = new Map<TechGroup, { x: number; y: number }>()
    techGroups.forEach((g, i) => {
      const a = (i / techGroups.length) * Math.PI * 2 - Math.PI / 2
      hubs.set(g.id, { x: CX + Math.cos(a) * 320, y: CY + Math.sin(a) * 190 })
    })

    const byGroup = new Map<TechGroup, number>()
    const placed: Placed[] = techNodes.map((n) => {
      const idx = byGroup.get(n.group) ?? 0
      byGroup.set(n.group, idx + 1)
      const hub = hubs.get(n.group)!
      const count = techNodes.filter((t) => t.group === n.group).length
      const a = (idx / count) * Math.PI * 2 + (n.group.length % 5)
      const r = 62 + (idx % 2) * 26
      return {
        name: n.name,
        group: n.group,
        color: groupColor.get(n.group)!,
        x: hub.x + Math.cos(a) * r,
        y: hub.y + Math.sin(a) * r * 0.8,
        hx: hub.x,
        hy: hub.y,
        delay: (idx % 6) * 0.4,
      }
    })

    return { placed, hubs }
  }, [])
}

export function TechConstellation() {
  const isMobile = useIsMobile()
  const { placed, hubs } = useLayout()

  return (
    <section id="stack" className="section-shell relative scroll-mt-24 py-28 md:py-36">
      <SectionHeader
        index="06"
        eyebrow="The stack"
        title={['A connected', 'toolkit.']}
        description="Languages, frameworks, data, cloud and security. Not a logo wall, but how the pieces actually relate."
        className="mb-12"
      />

      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {techGroups.map((g) => (
          <span key={g.id} className="flex items-center gap-2 text-xs text-[color:var(--fg-muted)]">
            <span className="h-2 w-2 rounded-full" style={{ background: g.color }} />
            {g.id}
          </span>
        ))}
      </div>

      {isMobile ? (
        <div className="flex flex-col gap-5">
          {techGroups.map((g) => (
            <div key={g.id}>
              <div className="mb-2 flex items-center gap-2 eyebrow" style={{ color: g.color }}>
                {g.id}
              </div>
              <div className="flex flex-wrap gap-2">
                {techNodes
                  .filter((n) => n.group === g.id)
                  .map((n) => (
                    <span
                      key={n.name}
                      className="rounded-full border px-3 py-1.5 font-mono text-xs text-[color:var(--fg-muted)]"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      {n.name}
                    </span>
                  ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border" style={{ borderColor: 'var(--border)' }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ minHeight: 420 }}>
            {/* hub-to-hub faint web */}
            {[...hubs.values()].map((h, i) => (
              <line
                key={`c${i}`}
                x1={CX}
                y1={CY}
                x2={h.x}
                y2={h.y}
                stroke="var(--border-strong)"
                strokeWidth={1}
              />
            ))}
            {/* node-to-hub links */}
            {placed.map((p, i) => (
              <line
                key={`l${i}`}
                x1={p.x}
                y1={p.y}
                x2={p.hx}
                y2={p.hy}
                stroke={p.color}
                strokeOpacity={0.18}
                strokeWidth={1}
              />
            ))}
            {/* center */}
            <circle cx={CX} cy={CY} r={5} fill="var(--fg)" />
            <text
              x={CX}
              y={CY + 22}
              textAnchor="middle"
              className="font-mono"
              fontSize={11}
              fill="var(--fg-dim)"
            >
              nayan
            </text>
            {/* nodes */}
            {placed.map((p, i) => (
              <g
                key={`n${i}`}
                className="tech-node"
                style={{ animation: `float-slow ${5 + (i % 4)}s ease-in-out ${p.delay}s infinite` }}
              >
                <circle cx={p.x} cy={p.y} r={4.5} fill={p.color}>
                  <title>{`${p.name} · ${p.group}`}</title>
                </circle>
                <text
                  x={p.x + 9}
                  y={p.y + 3.5}
                  fontSize={11}
                  className="font-mono"
                  fill="var(--fg-muted)"
                >
                  {p.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      )}
    </section>
  )
}
