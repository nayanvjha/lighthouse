// Ventures and projects. Every figure carries its source in `source` or in the facts ledger.

export interface Shot {
  src: string
  alt: string
  w: number
  h: number
  caption: string
}

export interface Venture {
  slug: 'tatva' | 'rapidry'
  name: string
  role: string
  since: string
  url: string
  urlLabel: string
  oneLine: string
  problem: string
  product: string
  contribution: string[]
  status: string
  cover: Shot
  shots: Shot[]
}

const tatvaShots: Shot[] = [
  { src: '/work/tatva/app-home.webp', alt: 'Tatva app home screen offering verified professionals, a shop and Canvas', w: 600, h: 1298, caption: 'Home. Professionals, materials and ideas for one city.' },
  { src: '/work/tatva/app-ai.webp', alt: 'Tatva AI screen showing a room redesigned from a photo, labelled Made with AI', w: 600, h: 1298, caption: 'Tatva AI. A room photo becomes concepts to discuss with a professional.' },
  { src: '/work/tatva/app-verification.webp', alt: 'Professional verification step asking for a government photo ID, with a privacy notice', w: 600, h: 1298, caption: 'Verification. Documents are private and every view is recorded.' },
  { src: '/work/tatva/app-enquiry.webp', alt: 'Enquiry form to a verified interior designer', w: 600, h: 1298, caption: 'Enquiry. The phone number is never shared.' },
]

const rapidryShots: Shot[] = [
  { src: '/work/rapidry/01.webp', alt: 'Rapidry customer app store image: home screen', w: 860, h: 1861, caption: 'Customer app, home. Store listing image.' },
  { src: '/work/rapidry/02.webp', alt: 'Rapidry customer app store image: services', w: 860, h: 1861, caption: 'Services and pricing.' },
  { src: '/work/rapidry/03.webp', alt: 'Rapidry customer app store image: live order tracking from placed to delivery', w: 860, h: 1861, caption: 'Live order tracking.' },
  { src: '/work/rapidry/04.webp', alt: 'Rapidry customer app store image: payment options', w: 860, h: 1861, caption: 'Payment.' },
]

// Recreations of the agent app and admin dashboard with sample data: no real customers, figures or traffic.
export const rapidryAgentShots: Shot[] = [
  { src: '/work/rapidry/agent-home.webp', alt: 'Rapidry agent app home: today\'s tasks, the active pickup with Navigate and Details, and the next pickups and drops', w: 780, h: 1688, caption: 'Agent home. The active pickup and what comes next. Sample data.' },
  { src: '/work/rapidry/agent-welcome.webp', alt: 'Rapidry agent app welcome screen with guides on how it works, earnings, cities served and a sample task', w: 780, h: 1688, caption: 'Agent onboarding. Sample data.' },
]

export const rapidryAdminShots: Shot[] = [
  { src: '/work/rapidry/admin-orders.webp', alt: 'Rapidry admin orders list with an order detail panel showing the delivery map, order progress, service groups and WhatsApp message actions', w: 1800, h: 1125, caption: 'Orders. Each order opens with its map, progress, service groups and customer messages. Sample data.' },
  { src: '/work/rapidry/admin-analytics.webp', alt: 'Rapidry admin marketing dashboard with visitors, sessions, conversion rate, visitors per day, traffic sources and top services', w: 1800, h: 1125, caption: 'Marketing and analytics. Sample data, not Rapidry\'s real traffic.' },
]

