// Single source of truth for every fact on the site.
// Each entry is traceable to docs/PORTFOLIO-REDESIGN-STATUS.md section 2 (content sources).

export const site = {
  name: 'Nayan Kumar',
  url: 'https://nayanvjha.dev',
  title: 'Nayan Kumar, technology leader and product builder',
  description:
    'Co-founder and CTO at Tatva Environment and CTO at Rapidry. Nayan Kumar builds products end to end across software engineering, AI, cybersecurity and production systems.',
  email: 'jhavatsak217@gmail.com',
  resume: '/Nayan_Kumar_Resume.pdf',
  portrait: '/nayan.jpeg',
  location: 'Gurugram, India',
  links: {
    linkedin: 'https://www.linkedin.com/in/nayan-kumar-731132296/',
    linkedinActivity: 'https://www.linkedin.com/in/nayan-kumar-731132296/recent-activity/all/',
    github: 'https://github.com/nayanvjha',
    x: 'https://x.com/nayanvjha',
  },
  statement: 'I build technology, engineer products and turn complex ideas into working systems.',
  education: {
    school: 'National Forensic Sciences University',
    short: 'NFSU',
    degree: 'Integrated B.Tech and M.Tech, Computer Science and Engineering (Cybersecurity)',
    years: '2023 to 2028',
  },
} as const

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Ventures', href: '/ventures' },
  { label: 'Work', href: '/work' },
  { label: 'Writing', href: '/writing' },
  { label: 'Contact', href: '/contact' },
] as const

export interface Role {
  org: string
  role: string
  start: string
  end: string
  current?: boolean
  place: string
  summary: string
  points: string[]
  skills: string[]
  href?: string
}

export const roles: Role[] = [
  {
    org: 'Tatva Environment',
    role: 'Co-founder and CTO',
    start: 'Sep 2026',
    end: 'Present',
    current: true,
    place: 'Gurugram, hybrid',
    summary:
      'Co-founding an AI-first platform that makes building and furnishing a home in India transparent and trustworthy.',
    points: [
      'Own technology and product end to end: Tatva AI design and discovery, the professional verification pipeline, the mobile and web apps, and the backend and payments architecture behind them.',
      'Designed payments around verified progress, so money moves in step with work that has been checked.',
    ],
    skills: ['Product architecture', 'Tatva AI workflows', 'Verification systems', 'Mobile and web'],
    href: '/ventures/tatva',
  },
  {
    org: 'Rapidry',
    role: 'CTO',
    start: 'Feb 2026',
    end: 'Present',
    current: true,
    place: 'Gurugram, hybrid',
    summary:
      'Leading technology and product for an on-demand laundry service, taken from zero to live operations in Gurgaon.',
    points: [
      'Architected the customer, delivery agent and admin apps on one Node.js and PostgreSQL backend, from requirements to store release.',
      'Built an order lifecycle of 22 states with QR labels, OTP sign-in, Razorpay payments and live updates over Socket.IO.',
    ],
    skills: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Razorpay'],
    href: '/ventures/rapidry',
  },
  {
    org: 'KPMG India',
    role: 'Intern, digital transformation',
    start: 'Jun 2026',
    end: 'Jul 2026',
    place: 'New Delhi, on-site',
    summary:
      'Supported a national-scale digital transformation engagement for the Department for Promotion of Industry and Internal Trade (DPIIT), Government of India.',
    points: [
      'Worked with cross-functional teams to translate policy mandates into technical solutions and delivery roadmaps.',
    ],
    skills: ['Solution design', 'Requirements analysis', 'Public sector delivery'],
  },
  {
    org: 'Bosch Global Software Technologies',
    role: 'Intern, EV infrastructure systems',
    start: 'Nov 2025',
    end: 'Apr 2026',
    place: 'Hybrid',
    summary: 'Demand forecasting, grid load balancing and distributed simulation for EV charging networks.',
    points: [
      'Built an asynchronous simulation framework that models more than 100 concurrent charging station connections over WebSockets.',
      'Validated simulation output against real-world EV charging datasets.',
    ],
    skills: ['Python', 'asyncio', 'WebSockets', 'OCPP 1.6J'],
  },
  {
    org: 'EY',
    role: 'Intern, technology and GRC',
    start: 'May 2025',
    end: 'Jul 2025',
    place: 'Agartala, on-site',
    summary: 'Technology and analytics work supporting digital governance in the public sector.',
    points: [
      'Contributed to work on PM Gati Shakti, state-level policy analysis and governance dashboards.',
      'Researched and presented technology and policy recommendations to government stakeholders.',
    ],
    skills: ['Governance', 'Dashboards', 'Policy analysis'],
  },
  {
    org: 'C-DAC Noida',
    role: 'Cyber Security Engineer (Intern)',
    start: 'Aug 2024',
    end: 'Oct 2024',
    place: 'Remote',
    summary: 'Systems and security work on Linux infrastructure.',
    points: ['Wrote Bash monitoring tools on Linux, Nginx and Apache that surfaced critical performance bottlenecks.'],
    skills: ['Linux', 'Nginx', 'Bash'],
  },
]

