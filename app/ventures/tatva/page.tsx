import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import Image from 'next/image'
import { ventures } from '@/content/work'
import { CaseStudy, CsHeader, Diagram, Gallery } from '@/components/CaseStudy'
import { FlowMedia } from '@/components/FlowMedia'
import { flow } from '@/content/flow'
import { JsonLd } from '@/components/Sections'

const v = ventures.find((x) => x.slug === 'tatva')!

export const metadata: Metadata = pageMeta({
  title: 'Tatva Environment case study',
  description: 'How Nayan Kumar, co-founder and CTO, is building Tatva Environment: one connected, AI-first ecosystem for designing, building and furnishing a home in India.',
  path: '/ventures/tatva',
  type: 'article',
})

export default function Tatva() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Tatva Environment case study',
          author: { '@type': 'Person', name: 'Nayan Kumar', url: 'https://nayanvjha.dev' },
          about: { '@type': 'Organization', name: 'Tatva Environment', url: v.url },
        }}
      />
      <CsHeader
        title="Tatva Environment"
        lede="Building and furnishing a home in India should not run on blind trust. Tatva connects homeowners, verified professionals, design and execution in one place."
        facts={[
          { k: 'Role', v: <span className="now">Co-founder and CTO</span> },
          { k: 'Since', v: 'September 2026' },
          { k: 'Status', v: v.status },
          { k: 'Where', v: 'Gurugram first' },
          {
            k: 'Link',
            v: (
              <a className="link" href={v.url} target="_blank" rel="noopener">
                {v.urlLabel}
              </a>
            ),
          },
        ]}
      />

      <CaseStudy
        sections={[
          {
            id: 'overview',
            title: 'Overview',
            body: (
              <>
                <p className="lede">{v.oneLine}</p>
                <FlowMedia asset={flow.tatva!} className="flow--band" />
                <p>
                  Tatva is designed as one connected ecosystem rather than a set of separate tools. A homeowner can imagine a
                  room with Tatva AI, find professionals whose credentials have been checked, choose materials and follow the
                  work stage by stage. Every step adds to the same project record.
                </p>
              </>
            ),
          },
          {
            id: 'problem',
            title: 'The industry problem',
            body: (
              <>
                <p>{v.problem}</p>
                <p>
                  For a family, a home is often the largest purchase they make. Yet the process is fragmented across a
                  designer, a contractor, several trades and a dozen material shops, each with its own version of the plan.
                  When something goes wrong, there is rarely a shared record of what was agreed.
                </p>
              </>
            ),
          },
          {
            id: 'vision',
            title: 'Product vision',
            body: (
              <>
                <p>{v.product}</p>
                <p>
                  The principle underneath is simple: trust should come from verified facts, not from promises. That applies
                  to who a professional is, to what a design can and cannot claim, and to when money moves.
                </p>
              </>
            ),
          },
          {
            id: 'role',
            title: 'My role as co-founder and CTO',
            body: (
              <>
                <p>I own technology and product end to end. In practice that covers:</p>
                <ul>
                  {v.contribution.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            id: 'architecture',
            title: 'Product architecture',
            body: (
              <>
                <p>
                  Every surface reads from and writes to one project record, which we call the Project Brain. One
                  orchestration layer decides which capability handles a request and records the result back on the project,
                  so the homeowner, the professional and our staff always see the same truth.
                </p>
                <Diagram
                  label="Tatva architecture: three apps around one project record, served by four capabilities"
                  tiers={[
                    {
                      cols: 3,
                      nodes: [
                        { title: 'Homeowner app', text: 'Imagine, discover, enquire and follow the work' },
                        { title: 'Professional app', text: 'Verification, portfolio, enquiries and drafting' },
                        { title: 'Staff console', text: 'Verification review and quality checks' },
                      ],
                    },
                    {
                      cols: 1,
                      nodes: [
                        {
                          title: 'Project Brain',
                          text: 'One record per home: brief, designs, decisions, approvals and payments, behind one orchestrator',
                          core: true,
                        },
                      ],
                    },
                    {
                      cols: 4,
                      nodes: [
                        { title: 'Tatva AI', text: 'Concepts from a room photo, help with plans' },
                        { title: 'Verification', text: 'Private documents, every view recorded' },
                        { title: 'Materials', text: 'Products and suppliers' },
                        { title: 'Payments', text: 'Released in step with verified progress' },
                      ],
                    },
                  ]}
                  note="Simplified. This is the target architecture; parts of it are in private testing today. Internal implementation details are left out on purpose."
                />
              </>
            ),
          },
          {
            id: 'ai',
            title: 'Tatva AI design intelligence',
            body: (
              <>
                <p>
                  Tatva AI turns a single photo of a room into design concepts a homeowner can discuss with a verified
                  professional. On the web, a homeowner can describe a home in plain words and get a plan in 2D and 3D,
                  with screening checks against published building rules.
                </p>
                <figure className="figure-wide">
                  <Image src="/work/tatva/web-plan-checks.webp" alt="Tatva web planner showing checks on a 3BHK plan, citing the Model Building Bye-Laws 2016 and the Haryana Building Code 2017" width={1280} height={800} sizes="(max-width: 960px) 100vw, 60vw" />
                  <figcaption>Checks on a plan name the rule and its source, and say plainly that this is a screening check, not a building approval.</figcaption>
                </figure>
                <p>
                  The hard part is not generating an image. It is being honest about what a generated design is. Every
                  concept is labelled as made with AI, guessed measurements are flagged as guesses, and a professional stays
                  in the loop before anything is built.
                </p>
              </>
            ),
          },
          {
            id: 'workflows',
            title: 'User workflows',
            body: (
              <>
                <h3>Homeowner</h3>
                <p>Starts from a photo, a brief or an idea, saves rooms into boards, finds a verified professional nearby and sends an enquiry without sharing a phone number.</p>
                <h3>Professional</h3>
                <p>Completes a step-by-step verification, builds a portfolio from finished projects and receives enquiries with the work, the rooms and the timing already described.</p>
                <h3>Staff</h3>
                <p>Reviews verification documents in a private queue where every view is recorded, and keeps the ideas feed limited to work professionals have tagged as their own.</p>
              </>
            ),
          },
          {
            id: 'ecosystem',
            title: 'The application ecosystem',
            body: (
              <>
                <p>A mobile app for homeowners and professionals, and a web app for planning. These are real screens from the current build.</p>
                <Gallery shots={v.shots} />
                <figure className="figure-wide">
                  <Image src="/work/tatva/web-plan-2d.webp" alt="Tatva web planner showing a 3BHK floor plan in 2D with room sizes" width={1280} height={800} sizes="(max-width: 960px) 100vw, 60vw" />
                  <figcaption>The web planner. A plan described in words, drawn in 2D with every room size, then viewable in 3D.</figcaption>
                </figure>
              </>
            ),
          },
          {
            id: 'decisions',
            title: 'Engineering decisions',
            body: (
              <ul>
                <li>One TypeScript monorepo: a NestJS API with separate member and staff surfaces, a background job worker, a Next.js web host for public pages and the staff console, and an Expo app for Android and iOS.</li>
                <li>Background jobs run in their own worker process rather than inside the API.</li>
                <li>Verification documents are stored privately and only the verification team can open them. Each view is logged.</li>
                <li>Contact details stay private by default. An enquiry shares a name, a message and an area, not a phone number.</li>
                <li>Rules are data, with sources. A plan check cites the code it used, so it can be updated city by city.</li>
              </ul>
            ),
          },
          {
            id: 'tradeoffs',
            title: 'Challenges and trade-offs',
            body: (
              <ul>
                <li><strong>Impressive versus honest.</strong> Generated rooms are persuasive. We chose clear labels and professional review over a more magical demo.</li>
                <li><strong>Supply versus trust.</strong> Verifying every professional slows down how fast the directory grows. It is also the core promise, so it stays.</li>
                <li><strong>Breadth versus depth.</strong> Building rules and markets differ by city. We start with one city and say which rules apply.</li>
                <li><strong>One record versus many tools.</strong> A shared project record is harder to build than separate features, but it is what makes the ecosystem more than a set of apps.</li>
              </ul>
            ),
          },
          {
            id: 'status',
            title: 'Current development status',
            body: (
              <>
                <p>{v.status}</p>
                <p>Tatva has not launched publicly, and there are no user or revenue figures to share yet. This page will be updated when there are.</p>
              </>
            ),
          },
          {
            id: 'links',
            title: 'Links',
            body: (
              <p>
                <a className="link" href={v.url} target="_blank" rel="noopener">
                  Visit {v.urlLabel}
                </a>
              </p>
            ),
          },
        ]}
      />
    </>
  )
}
