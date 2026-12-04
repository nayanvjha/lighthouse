import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Contact Nayan Kumar'

export default function Image() {
  return ogImage('Say hello.', 'Contact')
}
