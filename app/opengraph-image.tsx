import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Nayan Kumar, technology leader and product builder'

export default function Image() {
  return ogImage('Nayan Kumar', 'Technology leader and product builder')
}
