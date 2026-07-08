export interface ResearchItem {
  kind: 'Paper' | 'Focus' | 'Idea'
  title: string
  meta: string
  detail: string
}

export const research: ResearchItem[] = [
  {
    kind: 'Paper',
    title: 'Telecom-Enabled Frauds in the AI Era: Modus Operandi, Techno-Legal Frameworks, and Active Defense',
    meta: 'NFSU National Conference · 2026 · Accepted',
    detail:
      'A techno legal study of AI accelerated telecom fraud, covering attack playbooks, regulatory frameworks and active defense strategies.',
  },
  {
    kind: 'Focus',
    title: 'Post Quantum Cryptographic Risk',
    meta: 'NIST PQC · Mosca Theorem',
    detail:
      'Quantifying when quantum computers break deployed cryptography, and pricing that exposure for real infrastructure (see SPECTRA).',
  },
  {
    kind: 'Focus',
    title: 'Behavioral AI for Security',
    meta: 'Multi agent · anomaly detection',
    detail:
      'Detecting adversaries by behavior using unsupervised clustering and LLM integrated agents (see MAYASEC).',
  },
  {
    kind: 'Focus',
    title: 'Knowledge Graph Reasoning',
    meta: 'Neo4j · semantic layers',
    detail:
      'Modeling enterprise knowledge as first class entities to enable multi hop, explainable reasoning over data (see Atlas).',
  },
  {
    kind: 'Idea',
    title: 'Grounded, source traced enterprise agents',
    meta: 'Where I’m heading next',
    detail:
      'Agent systems that never answer without a citation, with provenance and verification as a default, not an afterthought.',
  },
]
