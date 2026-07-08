export interface TechNode {
  name: string
  group: TechGroup
}

export type TechGroup =
  | 'Languages'
  | 'Frontend'
  | 'Backend'
  | 'Data & AI'
  | 'Cloud'
  | 'Security'

export const techGroups: { id: TechGroup; color: string }[] = [
  { id: 'Languages', color: '#7c8bff' },
  { id: 'Frontend', color: '#5ee9c9' },
  { id: 'Backend', color: '#8b5cf6' },
  { id: 'Data & AI', color: '#ff7a59' },
  { id: 'Cloud', color: '#7c8bff' },
  { id: 'Security', color: '#5ee9c9' },
]

export const techNodes: TechNode[] = [
  { name: 'Python', group: 'Languages' },
  { name: 'TypeScript', group: 'Languages' },
  { name: 'JavaScript', group: 'Languages' },
  { name: 'C++', group: 'Languages' },
  { name: 'SQL', group: 'Languages' },
  { name: 'Bash', group: 'Languages' },

  { name: 'React', group: 'Frontend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'React Native', group: 'Frontend' },
  { name: 'Tailwind', group: 'Frontend' },
  { name: 'Framer Motion', group: 'Frontend' },
  { name: 'Three.js', group: 'Frontend' },

  { name: 'Node.js', group: 'Backend' },
  { name: 'Express', group: 'Backend' },
  { name: 'FastAPI', group: 'Backend' },
  { name: 'WebSockets', group: 'Backend' },
  { name: 'Socket.IO', group: 'Backend' },
  { name: 'REST', group: 'Backend' },

  { name: 'LLMs', group: 'Data & AI' },
  { name: 'RAG', group: 'Data & AI' },
  { name: 'Neo4j', group: 'Data & AI' },
  { name: 'PostgreSQL', group: 'Data & AI' },
  { name: 'Vector DBs', group: 'Data & AI' },
  { name: 'PyTorch', group: 'Data & AI' },
  { name: 'scikit-learn', group: 'Data & AI' },

  { name: 'AWS', group: 'Cloud' },
  { name: 'Docker', group: 'Cloud' },
  { name: 'Railway', group: 'Cloud' },
  { name: 'Vercel', group: 'Cloud' },
  { name: 'Nginx', group: 'Cloud' },

  { name: 'OWASP', group: 'Security' },
  { name: 'TLS/PKI', group: 'Security' },
  { name: 'NIST PQC', group: 'Security' },
  { name: 'Cert Transparency', group: 'Security' },
  { name: 'Threat Detection', group: 'Security' },
]
