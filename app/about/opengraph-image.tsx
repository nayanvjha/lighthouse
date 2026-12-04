import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'About Nayan Kumar'

export default function Image() {
  return ogImage('I like owning the whole problem.', 'About')
}
