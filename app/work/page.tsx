import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { projects } from '@/content/work'
import { FlowMedia } from '@/components/FlowMedia'
import { flow } from '@/content/flow'
import { ProjectIndex } from '@/components/Sections'

export const metadata: Metadata = pageMeta({
  title: 'Work',
  description: 'Selected engineering work by Nayan Kumar: deception security, post-quantum risk, knowledge graph analytics and EV charging simulation.',
  path: '/work',
  type: 'website',
})

export default function Work() {
  return (
    <>
      <header className="container page-head">
        <h1 className="t-1">Selected engineering work</h1>
        <p className="lede measure">
          Four projects with evidence behind them. The ventures have their own pages.
        </p>
        <FlowMedia asset={flow.systems!} className="flow--band" />
      </header>
      <section className="container" style={{ paddingBottom: 'var(--section-gap)' }}>
        <ProjectIndex items={projects} headingLevel={2} />
      </section>
    </>
  )
}
