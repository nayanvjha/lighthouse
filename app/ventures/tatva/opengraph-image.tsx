import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Tatva Environment case study'

export default function Image() {
  return ogImage('Tatva Environment', 'Case study, co-founder and CTO')
}
