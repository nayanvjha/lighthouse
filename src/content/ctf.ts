export interface CtfRank {
  event: string
  placement: string
  detail: string
}

export interface CtfCategory {
  name: string
  focus: string
}

export const ctf = {
  rankings: [
    { event: 'National CTF Championship, NFSU', placement: '#1', detail: '1st nationally' },
    { event: 'MeitY × IIM Calcutta National Hackathon', placement: 'Winner', detail: '500+ teams (Systems & Security)' },
    { event: 'C3iHub National CTF, IIT Kanpur', placement: 'Top 24', detail: 'of 500+ competitors' },
    { event: 'IIT Delhi Startup Hackathon', placement: 'Finalist', detail: 'Top 10 of 200+' },
  ] as CtfRank[],

  categories: [
    { name: 'web', focus: 'auth bypass · SSRF · injection' },
    { name: 'crypto', focus: 'TLS/PKI · post quantum · Mosca' },
    { name: 'forensics', focus: 'packet & memory analysis' },
    { name: 'pwn', focus: 'binary exploitation' },
    { name: 'recon', focus: 'cert transparency · OSINT' },
  ] as CtfCategory[],

  tools: ['Burp Suite', 'Wireshark', 'Ghidra', 'nmap', 'pwntools', 'John', 'Volatility', 'Python'],

  // Lines the animated terminal "types" out
  boot: [
    { cmd: 'whoami', out: 'nayan · national ctf champion // nfsu' },
    { cmd: 'cat clearance.txt', out: 'B.Tech Cybersecurity · MHA, Govt. of India' },
    { cmd: 'ctf --rank --national', out: '#1  · 1st place, national championship' },
    { cmd: 'scan --targets banking.infra', out: '204 subdomains enumerated via cert transparency' },
    { cmd: 'risk --engine mosca', out: 'quantum exposure quantified: ₹19.2 Cr' },
    { cmd: 'honeypot --status', out: '10,000+ adversarial events captured · 2% FPR' },
    { cmd: 'flags --count', out: 'captured across web · crypto · forensics · pwn' },
  ],
} as const
