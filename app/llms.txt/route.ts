import { cities, topics } from '@/lib/seo'
import { posts } from '@/lib/journal'
import { servicePages } from '@/lib/services'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

// A plain-text guide to the site for AI assistants and crawlers (the llms.txt convention).
export function GET() {
  const link = (label: string, path: string, note?: string) => `- [${label}](${site.url}${path})${note ? `: ${note}` : ''}`
  const body = [
    `# ${site.name}`,
    '',
    `> ${site.name} is the wedding and portrait photography studio of ${site.founder}, based in Toronto, Canada. He has photographed weddings, couples and families across the Greater Toronto Area since 2016, including nikkahs, mehndis, walimas and multi-day South Asian weddings. Enquiries: ${site.email}, ${site.phone}.`,
    '',
    '## Main pages',
    link('Wedding photography', '/weddings'),
    ...servicePages.map((s) => link(s.name, `/services/${s.slug}`, s.metaDescription)),
    link('Portfolio', '/portfolio'),
    link('About the photographer', '/about'),
    link('Enquire', '/contact'),
    '',
    '## Photography by event and tradition',
    ...topics.map((t) => link(t.name, `/photography/${t.slug}`, t.answer)),
    '',
    '## Areas served',
    ...cities.map((c) => link(`Photographer in ${c.name}`, `/locations/${c.slug}`, c.answer)),
    '',
    '## Journal',
    ...posts.map((p) => link(p.title, `/journal/${p.slug}`, p.description)),
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
