import type { MetadataRoute } from 'next'
import { albums } from '@/lib/albums'
import { posts } from '@/lib/journal'
import { servicePages } from '@/lib/services'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, extra: Partial<MetadataRoute.Sitemap[number]> = {}) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority,
    ...extra,
  })
  return [
    page('', 1),
    page('/weddings', 0.9),
    ...servicePages.map((s) => page(`/services/${s.slug}`, 0.9)),
    page('/portfolio', 0.8),
    page('/services', 0.8),
    page('/journal', 0.7),
    page('/about', 0.6),
    page('/contact', 0.6),
    ...albums.map((a) =>
      page(`/portfolio/${a.slug}`, 0.6, { images: a.photos.slice(0, 20).map((p) => `${site.url}${p.src}`) })
    ),
    ...posts.map((p) => page(`/journal/${p.slug}`, 0.6, { lastModified: new Date(p.date) })),
  ]
}
