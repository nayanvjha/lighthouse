export const personal = {
  name: 'Nayan Kumar',
  handle: 'nayanvjha',
  domain: 'nayanvjha.dev',
  location: 'Gurugram, India',
  timezone: 'Asia/Kolkata',
  email: 'jhavatsak217@gmail.com',
  resume: '/Nayan_Kumar_Resume.pdf',
  portrait: '/nayan.jpeg',

  // Rotating roles under the hero headline
  roles: [
    'Full Stack Engineer',
    'AI Engineer',
    'CTO & Founder',
    'Security Researcher',
    'Product Builder',
  ],

  headline: ['Building the next', 'generation of', 'software.'],

  tagline:
    'I design and ship intelligent, secure systems end to end, from AI data platforms and agentic security tools to mobile products and enterprise SaaS.',

  status: {
    label: 'Building RapidDry · open to select work',
    available: true,
  },

  // Long-form storytelling copy for the About section
  about: [
    'I build products across the entire stack: the model, the backend, the interface, and the security around all of it. My work spans AI data intelligence, agentic cybersecurity, distributed simulation, and consumer mobile apps shipped to real users.',
    'Currently CTO and founding technical lead at RapidDry, an on demand laundry startup live on the App Store, and a Technology Consultant working on a Central Government of India digital transformation engagement at KPMG. Previously at Bosch (EV infrastructure research), EY (technology & GRC), and CDAC.',
    'My foundation is security. I hold a B.Tech in Computer Science with a Cybersecurity specialization from NFSU, an Institution of National Importance under the Ministry of Home Affairs, and I am the reigning national CTF champion. Every system I build is engineered to be defensible from day one.',
  ],

  education: {
    degree: 'B.Tech, Computer Science & Engineering (Cybersecurity)',
    school: 'National Forensic Sciences University (NFSU)',
    note: 'Institution of National Importance · Ministry of Home Affairs, Govt. of India',
    years: '2023 to 2027',
    cgpa: '8.6 / 10',
    mentor: 'Research mentor: Prof. B. K. Panigrahi, Dean, IIT Delhi',
  },

  // Punchy chips that float in the hero
  heroStats: [
    { value: '06', label: 'Products shipped' },
    { value: '#1', label: 'National CTF champion' },
    { value: '₹19.2Cr', label: 'Cyber risk quantified' },
    { value: '04', label: 'Enterprise & gov orgs' },
  ],

  // Animated counters in the About section
  counters: [
    { value: 6, suffix: '+', label: 'Production systems shipped' },
    { value: 4, suffix: '', label: 'Enterprise & government orgs' },
    { value: 500, suffix: '+', label: 'Hackathon teams outbuilt' },
    { value: 1, suffix: '', label: 'Published research paper' },
  ],

  certifications: [
    'McKinsey Forward Program',
    'AWS Solutions Architecture',
    'PwC Power BI',
    'Google SecOps SOAR Developer',
  ],
} as const

export type Personal = typeof personal
