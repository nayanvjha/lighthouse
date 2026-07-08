import { motion } from 'framer-motion'
import type { ProjectVisualKind } from '../../content/projects'
import { BrowserFrame, PhoneFrame } from './DeviceFrame'

/**
 * Swappable, product-accurate visuals. Pass `screenshot` to drop a real image
 * into the exact same frame, layout and animations stay identical.
 */
export function ProjectVisual({
  kind,
  accent,
  screenshot,
}: {
  kind: ProjectVisualKind
  accent: string
  screenshot?: string
}) {
  if (kind === 'rapidry') {
    return (
      <PhoneFrame accent={accent}>
        {screenshot ? <Shot src={screenshot} /> : <RapidryMock accent={accent} />}
      </PhoneFrame>
    )
  }

  const urls: Record<Exclude<ProjectVisualKind, 'rapidry'>, string> = {
    atlas: 'atlas.internal / ask',
    mayasec: 'mayasec.io / threats',
    spectra: 'spectra.sec / risk',
    ev: 'thunderbolt.bosch / grid',
  }

  return (
    <BrowserFrame url={urls[kind as Exclude<ProjectVisualKind, 'rapidry'>]} accent={accent}>
      {screenshot ? (
        <Shot src={screenshot} />
      ) : kind === 'atlas' ? (
        <AtlasMock accent={accent} />
      ) : kind === 'mayasec' ? (
        <MayasecMock accent={accent} />
      ) : kind === 'spectra' ? (
        <SpectraMock accent={accent} />
      ) : (
        <EvMock accent={accent} />
      )}
    </BrowserFrame>
  )
}

function Shot({ src }: { src: string }) {
  return (
    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
  )
}

const panelStyle = { background: 'var(--color-void)' } as const
const cardBorder = { borderColor: 'var(--border)' } as const

