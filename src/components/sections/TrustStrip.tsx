import { Marquee } from '../ui/Marquee'

const items = [
  'KPMG',
  'Bosch',
  'Ernst & Young',
  'C-DAC',
  'MeitY × IIM Calcutta',
  'IIT Delhi',
  'IIT Kanpur',
  'NFSU',
  'Govt. of India',
]

export function TrustStrip() {
  return (
    <section aria-label="Organizations" className="relative border-y border-[color:var(--border)] py-8">
      <p className="section-shell mb-5 eyebrow">Trusted across enterprise, research & government</p>
      <Marquee items={items} baseSpeed={30} />
    </section>
  )
}
