import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { ventures } from '@/content/work'
import { VentureChapter } from '@/components/Sections'

export const metadata: Metadata = pageMeta({
  title: 'Ventures',
  description: 'Tatva Environment and Rapidry: the two companies Nayan Kumar leads technology for.',
  path: '/ventures',
  type: 'website',
})

export default function Ventures() {
  return (
    <>
      <header className="container page-head">
        <h1 className="t-1">Ventures</h1>
        <p className="lede measure">
          One is pre-launch. One is live and taking orders. I lead technology at both.
        </p>
      </header>
      <section className="container" style={{ paddingBottom: 'var(--section-gap)' }}>
        {ventures.map((v, i) => (
          <VentureChapter key={v.slug} v={v} index={`0${i + 1}`} flip={i % 2 === 1} headingLevel={2} />
        ))}
      </section>
    </>
  )
}
