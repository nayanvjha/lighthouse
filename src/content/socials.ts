import { Github, Linkedin, Twitter, Instagram, type LucideIcon } from 'lucide-react'

export interface Social {
  label: string
  handle: string
  href: string
  icon: LucideIcon
}

export const socials: Social[] = [
  { label: 'GitHub', handle: '@nayanvjha', href: 'https://github.com/nayanvjha', icon: Github },
  {
    label: 'LinkedIn',
    handle: 'nayan-kumar',
    href: 'https://www.linkedin.com/in/nayan-kumar-731132296',
    icon: Linkedin,
  },
  { label: 'X', handle: '@nayanvjha', href: 'https://x.com/nayanvjha', icon: Twitter },
  {
    label: 'Instagram',
    handle: '@nayanvjha',
    href: 'https://instagram.com/nayanvjha',
    icon: Instagram,
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'CTF', href: '#ctf' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
] as const
