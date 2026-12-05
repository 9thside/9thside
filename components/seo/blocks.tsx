import Link from 'next/link'
import type { HighlightPhoto } from '@/lib/albums'
import { site } from '@/lib/site'
import { Photo } from '@/components/shared/Photo'
import { Reveal } from '@/components/shared/Reveal'

/** The direct answer at the top of a page: written to be quoted by search and AI assistants. */
export function AnswerCapsule({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <div className="mx-auto max-w-3xl border-y border-ink/15 py-8">
        <p className="eyebrow text-accent">In short</p>
        <p className="statement mt-4 text-[clamp(1.25rem,2.1vw,1.7rem)] leading-[1.45]">{children}</p>
      </div>
    </div>
  )
}

/** One wide photograph, framed. */
export function LeadPhoto({ photo, caption = 'From the portfolio' }: { photo?: HighlightPhoto; caption?: string }) {
  if (!photo) return null
  return (
    <figure className="shell pt-14 md:pt-20">
      <div className="relative mx-auto aspect-[3/2] max-w-5xl overflow-hidden bg-paper-deep">
        <Photo photo={photo} fill priority quality={85} sizes="(min-width: 1024px) 1024px, 100vw" />
      </div>
      <figcaption className="eyebrow mx-auto mt-3 max-w-5xl text-ink/40">{caption}</figcaption>
    </figure>
  )
}

/** A row of tall photographs linking to the albums they come from. */
export function PhotoRow({ photos, caption }: { photos: HighlightPhoto[]; caption?: string }) {
  if (!photos.length) return null
  return (
    <section className="shell py-16 md:py-24" aria-label="Photographs from the portfolio">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {photos.map((photo, i) => (
          <Reveal key={photo.src} delay={i * 0.06} className={i % 2 === 1 ? 'md:mt-12' : ''}>
            <Link href={photo.album ? `/portfolio/${photo.album}` : '/portfolio'} className="group relative block aspect-[4/5] overflow-hidden bg-paper-deep">
              <Photo
                photo={photo}
                fill
                sizes="(min-width: 768px) 24vw, 48vw"
                className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.04]"
              />
            </Link>
          </Reveal>
        ))}
      </div>
      {caption && <p className="eyebrow mt-4 text-ink/40">{caption}</p>}
    </section>
  )
}

/** Who wrote the page and when: a trust signal for readers and search engines. */
export function AuthorNote({ updated }: { updated: string }) {
  const date = new Date(`${updated}T12:00:00Z`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <div className="shell pb-20">
      <p className="mx-auto max-w-3xl border-t border-ink/15 pt-6 text-sm leading-relaxed text-ink/55">
        Written by{' '}
        <Link href="/about" className="text-ink underline decoration-accent underline-offset-4">
          {site.founder}
        </Link>
        , the photographer behind {site.name}, who has photographed weddings, couples and families across the Greater
        Toronto Area since 2016. Last updated {date}.
      </p>
    </div>
  )
}

/** A titled list of links, used for related pages. */
export function LinkList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  if (!links.length) return null
  return (
    <div>
      <h2 className="eyebrow border-b border-ink/15 pb-4 text-accent">{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-4">
              <span className="font-display text-xl font-light transition-colors duration-500 group-hover:text-accent">{l.label}</span>
              <span aria-hidden className="text-ink/35 transition-all duration-500 group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Body text section with a heading. */
export function TextSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Reveal className="border-t border-ink/15 pt-6">
      <h2 className="font-display text-3xl font-light">{heading}</h2>
      <div className="prose-body mt-4 space-y-4 text-ink/70">{children}</div>
    </Reveal>
  )
}

export const personSchema = {
  '@type': 'Person',
  name: site.founder,
  jobTitle: 'Photographer',
  url: `${site.url}/about`,
  worksFor: { '@id': `${site.url}/#studio` },
}
