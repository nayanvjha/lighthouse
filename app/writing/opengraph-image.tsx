import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Writing by Nayan Kumar'

export default function Image() {
  return ogImage('Notes from building', 'Writing')
}
