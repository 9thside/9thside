import type { MetadataRoute } from 'next'
import { albums } from '@/lib/albums'
import { cityServices } from '@/lib/cityServices'
import { posts } from '@/lib/journal'
import { SEO_UPDATED, cities, topics } from '@/lib/seo'
import { servicePages } from '@/lib/services'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const updated = new Date(SEO_UPDATED)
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
    page('/pricing', 0.9),
    page('/portfolio', 0.8),
    page('/services', 0.8),
    page('/photography', 0.8),
    page('/locations', 0.8),
    page('/journal', 0.7, { changeFrequency: 'daily' }),
    page('/about', 0.6),
    page('/contact', 0.6),
    page('/privacy', 0.2),
    ...topics.map((t) => page(`/photography/${t.slug}`, 0.7, { lastModified: updated })),
    ...cities.map((c) => page(`/locations/${c.slug}`, 0.7, { lastModified: updated })),
    ...cities.flatMap((c) => cityServices.map((s) => page(`/locations/${c.slug}/${s.slug}`, 0.5, { lastModified: updated }))),
    ...albums.map((a) =>
      page(`/portfolio/${a.slug}`, 0.6, { images: a.photos.slice(0, 20).map((p) => `${site.url}${p.src}`) })
    ),
    ...posts.map((p) => page(`/journal/${p.slug}`, 0.6, { lastModified: new Date(p.date) })),
  ]
}