export interface Recognition {
  title: string
  detail: string
  year?: string
}

export const recognition: Recognition[] = [
  {
    title: 'Winner, National Techathon',
    detail: 'MeitY Startup Hub with IIM Calcutta Innovation Park. Team win for MAYASEC, a deception-driven security platform.',
  },
  {
    title: 'Shortlisted, Co-Founder Catalyst',
    detail: 'BECON 2026, IIT Delhi, for a machine learning deception security startup.',
    year: '2026',
  },
  {
    title: '1st place, National CTF Championship',
    detail: 'National Forensic Sciences University.',
  },
  {
    title: '3rd rank, national CTF',
    detail: 'Centre of Excellence in Cyber Security, National Forensic Sciences University.',
  },
  {
    title: 'Finalist, national CTF',
    detail: 'C3iHub, IIT Kanpur.',
  },
  {
    title: 'Paper accepted',
    detail:
      'Telecom-Enabled Frauds in the AI Era: Modus Operandi, Techno-Legal Frameworks, and Active Defense. NFSU National Conference.',
    year: '2026',
  },
]

export const capabilities = [
  {
    domain: 'Product engineering',
    items: ['Frontend in React and Next.js', 'Mobile apps in React Native and Expo', 'Backends in Node.js, Express and FastAPI', 'API design and authentication', 'PostgreSQL, MongoDB and Redis'],
  },
  {
    domain: 'AI and intelligent systems',
    items: ['LLM integration', 'Retrieval and knowledge graphs (Neo4j, vector search)', 'Agent workflows with validation', 'Classical ML with scikit-learn and PyTorch'],
  },
  {
    domain: 'Cybersecurity',
    items: ['Application security (OWASP)', 'TLS, PKI and certificate transparency', 'Anomaly and threat detection', 'Deception and honeypot systems', 'Post-quantum cryptography risk'],
  },
  {
    domain: 'Infrastructure',
    items: ['Docker and Linux', 'CI/CD and continuous deployment', 'Railway, Vercel and AWS', 'Nginx and reverse proxies', 'Real-time systems over WebSockets'],
  },
] as const

export const credits = {
  worked: ['EY', 'KPMG India', 'Bosch', 'C-DAC'],
  recognised: ['MeitY Startup Hub', 'NFSU', 'C3iHub, IIT Kanpur', 'BECON 2026, IIT Delhi'],
} as const

export interface Note {
  title: string
  summary: string
  where: string
  when: string
}

export const notes: Note[] = [
  {
    title: 'A laundry order has 22 states, not four',
    summary:
      'Why the Rapidry order system models every place an order can get stuck, and why the screen was the easy part.',
    where: 'LinkedIn',
    when: 'Sep 2026',
  },
  {
    title: 'Hiring someone for your home should not need trust',
    summary: 'The first public note on Tatva Environment: designs from one photo, verified professionals and safer payment.',
    where: 'LinkedIn',
    when: 'Nov 2026',
  },
  {
    title: 'Letting attackers reveal themselves safely',
    summary: 'On proactive, deception-based security, written after presenting at BECON 2026, IIT Delhi.',
    where: 'LinkedIn',
    when: '2026',
  },
]
