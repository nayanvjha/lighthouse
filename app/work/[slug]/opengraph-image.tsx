import { getProject, projects } from '@/content/work'
import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const size = ogSize
export const contentType = ogContentType
export const alt = 'Project by Nayan Kumar'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  return ogImage(p?.name ?? 'Project', p ? p.field : 'Work')
}
