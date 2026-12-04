import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Selected engineering work by Nayan Kumar'

export default function Image() {
  return ogImage('Selected engineering work', 'Work')
}
