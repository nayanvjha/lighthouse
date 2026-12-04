import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { projects } from '@/content/work'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const paths = ['', '/about', '/experience', '/ventures', '/ventures/tatva', '/ventures/rapidry', '/work', '/writing', '/contact', ...projects.map((p) => `/work/${p.slug}`)]
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: now, changeFrequency: 'monthly', priority: p === '' ? 1 : p.startsWith('/ventures') ? 0.9 : 0.7 }))
}
