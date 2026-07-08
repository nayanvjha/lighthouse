export interface ExperienceEntry {
  id: string
  company: string
  role: string
  location: string
  period: string
  current?: boolean
  summary: string
  highlights: string[]
  tech: string[]
}

export const experience: ExperienceEntry[] = [
  {
    id: 'kpmg',
    company: 'KPMG',
    role: 'Technology Consultant (Intern)',
    location: 'New Delhi, India',
    period: 'Jun 2026',
    summary: 'Central Government of India engagement in digital transformation.',
    highlights: [
      'Translated national scale policy mandates into technical architecture, solution blueprints and delivery roadmaps for a Central Government ministry program.',
      'Drove requirements analysis, vendor evaluation and delivery governance for citizen facing platforms, aligning solutions with CERT-In security and data protection standards.',
    ],
    tech: ['Solution Architecture', 'CERT-In', 'Governance', 'Delivery'],
  },
  {
    id: 'rapidry',
    company: 'RapidDry',
    role: 'Chief Technology Officer',
    location: 'Gurugram, India',
    period: 'Mar 2026 to Present',
    current: true,
    summary: 'Founding technical lead of an on demand laundry startup, live in production.',
    highlights: [
      'Architected and shipped a three app platform (customer and delivery agent apps in React Native plus an admin dashboard) on a Node.js/Express and PostgreSQL REST API, owning delivery from SRS to store release.',
      'Engineered a real time order lifecycle with a QR driven state machine, Razorpay payments and OTP auth, kept in sync through Socket.IO.',
      'Built KYC and a serviceability engine, and run production operations on Railway and Vercel with continuous deployment.',
    ],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Razorpay', 'Railway'],
  },
  {
    id: 'bosch',
    company: 'Bosch',
    role: 'Research Intern, EV Infrastructure Systems',
    location: 'India',
    period: 'Nov 2025 to Apr 2026',
    summary: 'Demand forecasting and distributed simulation for EV charging networks.',
    highlights: [
      'Designed EV charging demand forecasting and grid load balancing models for Indian urban corridors, reducing projected grid overload events by roughly 25%.',
      'Architected an async distributed simulation framework emulating 100+ concurrent WebSocket station connections, raising edge case fault coverage by 40% and validating outputs to 95%+ accuracy against real world EV datasets.',
    ],
    tech: ['Python', 'asyncio', 'WebSockets', 'OCPP 1.6J', 'Forecasting'],
  },
  {
    id: 'ey',
    company: 'Ernst & Young (EY)',
    role: 'Technology & GRC Intern',
    location: 'Agartala, India',
    period: 'May 2025 to Jul 2025',
    summary: 'Government advisory and governance dashboards.',
    highlights: [
      'Architected specifications for the Swaagat 2.0 and IPAT governance dashboards and produced weekly decision reporting, cutting reporting cycle time by 30% and manual coordination by 35% across 5+ departments.',
      'Built an RFP scoring model across 10+ criteria, enabling structured vendor selection for 3 digital initiatives and cutting decision time by two weeks.',
    ],
    tech: ['Power BI', 'Governance', 'RFP Scoring', 'Gov Tech'],
  },
  {
    id: 'cdac',
    company: 'C-DAC, Noida',
    role: 'Systems & Infrastructure Intern',
    location: 'Noida, India',
    period: 'Aug 2024 to Oct 2024',
    summary: 'Centre for Development of Advanced Computing.',
    highlights: [
      'Deployed a security hardened Nginx reverse proxy over Apache, raising throughput 30% and cutting latency 40%.',
      'Scripted Bash monitoring tools that surfaced 3 critical performance bottlenecks.',
    ],
    tech: ['Nginx', 'Linux', 'Bash', 'TLS/SSL'],
  },
]
