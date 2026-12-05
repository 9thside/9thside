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

export interface PhotoPlan {
  /** Whether to lead the page with a large photograph. */
  lead: boolean
  categories?: string[]
  shows?: string[]
  strict?: boolean
  /** Caption shown with the photographs, so nobody is mislabelled. */
  caption: string
}

// Pages about a specific ceremony only show albums of that ceremony. Where the portfolio has no
// matching album, the page shows general work with a caption that says so, and no lead photograph.
const SHOWS: Record<string, string[]> = {
  'nikkah-photography': ['nikkah'],
  'walima-photography': ['walima', 'nikkah'],
  'muslim-wedding-photography': ['nikkah', 'walima'],
  'mehndi-photography': ['mehndi', 'haldi'],
  'haldi-ceremony-photography': ['haldi', 'mehndi'],
  'dholki-photography': ['mehndi', 'haldi'],
  'hindu-wedding-photography': ['hindu-ceremony'],
  'proposal-photography': ['proposal'],
  'pre-wedding-shoot': ['pre-shoot', 'wedding-portraits'],
  'save-the-date-photos': ['proposal', 'couples', 'pre-shoot'],
  'anniversary-photography': ['proposal', 'couples'],
  'eid-family-portraits': ['nikkah', 'walima'],
}
const NO_MATCHING_ALBUM = new Set([
  'sikh-wedding-photography',
  'church-wedding-photography',
  'sri-lankan-wedding-photography',
  'tamil-wedding-photography',
  'gujarati-wedding-photography',
  'afghan-wedding-photography',
  'arab-wedding-photography',
  'persian-wedding-photography',
  'somali-wedding-photography',
  'nigerian-wedding-photography',
  'caribbean-wedding-photography',
  'filipino-wedding-photography',
  'interfaith-and-fusion-wedding-photography',
])
const SOUTH_ASIAN = new Set([
  'pakistani-wedding-photography',
  'indian-wedding-photography',
  'bangladeshi-wedding-photography',
  'punjabi-wedding-photography',
  'baraat-photography',
  'sangeet-photography',
])

/** Which photographs a topic page may show, and how they are captioned. */
export function photoPlan(topic: Topic): PhotoPlan {
  if (NO_MATCHING_ALBUM.has(topic.slug))
    return { lead: false, categories: ['wedding'], caption: 'Recent weddings from the portfolio, from a range of traditions' }
  if (SOUTH_ASIAN.has(topic.slug)) return { lead: true, categories: ['wedding'], caption: 'South Asian weddings from the portfolio' }
  if (SHOWS[topic.slug]) return { lead: true, shows: SHOWS[topic.slug], strict: true, caption: 'From the portfolio' }
  if (topic.kind === 'community' || topic.group.startsWith('Wedding')) return { lead: true, categories: ['wedding'], caption: 'From the portfolio' }
  if (topic.group.startsWith('Couples')) return { lead: true, categories: ['couples'], strict: true, caption: 'From the portfolio' }
  return { lead: true, categories: ['portrait', 'couples'], strict: true, caption: 'From the portfolio' }
}

/** Date shown as "last updated" on generated pages. Change when the content is revised. */
export const SEO_UPDATED = '2026-12-05'
