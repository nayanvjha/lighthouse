export type ProjectVisualKind = 'atlas' | 'mayasec' | 'spectra' | 'rapidry' | 'ev'

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  codename: string
  category: string
  role: string
  year: string
  tagline: string
  description: string
  metrics: ProjectMetric[]
  stack: string[]
  links: ProjectLink[]
  /** signature accent for this project's cinematic panel */
  accent: string
  glow: string
  visual: ProjectVisualKind
}

export const projects: Project[] = [
  {
    id: 'atlas',
    name: 'Atlas',
    codename: 'INTELLIGENCE OS',
    category: 'Enterprise AI Platform',
    role: 'Architect & Full Stack Engineer',
    year: '2026',
    tagline: 'An AI data intelligence layer that lets anyone query the enterprise in plain language.',
    description:
      'A production grade SaaS that turns structured enterprise data into an intelligent semantic layer. A knowledge graph models entities and relationships as first class citizens, enabling multi hop reasoning, while multi agent LLM orchestration (reasoning, SQL, graph and forecasting agents) assembles grounded, explainable answers with full source tracing.',
    metrics: [
      { value: 'Neo4j', label: 'Knowledge graph core' },
      { value: 'Multi agent', label: 'LLM orchestration' },
      { value: 'Vector', label: 'Semantic retrieval' },
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'Node.js', 'PostgreSQL', 'Neo4j', 'LLMs', 'pgvector'],
    links: [{ label: 'Case study', href: '#contact' }],
    accent: '#7c8bff',
    glow: 'rgba(124,139,255,0.20)',
    visual: 'atlas',
  },
  {
    id: 'mayasec',
    name: 'MAYASEC',
    codename: 'SENTINEL',
    category: 'Agentic Cybersecurity',
    role: 'Lead Engineer · Award winning',
    year: '2025',
    tagline: 'A behavioral AI platform that catches adversaries by how they move, not what they carry.',
    description:
      'An LLM integrated, multi agent security platform running a multi protocol honeypot that captured 10,000+ adversarial events. Combined unsupervised clustering (87% accuracy) with Isolation Forest anomaly detection (2% false positive rate) to cut manual review by 20+ hours per week, with automated daily compliance reporting.',
    metrics: [
      { value: '10K+', label: 'Adversarial events' },
      { value: '87%', label: 'Clustering accuracy' },
      { value: '2%', label: 'False positive rate' },
    ],
    stack: ['Python', 'scikit-learn', 'K-Means', 'DBSCAN', 'Isolation Forest', 'Ollama', 'Docker'],
    links: [{ label: 'Case study', href: '#contact' }],
    accent: '#5ee9c9',
    glow: 'rgba(94,233,201,0.18)',
    visual: 'mayasec',
  },
  {
    id: 'spectra',
    name: 'SPECTRA',
    codename: 'QUANTUM SHIELD',
    category: 'Cryptographic Risk Intelligence',
    role: 'Full Stack Engineer',
    year: '2025',
    tagline: 'Quantifying the quantum threat to banking infrastructure, in rupees, in seconds.',
    description:
      'A cryptographic risk platform that scanned 204 live banking subdomains via Certificate Transparency and TLS analysis, then applied a Mosca Theorem risk engine to quantify ₹19.2 Cr of quantum exposure. A 14 endpoint FastAPI backend compresses board ready risk reporting from days to under 60 seconds.',
    metrics: [
      { value: '204', label: 'Subdomains scanned' },
      { value: '₹19.2Cr', label: 'Quantum exposure' },
      { value: '<60s', label: 'Report generation' },
    ],
    stack: ['Python', 'FastAPI', 'React 18', 'ReportLab', 'Certificate Transparency', 'TLS/PKI'],
    links: [{ label: 'Case study', href: '#contact' }],
    accent: '#8b5cf6',
    glow: 'rgba(139,92,246,0.20)',
    visual: 'spectra',
  },
  {
    id: 'rapidry',
    name: 'RapidDry',
    codename: 'ON DEMAND',
    category: 'Consumer Startup · Live',
    role: 'CTO & Founding Technical Lead',
    year: '2026',
    tagline: 'An on demand laundry platform shipped from SRS to the App Store, and the order lifecycle behind it.',
    description:
      'Sole technical lead for a live three app platform (customer, delivery agent and admin) on a Node.js/Express and PostgreSQL REST API. Engineered a real time order lifecycle with a QR driven state machine, Razorpay payments and OTP auth, keeping customer, agent and facility views in sync through Socket.IO, with continuous deployment on Railway and Vercel.',
    metrics: [
      { value: '3 apps', label: 'Customer · agent · admin' },
      { value: 'Live', label: 'App Store + web' },
      { value: 'Realtime', label: 'QR state machine' },
    ],
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Razorpay', 'Railway'],
    links: [
      { label: 'Visit rapidry.in', href: 'https://rapidry.in' },
    ],
    accent: '#ff7a59',
    glow: 'rgba(255,122,89,0.18)',
    visual: 'rapidry',
  },
  {
    id: 'ev',
    name: 'EV Charging Simulator',
    codename: 'THUNDERBOLT',
    category: 'Bosch Research',
    role: 'Research Intern',
    year: '2025',
    tagline: 'A distributed swarm that stress tests EV charging networks before they hit the grid.',
    description:
      'An async distributed simulation framework emulating 100+ concurrent OCPP 1.6J charge points with configurable station behavior profiles and a live dashboard. Validated against IIT Delhi real world EV datasets to 95%+ behavioral accuracy, cutting manual load testing effort by 60% and informing grid load balancing for Indian urban corridors.',
    metrics: [
      { value: '100+', label: 'Virtual charge points' },
      { value: '95%+', label: 'Validated accuracy' },
      { value: '25% less', label: 'Projected grid overloads' },
    ],
    stack: ['Python', 'asyncio', 'WebSockets', 'OCPP 1.6J', 'FastAPI'],
    links: [{ label: 'Case study', href: '#contact' }],
    accent: '#7c8bff',
    glow: 'rgba(124,139,255,0.18)',
    visual: 'ev',
  },
]
