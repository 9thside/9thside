// Search landing-page content. The writing lives in content/seo/*.json.
import events1 from '@/content/seo/events-1.json'
import events2 from '@/content/seo/events-2.json'
import communityData from '@/content/seo/communities.json'
import cities1 from '@/content/seo/cities-1.json'
import cities2 from '@/content/seo/cities-2.json'

export interface Faq {
  q: string
  a: string
}

export interface Topic {
  slug: string
  name: string
  searchPhrase: string
  group: string
  answer: string
  intro: string
  /** Events only: the photographs that matter. */
  moments?: string[]
  /** Communities only: the events that often make up the wedding. */
  events?: { name: string; note: string }[]
  sections: { heading: string; body: string }[]
  tips?: string[]
  faqs: Faq[]
  related: string[]
  kind: 'event' | 'community'
}

export interface City {
  slug: string
  name: string
  region: string
  answer: string
  intro: string
  locations: { name: string; type: string; note: string; goodFor: string[] }[]
  seasons: string
  light: string
  nearby: string[]
  faqs: Faq[]
}

const COMMUNITY_GROUP = 'Weddings by community and tradition'

export const topics: Topic[] = [
  ...[...events1, ...events2].map((e) => ({ ...e, kind: 'event' as const })),
  ...communityData.map((c) => ({ ...c, group: COMMUNITY_GROUP, related: c.relatedEvents, kind: 'community' as const })),
]

export const cities = [...cities1, ...cities2] as City[]

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug)
export const getCity = (slug: string) => cities.find((c) => c.slug === slug)

/** Topics grouped under their headings, in the order the groups first appear. */
export function topicGroups() {
  const groups = new Map<string, Topic[]>()
  for (const t of topics) groups.set(t.group, [...(groups.get(t.group) ?? []), t])
  return [...groups].map(([name, items]) => ({ name, items }))
}

/** Album categories whose photographs suit a topic. */
export function topicCategories(topic: Topic) {
  if (topic.kind === 'community' || topic.group.startsWith('Wedding')) return ['wedding']
  if (topic.group.startsWith('Couples')) return ['couples', 'wedding']
  return ['portrait', 'couples']
}

/** Date shown as "last updated" on generated pages. Change when the content is revised. */
export const SEO_UPDATED = '2026-12-05'
