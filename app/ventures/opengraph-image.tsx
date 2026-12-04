import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Ventures led by Nayan Kumar'

export default function Image() {
  return ogImage('Tatva Environment and Rapidry', 'Ventures')
}
