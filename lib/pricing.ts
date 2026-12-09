/**
 * Prices and the current offer. Edit the numbers here and the whole site follows:
 * the Pricing page, the banner at the top of every page and the enquiry sections.
 */

/** Set to false to hide every dollar figure and show "request the guide" instead. */
export const showPrices = true

/** The banner and early-bird offer. Set `enabled` to false to remove it everywhere. */
export const offer = {
  enabled: true,
  season: '2027',
  /** Percentage off wedding collections. */
  percent: 10,
  /** The offer disappears from the site by itself after this moment (end of Feb 28, 2027, Toronto time). */
  endsAt: '2027-03-01T05:00:00Z',
  endsLabel: 'February 28, 2027',
  endsShort: 'Feb 28',
}

export const offerActive = (now: Date = new Date()) => offer.enabled && now < new Date(offer.endsAt)

export interface Collection {
  id: string
  name: string
  /** Starting price in Canadian dollars, before tax. */
  from: number
  line: string
  includes: string[]
  featured?: boolean
}

export const collections: Collection[] = [
  {
    id: 'essential',
    name: 'Essential',
    from: 2400,
    line: 'One event, covered properly.',
    includes: [
      'Up to 6 hours of coverage',
      'One event at one venue: a nikkah, ceremony or reception',
      'Family and couple portraits',
      'Every photograph edited by hand',
      'Private online gallery with full-resolution downloads',
    ],
  },
  {
    id: 'signature',
    name: 'Signature',
    from: 3600,
    line: 'The whole day, start to finish.',
    featured: true,
    includes: [
      'Up to 10 hours of coverage',
      'Getting ready through to the reception',
      'An engagement or pre-wedding session',
      'A planning call and a photo timeline for the day',
      'Every photograph edited by hand',
      'Private online gallery with full-resolution downloads',
    ],
  },
  {
    id: 'multi-day',
    name: 'Multi-day',
    from: 5400,
    line: 'Mehndi, nikkah, reception and everything between.',
    includes: [
      'Two events on separate days, up to 14 hours in total',
      'Further events added at a set rate',
      'An engagement or pre-wedding session',
      'A planning call and a photo timeline for each day',
      'Every photograph edited by hand',
      'One private online gallery, organised by event',
    ],
  },
]

export interface SessionPrice {
  name: string
  /** Starting price in Canadian dollars, or null for "by quote". */
  from: number | null
  unit?: string
  detail: string
}

export const sessions: SessionPrice[] = [
  { name: 'Engagement & couples', from: 450, detail: 'About 90 minutes at one location' },
  { name: 'Proposals', from: 550, detail: 'Planning, the moment itself and portraits afterwards' },
  { name: 'Family portraits', from: 350, detail: 'About an hour, at home or outdoors' },
  { name: 'Graduation & individual portraits', from: 250, detail: 'About 45 minutes' },
  { name: 'Events', from: 200, unit: 'per hour', detail: 'Two-hour minimum' },
  { name: 'Commercial & real estate', from: null, detail: 'Quoted by project' },
]

export const money = (n: number) => `$${n.toLocaleString('en-CA')}`
export const earlyBird = (n: number) => Math.round((n * (100 - offer.percent)) / 100)