export const ventures: Venture[] = [
  {
    slug: 'tatva',
    name: 'Tatva Environment',
    role: 'Co-founder and CTO',
    since: 'Sep 2026',
    url: 'https://tatvaenvironment.com/',
    urlLabel: 'tatvaenvironment.com',
    oneLine: 'An AI-first design and execution ecosystem for building and furnishing a home in India.',
    problem:
      'Building or furnishing a home in India still runs on trust and WhatsApp. Professionals are hard to check, decisions live in chat threads, and money often moves before work does.',
    product:
      'One connected ecosystem. Homeowners imagine a room with Tatva AI, find professionals whose credentials have been verified, choose materials and follow the work stage by stage, with payment tied to verified progress.',
    contribution: [
      'Product vision and technical architecture',
      'Tatva AI design and discovery workflows',
      'Multi-role apps for homeowners, professionals and staff',
      'Professional verification pipeline',
      'Marketplace and payments architecture',
      'Backend infrastructure and engineering execution',
    ],
    status: 'Pre-launch. The public site is live and the apps are in private testing.',
    cover: tatvaShots[1]!,
    shots: tatvaShots,
  },
  {
    slug: 'rapidry',
    name: 'Rapidry',
    role: 'CTO',
    since: 'Feb 2026',
    url: 'https://rapidry.in/',
    urlLabel: 'rapidry.in',
    oneLine: 'A laundry service where customers, delivery agents and admins work from one order record.',
    problem:
      'Laundry pickup is usually informal: no clear status, unclear pricing and no accountability once clothes leave the door.',
    product:
      'A customer app on iOS and Android, a delivery agent app and an admin dashboard on one backend. Every order moves through 22 tracked states, and the customer sees each one.',
    contribution: [
      'Customer mobile app',
      'Delivery agent app',
      'Admin dashboard',
      'Backend and database architecture',
      'Order lifecycle with QR labels',
      'OTP sign-in and Razorpay payments',
      'Production deployment on Railway and Vercel',
    ],
    status: 'Live in Gurgaon since 24 June 2026, on the App Store and Google Play.',
    cover: rapidryShots[2]!,
    shots: rapidryShots,
  },
]

export interface Project {
  slug: string
  index: string
  name: string
  field: string
  year: string
  role: string
  oneLine: string
  context: string
  built: string[]
  decisions: string[]
  results: { text: string; source: string }[]
  stack: string[]
  repo?: string
  repoNote?: string
}

