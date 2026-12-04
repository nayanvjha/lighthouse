import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Experience of Nayan Kumar'

export default function Image() {
  return ogImage('Experience', 'Tatva, Rapidry, KPMG, Bosch, EY, C-DAC')
}
