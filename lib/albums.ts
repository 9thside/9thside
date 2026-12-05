import data from './data/albums.generated.json'

export interface Photo {
  file: string
  src: string
  width: number
  height: number
  blur: string
  alt: string
}

export interface HighlightPhoto extends Photo {
  album: string
  albumTitle: string
}

export interface Album {
  slug: string
  title: string
  category: string
  categoryLabel: string
  location: string
  description: string
  cover: Photo
  hero: Photo
  featured: Photo[]
  /** The kinds of event the album shows, e.g. "nikkah" or "proposal". */
  shows?: string[]
  /** False for a folder of loose photographs that has no album page of its own. */
  listed?: boolean
  photos: Photo[]
}

/** Every folder of photographs, including ones without an album page. */
export const allAlbums = data.albums as Album[]
/** Albums shown in the portfolio. */
export const albums = allAlbums.filter((a) => a.listed !== false)
export const highlights = data.highlights as { hero: HighlightPhoto[]; selected: HighlightPhoto[] }

/** Looks up a photo by its "album-folder/filename" reference. */
export const findPhoto = (ref: string): HighlightPhoto | undefined => {
  const [slug, file] = ref.split('/')
  const album = allAlbums.find((a) => a.slug === slug)
  const photo = album?.photos.find((p) => p.file === file)
  return album && photo ? { ...photo, album: album.slug, albumTitle: album.title } : undefined
}

export const getAlbum = (slug: string) => albums.find((a) => a.slug === slug)

/** Categories that currently have at least one album, in display order. */
export const albumCategories = () => {
  const seen = new Map<string, string>()
  const weddingsFirst = [...albums].sort((a, b) => Number(b.category === 'wedding') - Number(a.category === 'wedding'))
  for (const a of weddingsFirst) seen.set(a.category, a.categoryLabel)
  return [...seen].map(([id, label]) => ({ id, label }))
}
