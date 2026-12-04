import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Rapidry case study'

export default function Image() {
  return ogImage('Rapidry', 'Case study, CTO')
}
