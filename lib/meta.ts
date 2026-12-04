import type { Metadata } from 'next'
import { site } from '@/content/site'

// Per-page metadata so shared links carry the page's own title, description and URL.
export function pageMeta({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  const full = `${title} | ${site.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, locale: 'en_IN', url: path, title: full, description },
    twitter: { card: 'summary_large_image', creator: '@nayanvjha', title: full, description },
  }
}
