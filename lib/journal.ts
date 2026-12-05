// Journal articles. Each article is one JSON file in content/journal/.
// To publish a new article, add a file there; nothing else needs registering.
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import type { HighlightPhoto } from './albums'
import { findPhoto } from './albums'
import { pickPhotos } from './photos'

export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { link: { href: string; label: string; lead: string } }

export interface Post {
  slug: string
  title: string
  description: string
  /** ISO date the article was published. */
  date: string
  category: string
  /** Optional 40-60 word direct answer shown at the top of the article. */
  answer?: string
  /** Optional lead photograph as "album-folder/filename"; one is chosen automatically if omitted. */
  photo?: string
  /** Optional questions and answers shown at the end. */
  faqs?: { q: string; a: string }[]
  blocks: Block[]
}

const dir = path.join(process.cwd(), 'content', 'journal')

export const posts: Post[] = readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')) as Post)
  // Newest first; ties in a stable alphabetical order.
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

/** The wide photograph that illustrates an article. */
export function postPhoto(post: Post): HighlightPhoto | undefined {
  return (post.photo && findPhoto(post.photo)) || pickPhotos(`journal/${post.slug}`, 1, { orientation: 'landscape' })[0]
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
