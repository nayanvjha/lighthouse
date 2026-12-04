import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { ventures } from '@/content/work'
import { CaseStudy, CsHeader, Diagram, Gallery } from '@/components/CaseStudy'
import { FlowMedia } from '@/components/FlowMedia'
import { flow } from '@/content/flow'
import { JsonLd } from '@/components/Sections'

const v = ventures.find((x) => x.slug === 'rapidry')!

export const metadata: Metadata = pageMeta({
  title: 'Rapidry case study',
  description: 'How Nayan Kumar, CTO, built Rapidry: customer, agent and admin apps on one backend, with a 22-state order lifecycle, live in Gurgaon since June 2026.',
  path: '/ventures/rapidry',
  type: 'article',
})

const lifecycle = ['Placed', 'Picked up', 'Washing', 'Ironing', 'Quality check', 'Out for delivery']
const exceptions = ['The agent reaches the door and no one is home', 'An item fails the quality check', 'A delivery is attempted but not completed']

export default function Rapidry() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Rapidry case study',
          author: { '@type': 'Person', name: 'Nayan Kumar', url: 'https://nayanvjha.dev' },
          about: { '@type': 'Organization', name: 'Rapidry', url: v.url },
        }}
      />
      <CsHeader
        title="Rapidry"
        lede="A laundry order sounds like four steps. In practice it is 22 states across three apps, and a lot of real-world mess that all has to stay consistent."
        facts={[
          { k: 'Role', v: <span className="now">CTO</span> },
          { k: 'Since', v: 'February 2026' },
          { k: 'Status', v: v.status },
          { k: 'Recognition', v: 'DPIIT recognised startup (Startup India)' },
          {
            k: 'Links',
            v: (
              <span className="actions" style={{ gap: 'var(--space-2) var(--space-5)' }}>
                <a className="link" href={v.url} target="_blank" rel="noopener">
                  {v.urlLabel}
                </a>
                <a className="link" href="https://apps.apple.com/in/app/rapidry/id6781197319" target="_blank" rel="noopener">
                  App Store
                </a>
                <a className="link" href="https://play.google.com/store/apps/details?id=in.rapidry.customer" target="_blank" rel="noopener">
                  Google Play
                </a>
              </span>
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
                <FlowMedia asset={flow.rapidry!} className="flow--band" />
                <p>
                  Rapidry picks up, cleans and delivers clothes in Gurgaon. The company was incorporated on 25 March 2026 and
                  launched full operations on 24 June 2026. I lead its technology and product: the apps, the backend and the
                  production systems that run every order.
                </p>
              </>
            ),
          },
          {
            id: 'problem',
            title: 'The customer problem',
            body: (
              <>
                <p>{v.problem}</p>
                <p>Most laundry apps say an order is in progress and leave it there. Customers want to know where their clothes actually are.</p>
              </>
            ),
          },
          {
            id: 'concept',
            title: 'Product concept',
            body: (
              <>
                <p>{v.product}</p>
                <p>The customer sees the truth: washing, then ironing, then quality check, then out for delivery.</p>
              </>
            ),
          },
          {
            id: 'responsibilities',
            title: 'My responsibilities as CTO',
            body: (
              <ul>
                {v.contribution.map((c) => (
                  <li key={c}>{c}</li>
                ))}
                <li>Agent and partner KYC, and a serviceability engine that decides where Rapidry can serve</li>
              </ul>
            ),
          },
          {
            id: 'customer-app',
            title: 'Customer application',
            body: (
              <>
                <p>
                  Built in React Native with Expo for iOS and Android. A customer books a pickup slot, adds care
                  instructions, pays and tracks the order live. These are the store listing images, which show the real
                  app screens.
                </p>
                <Gallery shots={v.shots} />
              </>
            ),
          },
          {
            id: 'agent-app',
            title: 'Agent application',
            body: (
              <>
                <p>
                  Delivery agents run pickups and drops from their own app. They scan QR labels to move an order forward,
                  and the backend allows only the state changes their role is permitted to make.
                </p>
                <div className="gallery" aria-label="Agent app screenshots, to be added">
                  <div className="slot">Agent app screenshot, with dummy data, to be added</div>
                  <div className="slot">Agent app screenshot, with dummy data, to be added</div>
                </div>
              </>
            ),
          },
          {
            id: 'admin',
            title: 'Admin system',
            body: (
              <>
                <p>
                  The admin dashboard is where operations run: orders, agents, pricing and exceptions. Admins hold powers
                  an agent should never have, such as force-closing an order. Those overrides are deliberate, documented
                  and enforced on the server rather than only hidden in the interface.
                </p>
                <div className="slot" style={{ aspectRatio: '16 / 9', marginTop: 'var(--space-6)' }}>
                  Admin dashboard screenshot, with dummy data, to be added
                </div>
              </>
            ),
          },
          {
            id: 'backend',
            title: 'Backend and database architecture',
            body: (
              <>
                <p>
                  Every app talks to one Node.js and Express process on PostgreSQL that serves both the REST API and
                  live Socket.IO events. Every status change goes through one order state machine that checks who is
                  allowed to make it, so a scan by an agent shows up on the customer&rsquo;s phone and nowhere is out of
                  date. Scheduled jobs handle time-based rules such as service deadlines and unpaid orders.
                </p>
                <Diagram
                  label="Rapidry architecture: three apps on one API with a central order state machine, backed by PostgreSQL, live events, payments and OTP"
                  tiers={[
                    {
                      cols: 3,
                      nodes: [
                        { title: 'Customer app', text: 'iOS and Android' },
                        { title: 'Agent app', text: 'Pickups, drops and QR scans' },
                        { title: 'Admin dashboard', text: 'Operations and overrides' },
                      ],
                    },
                    { cols: 1, nodes: [{ title: 'Rapidry API', text: 'Node.js and Express: REST and live events, one order state machine with role checks, scheduled jobs', core: true }] },
                    {
                      cols: 4,
                      nodes: [
                        { title: 'PostgreSQL', text: 'The order record' },
                        { title: 'Socket.IO', text: 'Live state to every app' },
                        { title: 'Razorpay', text: 'Payments' },
                        { title: 'OTP sign-in', text: 'Phone OTP, then a session token' },
                      ],
                    },
                  ]}
                  note="Simplified. One order record, many views of it."
                />
              </>
            ),
          },
          {
            id: 'lifecycle',
            title: 'The order lifecycle',
            body: (
              <>
                <p>
                  The order system has 22 states, not four. The extra ones exist because real life is messy, and each is a
                  real place an order can get stuck. Every one of them had to be built and tested properly, because with
                  real clothes and real money, it will happen.
                </p>
                <p className="small muted">Six of the states a customer sees:</p>
                <ol className="lifecycle">
                  {lifecycle.map((s, i) => (
                    <li key={s}>
                      <span className="num">{String(i + 1).padStart(2, '0')}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="small muted" style={{ marginTop: 'var(--space-6)' }}>
                  Three of the exceptions that have their own states:
                </p>
                <ul className="exceptions" style={{ display: 'grid' }}>
                  {exceptions.map((e) => (
                    <li key={e} style={{ paddingLeft: 'var(--space-3)' }}>
                      {e}
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
          {
            id: 'payments',
            title: 'Payments and integrations',
            body: (
              <ul>
                <li>Razorpay for online payments: the order is created, verified and confirmed by webhook, and a webhook event that arrives twice is only applied once. Cash on delivery is supported too.</li>
                <li>Phone OTP sign-in for customers and agents, and a separate permission-based login for admins.</li>
                <li>QR labels printed on a thermal printer and scanned at each hand-off.</li>
              </ul>
            ),
          },
          {
            id: 'deployment',
            title: 'Deployment and performance',
            body: (
              <>
                <p>
                  Production runs on Railway and Vercel. The mobile apps ship through the App Store and Google Play.
                </p>
                <p>
                  By September 2026 Rapidry had processed more than 2,600 kg of clothes since launch, as shared publicly
                  by founder Nishant Sarawgi on LinkedIn.
                </p>
              </>
            ),
          },
          {
            id: 'lessons',
            title: 'Challenges and lessons',
            body: (
              <ul>
                <li><strong>The screen is the easy bit.</strong> Getting permissions right and keeping data consistent across every app is most of the work.</li>
                <li><strong>Physical problems are product problems.</strong> We once spent a whole day getting QR labels to print correctly on a thermal printer. A label that will not scan stops real work, with clothes already in a bag.</li>
                <li><strong>Launch, then make it last.</strong> Version one allowed some manual steps to launch on time. The next version is about reliability and removing them, not adding features.</li>
              </ul>
            ),
          },
        ]}
      />
    </>
  )
}
