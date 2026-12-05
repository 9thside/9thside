import { allAlbums, type HighlightPhoto } from './albums'

interface PickOptions {
  /** Album categories to draw from. */
  categories?: string[]
  /** Only albums that show at least one of these kinds of event (see `shows` in album.json). */
  shows?: string[]
  orientation?: 'landscape' | 'portrait'
  /** Keep to the matching albums even if that means repeating photos across pages. */
  strict?: boolean
}

type PoolPhoto = HighlightPhoto & { category: string; shows: string[] }

// Loose photographs (no album page) carry an empty album so nothing links to a page that does not exist.
const pool: PoolPhoto[] = allAlbums.flatMap((a) =>
  a.photos.map((p) => ({
    ...p,
    album: a.listed === false ? '' : a.slug,
    albumTitle: a.title,
    category: a.category,
    shows: a.shows ?? [],
  }))
)

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/**
 * Picks photographs for a page. The same seed always returns the same photos, and
 * different seeds spread across the portfolio, so pages do not all show the same
 * few images.
 */
export function pickPhotos(seed: string, count: number, { categories, shows, orientation, strict }: PickOptions = {}): HighlightPhoto[] {
  const fits = (p: PoolPhoto) => !orientation || (orientation === 'landscape' ? p.width > p.height : p.height > p.width)
  let candidates = pool.filter(
    (p) => fits(p) && (!categories || categories.includes(p.category)) && (!shows || shows.some((s) => p.shows.includes(s)))
  )
  // A small pool repeats across hundreds of pages, so widen to the whole portfolio unless told to stay put.
  if (!strict && candidates.length < 60) candidates = pool.filter(fits)
  if (!candidates.length) return []

  const n = candidates.length
  const start = hash(seed) % n
  let stride = n > 1 ? (hash(`${seed}/stride`) % (n - 1)) + 1 : 1
  while (gcd(stride, n) !== 1) stride++
  const picked: HighlightPhoto[] = []
  const perAlbum = new Map<string, number>()
  const cap = new Set(candidates.map((p) => p.album)).size >= count ? 1 : 2
  for (let i = 0; i < n && picked.length < count; i++) {
    const photo = candidates[(start + i * stride) % n]
    const used = perAlbum.get(photo.album) ?? 0
    if (used >= cap) continue
    perAlbum.set(photo.album, used + 1)
    picked.push(photo)
  }
  return picked
}
