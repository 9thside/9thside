import { albums, type HighlightPhoto } from './albums'

interface PickOptions {
  /** Album categories to draw from, in order of preference. Falls back to everything. */
  categories?: string[]
  orientation?: 'landscape' | 'portrait'
}

const pool: HighlightPhoto[] = albums.flatMap((a) =>
  a.photos.map((p) => ({ ...p, album: a.slug, albumTitle: a.title, category: a.category }))
) as (HighlightPhoto & { category: string })[]

function hash(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619)
  return h >>> 0
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)

/**
 * Picks photographs for a page. The same seed always returns the same photos, and
 * different seeds spread across the whole portfolio, so pages do not all show the
 * same few images.
 */
export function pickPhotos(seed: string, count: number, { categories, orientation }: PickOptions = {}): HighlightPhoto[] {
  const fits = (p: HighlightPhoto) =>
    !orientation || (orientation === 'landscape' ? p.width > p.height : p.height > p.width)
  let candidates = pool.filter((p) => fits(p) && (!categories || categories.includes((p as { category?: string }).category ?? '')))
  if (candidates.length < count * 3) candidates = pool.filter(fits)
  if (!candidates.length) return []

  const n = candidates.length
  const start = hash(seed) % n
  let stride = (hash(`${seed}/stride`) % (n - 1)) + 1
  while (gcd(stride, n) !== 1) stride++
  const picked: HighlightPhoto[] = []
  const seenAlbums = new Map<string, number>()
  for (let i = 0; i < n && picked.length < count; i++) {
    const photo = candidates[(start + i * stride) % n]
    // Spread across albums: at most two photos from any one album per page.
    const used = seenAlbums.get(photo.album) ?? 0
    if (used >= 2) continue
    seenAlbums.set(photo.album, used + 1)
    picked.push(photo)
  }
  return picked
}