export const projects: Project[] = [
  {
    slug: 'mayasec',
    index: '01',
    name: 'MAYASEC',
    field: 'Deception security',
    year: '2025',
    role: 'Engineer, team MAYASEC',
    oneLine: 'A deception platform that lures attackers into realistic decoys and studies how they move.',
    context:
      'Most security tools react after a breach. MAYASEC takes the opposite approach: it builds decoy environments that engage attackers safely, so their behaviour can be observed and contained before real systems are touched. The team won the National Techathon run by MeitY Startup Hub with IIM Calcutta Innovation Park.',
    built: [
      'A login monitor that scores every attempt and redirects suspicious ones into a honeypot instead of refusing them',
      'A decoy environment that records each attacker interaction to a security log',
      'LLM analysis of captured events, to explain what an attacker was attempting',
      'In a later version, behavioural clustering (K-Means, DBSCAN) and Isolation Forest anomaly detection',
    ],
    decisions: [
      'Redirect rather than block, so an attacker keeps acting and reveals their intent safely.',
      'Detect by behaviour rather than signatures, so unknown tools are still caught.',
    ],
    results: [
      { text: 'Won the National Techathon run by MeitY Startup Hub with IIM Calcutta Innovation Park, as team MAYASEC', source: 'Resume and LinkedIn' },
      { text: 'Working decoy login, attacker session clustering and local LLM summaries in the public repository', source: 'Project repository' },
    ],
    stack: ['Python', 'Flask', 'SQLite', 'scikit-learn', 'LLM analysis'],
    repo: 'https://github.com/nayanvjha/Mayasec-3.15',
  },
  {
    slug: 'spectra',
    index: '02',
    name: 'SPECTRA',
    field: 'Post-quantum cryptography risk',
    year: '2025',
    role: 'Full-stack engineer',
    oneLine: 'A scanner that measures how exposed an organisation’s encryption is to future quantum attacks, in rupees.',
    context:
      'Data encrypted today can be recorded now and decrypted once quantum computers are strong enough. SPECTRA scans a domain and its vendors, grades their TLS and post-quantum readiness, and turns the result into a figure a board can act on.',
    built: [
      'Discovery of subdomains through Certificate Transparency logs, followed by TLS analysis',
      'A risk engine that applies Mosca’s theorem: how long data must stay secret, against how long migration and a quantum break may take',
      'A FastAPI backend with sign-in, scan history and scheduled scans',
      'Executive and technical PDF reports, a CBOM export and a JIRA export',
    ],
    decisions: [
      'Express risk as money exposed over a timeline, because that is the language a bank board uses.',
      'Generate a cryptographic bill of materials (CBOM) so the findings feed existing tooling.',
    ],
    results: [
      { text: 'A working scan from subdomain discovery to a rupee exposure estimate on a Mosca timeline', source: 'Project repository' },
      { text: 'Executive and technical PDF reports generated through the FastAPI service', source: 'Project repository' },
    ],
    stack: ['Python', 'FastAPI', 'React', 'ReportLab', 'SQLite'],
    repo: 'https://github.com/nayanvjha/SPECTRA-QUANTUM-CRYPTO',
  },
  {
    slug: 'atlas',
    index: '03',
    name: 'Atlas',
    field: 'Knowledge graph analytics',
    year: '2026',
    role: 'Architect and engineer',
    oneLine: 'Ask your business data a question in plain English or Hindi, and get an answer grounded in a knowledge graph.',
    context:
      'Indian mid-market companies keep their numbers in Tally, spreadsheets and Zoho. Atlas connects those sources, builds a knowledge graph of both the data’s structure and its business meaning, and answers questions through a web dashboard and WhatsApp.',
    built: [
      'Read-only connectors for Tally, Sheets, Excel and Zoho, with schema inference',
      'A knowledge graph that records structure (tables, keys, joins) and meaning (business concepts)',
      'A query engine that plans, validates, executes and reflects, always consulting the graph before touching data',
      'Roles and permissions, a tamper-evident audit log and hardening for India’s data protection law (DPDPA)',
    ],
    decisions: [
      'Ground every question in the graph before any query is generated, which is what makes answers trustworthy.',
      'Keep every connector read-only, so the tool can never change a company’s books.',
    ],
    results: [{ text: 'Engineering phases P0 to P4 implemented', source: 'Project repository' }],
    stack: ['Python', 'FastAPI', 'Neo4j', 'PostgreSQL', 'Qdrant', 'Redis', 'Next.js'],
    repoNote: 'Private repository',
  },
  {
    slug: 'ev-simulator',
    index: '04',
    name: 'EV charging station simulator',
    field: 'Distributed systems',
    year: '2025 to 2026',
    role: 'Engineer',
    oneLine: 'A swarm of virtual charging stations that load-tests EV charging backends before real hardware does.',
    context:
      'Charging networks fail at scale, under many stations at once. This simulator emulates hundreds of OCPP 1.6J charge points against a charging station management system, so backends can be tested and tuned safely. It was developed in collaboration with Bosch and IIT Delhi and validated with operational datasets from EVI Technologies.',
    built: [
      'A simulator engine where each virtual station behaves like a real charge point: boot, status, heartbeat and full charging sessions',
      'A mock management server for development',
      'A controller API and web dashboard to scale and steer the swarm live',
      'A deterministic policy engine, fault injection and Prometheus metrics',
    ],
    decisions: [
      'Use asyncio and WebSockets so one machine can hold hundreds of concurrent station connections.',
      'Make policy decisions deterministic so test runs can be replayed and compared.',
    ],
    results: [{ text: 'More than 100 concurrent station connections modelled', source: 'LinkedIn and resume' }],
    stack: ['Python', 'asyncio', 'websockets', 'OCPP 1.6J', 'FastAPI', 'Prometheus'],
    repo: 'https://github.com/nayanvjha/EV-Charging-Station-Simulator-2.0',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