/* --------------------------- Atlas: AI query + knowledge graph --------------------------- */
function AtlasMock({ accent }: { accent: string }) {
  const nodes = [
    { x: 60, y: 40 }, { x: 130, y: 70 }, { x: 95, y: 120 },
    { x: 180, y: 130 }, { x: 210, y: 60 }, { x: 150, y: 175 },
  ]
  const edges = [[0, 1], [1, 2], [1, 4], [1, 3], [3, 5], [2, 5]]
  return (
    <div className="grid h-full grid-cols-[1fr_0.9fr] gap-2 p-3 text-[color:var(--fg)]" style={panelStyle}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 rounded-md border px-2.5 py-2" style={cardBorder}>
          <span className="font-mono text-[10px]" style={{ color: accent }}>&gt;</span>
          <span className="text-[11px] text-[color:var(--fg-muted)]">
            Which region drove Q3 revenue growth?
          </span>
        </div>
        <div className="rounded-md border p-2.5 text-[10px] leading-relaxed text-[color:var(--fg-muted)]" style={cardBorder}>
          <span className="text-[color:var(--fg)]">APAC</span> led with a{' '}
          <span style={{ color: accent }}>+18.4%</span> lift, driven by three enterprise accounts.
          <div className="mt-2 flex flex-wrap gap-1">
            {['orders', 'accounts', 'region'].map((s) => (
              <span key={s} className="rounded border px-1.5 py-0.5 font-mono text-[8px]" style={cardBorder}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 font-mono text-[8px] text-[color:var(--fg-dim)]">
          <motion.span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: accent }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          4 agents · source traced
        </div>
      </div>
      <div className="relative rounded-md border" style={cardBorder}>
        <svg viewBox="0 0 240 210" className="h-full w-full">
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
              stroke={accent} strokeOpacity={0.35} strokeWidth={1}
            />
          ))}
          {nodes.map((n, i) => (
            <motion.circle
              key={i} cx={n.x} cy={n.y} r={i === 1 ? 6 : 4} fill={accent}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}

/* --------------------------- MAYASEC: security dashboard --------------------------- */
function MayasecMock({ accent }: { accent: string }) {
  const events = [
    ['10.0.4.12', 'brute-force', 'blocked'],
    ['45.83.2.9', 'anomaly', 'flagged'],
    ['192.16.8.1', 'recon', 'watch'],
    ['77.4.221.5', 'exfil', 'blocked'],
  ]
  return (
    <div className="flex h-full flex-col gap-2 p-3 text-[color:var(--fg)]" style={panelStyle}>
      <div className="grid grid-cols-3 gap-2">
        {[['10,412', 'events'], ['87%', 'cluster acc'], ['2%', 'FPR']].map(([v, l]) => (
          <div key={l} className="rounded-md border px-2 py-1.5" style={cardBorder}>
            <div className="font-display text-sm" style={{ color: accent }}>{v}</div>
            <div className="font-mono text-[8px] text-[color:var(--fg-dim)]">{l}</div>
          </div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-2">
        <div className="overflow-hidden rounded-md border" style={cardBorder}>
          {events.map((e, i) => (
            <motion.div
              key={i}
              className="flex items-center justify-between border-b px-2 py-1.5 font-mono text-[8px] last:border-0"
              style={cardBorder}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
            >
              <span className="text-[color:var(--fg-muted)]">{e[0]}</span>
              <span className="text-[color:var(--fg-dim)]">{e[1]}</span>
              <span style={{ color: e[2] === 'blocked' ? accent : 'var(--color-ember)' }}>{e[2]}</span>
            </motion.div>
          ))}
        </div>
        <div className="relative rounded-md border" style={cardBorder}>
          <svg viewBox="0 0 120 120" className="h-full w-full">
            {Array.from({ length: 26 }).map((_, i) => {
              const cluster = i % 3
              const cx = [34, 78, 56][cluster] + (Math.sin(i * 3.3) * 16)
              const cy = [40, 50, 88][cluster] + (Math.cos(i * 2.1) * 16)
              return <circle key={i} cx={cx} cy={cy} r={2.2} fill={cluster === 1 ? 'var(--color-ember)' : accent} fillOpacity={0.8} />
            })}
          </svg>
          <span className="absolute bottom-1 left-2 font-mono text-[7px] text-[color:var(--fg-dim)]">behavioral clusters</span>
        </div>
      </div>
    </div>
  )
}

/* --------------------------- SPECTRA: cryptographic risk report --------------------------- */
function SpectraMock({ accent }: { accent: string }) {
  const rows = [
    ['api.bank.in', 'TLS 1.2', 'RSA-2048', 'at risk'],
    ['pay.bank.in', 'TLS 1.3', 'ECDHE', 'monitor'],
    ['auth.bank.in', 'TLS 1.2', 'RSA-2048', 'at risk'],
    ['core.bank.in', 'TLS 1.1', 'RSA-1024', 'critical'],
  ]
  return (
    <div className="flex h-full flex-col gap-2 p-3 text-[color:var(--fg)]" style={panelStyle}>
      <div className="flex items-center justify-between rounded-md border px-3 py-2" style={cardBorder}>
        <div>
          <div className="font-mono text-[8px] text-[color:var(--fg-dim)]">QUANTUM EXPOSURE · MOSCA</div>
          <div className="font-display text-lg" style={{ color: accent }}>₹19.2 Cr</div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[8px] text-[color:var(--fg-dim)]">SUBDOMAINS</div>
          <div className="font-display text-lg text-[color:var(--fg)]">204</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border" style={cardBorder}>
        <div className="grid grid-cols-4 border-b px-2 py-1 font-mono text-[7px] text-[color:var(--fg-dim)]" style={cardBorder}>
          <span>host</span><span>tls</span><span>kex</span><span>status</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-4 border-b px-2 py-1.5 font-mono text-[8px] last:border-0" style={cardBorder}>
            <span className="text-[color:var(--fg-muted)]">{r[0]}</span>
            <span className="text-[color:var(--fg-dim)]">{r[1]}</span>
            <span className="text-[color:var(--fg-dim)]">{r[2]}</span>
            <span style={{ color: r[3] === 'critical' ? 'var(--color-ember)' : r[3] === 'at risk' ? accent : 'var(--fg-muted)' }}>{r[3]}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-2 font-mono text-[8px] text-[color:var(--fg-dim)]">
        <span>report generated</span>
        <span style={{ color: accent }}>&lt; 60s</span>
        <span>· certificate transparency</span>
      </div>
    </div>
  )
}

/* --------------------------- EV: station swarm + load --------------------------- */
function EvMock({ accent }: { accent: string }) {
  return (
    <div className="flex h-full flex-col gap-2 p-3 text-[color:var(--fg)]" style={panelStyle}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-[color:var(--fg-dim)]">CHARGE POINTS · OCPP 1.6J</span>
        <span className="font-display text-sm" style={{ color: accent }}>100+ live</span>
      </div>
      <div className="grid grid-cols-10 gap-1">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="aspect-square rounded-[3px]"
            style={{ background: i % 7 === 0 ? 'var(--color-ember)' : accent, opacity: 0.25 + (i % 5) * 0.15 }}
            animate={{ opacity: [0.25 + (i % 5) * 0.12, 0.85, 0.25 + (i % 5) * 0.12] }}
            transition={{ duration: 3, repeat: Infinity, delay: (i % 10) * 0.15 }}
          />
        ))}
      </div>
      <div className="mt-1 flex-1 rounded-md border p-2" style={cardBorder}>
        <div className="mb-1 font-mono text-[7px] text-[color:var(--fg-dim)]">GRID LOAD · 24H</div>
        <svg viewBox="0 0 240 60" className="h-[calc(100%-12px)] w-full">
          <polyline
            fill="none" stroke={accent} strokeWidth={1.5}
            points="0,44 24,40 48,46 72,30 96,34 120,20 144,26 168,14 192,22 216,10 240,16"
          />
          <polyline
            fill="none" stroke="var(--color-ember)" strokeWidth={1} strokeDasharray="3 3" strokeOpacity={0.6}
            points="0,50 24,48 48,50 72,44 96,46 120,40 144,42 168,36 192,40 216,34 240,38"
          />
        </svg>
      </div>
    </div>
  )
}

/* --------------------------- RapidDry: mobile order flow --------------------------- */
function RapidryMock({ accent }: { accent: string }) {
  const steps = ['Scheduled', 'Picked up', 'Washing', 'Out for delivery']
  const active = 2
  return (
    <div className="flex h-full flex-col gap-3 p-4 pt-8 text-[color:var(--fg)]" style={panelStyle}>
      <div>
        <div className="font-mono text-[8px] text-[color:var(--fg-dim)]">ORDER #RD-2049</div>
        <div className="font-display text-base">Wash & Fold</div>
      </div>
      <div className="rounded-xl border p-3" style={cardBorder}>
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2.5 py-1.5">
            <span
              className="grid h-4 w-4 place-items-center rounded-full text-[7px]"
              style={{
                background: i <= active ? accent : 'transparent',
                border: `1px solid ${i <= active ? accent : 'var(--border)'}`,
                color: i <= active ? 'var(--bg)' : 'var(--fg-dim)',
              }}
            >
              {i < active ? '✓' : ''}
            </span>
            <span className="text-[11px]" style={{ color: i <= active ? 'var(--fg)' : 'var(--fg-dim)' }}>{s}</span>
            {i === active && (
              <motion.span
                className="ml-auto h-1.5 w-1.5 rounded-full"
                style={{ background: accent }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-xl border p-3" style={cardBorder}>
        <span className="text-[11px] text-[color:var(--fg-muted)]">Total</span>
        <span className="font-display text-base" style={{ color: accent }}>₹ 349</span>
      </div>
      <div className="mt-auto grid place-items-center rounded-xl border py-2.5 font-mono text-[9px] tracking-widest text-[color:var(--fg-dim)]" style={cardBorder}>
        ▣ SCAN QR AT PICKUP
      </div>
    </div>
  )
}
