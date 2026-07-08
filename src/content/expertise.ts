import {
  BrainCircuit,
  ShieldHalf,
  Smartphone,
  Server,
  Cloud,
  LayoutTemplate,
  Compass,
  Boxes,
  type LucideIcon,
} from 'lucide-react'

export interface Pillar {
  id: string
  title: string
  icon: LucideIcon
  blurb: string
  technologies: string[]
  proof: string
}

export const pillars: Pillar[] = [
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    blurb: 'LLM orchestration, RAG, knowledge graphs and semantic retrieval for grounded, explainable systems.',
    technologies: ['LLMs', 'RAG', 'Knowledge Graphs', 'Vector DBs', 'LangChain', 'PyTorch', 'scikit-learn'],
    proof: 'Atlas: a multi agent AI intelligence layer over Neo4j and pgvector.',
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    icon: ShieldHalf,
    blurb: 'Offensive research, behavioral detection and post quantum cryptography, engineered from day one.',
    technologies: ['OWASP', 'TLS/PKI', 'Cert Transparency', 'NIST PQC', 'Threat Detection', 'CERT-In'],
    proof: 'National CTF champion · MAYASEC and SPECTRA security platforms.',
  },
  {
    id: 'mobile',
    title: 'Mobile',
    icon: Smartphone,
    blurb: 'Cross platform apps shipped to real users, from SRS to the App Store.',
    technologies: ['React Native', 'Expo', 'Firebase', 'Socket.IO', 'Push / OTP'],
    proof: 'RapidDry: a live three app on demand platform.',
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: Server,
    blurb: 'Real time, concurrent, API first systems built for scale and correctness.',
    technologies: ['Node.js', 'Express', 'FastAPI', 'WebSockets', 'asyncio', 'REST'],
    proof: '100+ concurrent connection EV swarm and realtime order lifecycles.',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: Cloud,
    blurb: 'Continuous deployment, reverse proxies and production operations.',
    technologies: ['AWS', 'Docker', 'Railway', 'Vercel', 'Nginx', 'CI/CD'],
    proof: 'Production ops for RapidDry on Railway and Vercel.',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: LayoutTemplate,
    blurb: 'Fast, cinematic, accessible interfaces with a product designer’s eye.',
    technologies: ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Three.js', 'GSAP'],
    proof: 'This site, plus every product surface I ship.',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    icon: Compass,
    blurb: 'Owning technical delivery as a founding CTO and translating strategy into shipped software.',
    technologies: ['Team leadership', 'Architecture', 'Delivery governance', 'Hiring'],
    proof: 'CTO at RapidDry · consulting for a Central Govt program.',
  },
  {
    id: 'product',
    title: 'Product',
    icon: Boxes,
    blurb: 'From problem to SRS to a polished, deployed experience users actually keep.',
    technologies: ['Product strategy', 'UX', 'SRS', 'Design systems', 'Analytics'],
    proof: 'Concept to store product delivery across ventures.',
  },
]
