import type { Metadata } from 'next'
import Link from 'next/link'
import { getAlbum } from '@/lib/albums'
import { posts } from '@/lib/journal'
import { site } from '@/lib/site'
import { Photo } from '@/components/shared/Photo'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs } from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: { absolute: `Wedding Photography Advice & Guides — Journal | ${site.name}` },
  description:
    'Practical wedding and engagement photography advice from a Toronto photographer: choosing a photographer, timelines, nikkah photography, what to wear and more.',
  alternates: { canonical: '/journal' },
}

export default function JournalPage() {
  return (
    <>
      <JsonLd data={breadcrumbs(site.url, [['Home', '/'], ['Journal', '/journal']])} />
      <PageHeader
        eyebrow="Journal · wedding photography advice"
        title={
          <>
            Notes from <em>behind the camera.</em>
          </>
        }
        intro="Practical advice for planning the photographs you will keep, from someone who is there on the day."
      />

      <section className="shell grid gap-x-10 gap-y-16 pb-24 md:grid-cols-2 md:pb-36">
        {posts.map((post, i) => {
          const album = getAlbum(post.album)
          return (
            <Reveal key={post.slug} delay={(i % 2) * 0.08}>
              <article>
                <Link href={`/journal/${post.slug}`} className="group block">
                  {album && (
                    <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
                      <Photo
                        photo={album.cover}
                        fill
                        sizes="(min-width: 768px) 48vw, 100vw"
                        className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <p className="eyebrow mt-6 text-accent">{post.category}</p>
                  <h2 className="mt-3 font-display text-3xl font-light leading-tight transition-colors duration-500 group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="prose-body mt-3 text-ink/60">{post.description}</p>
                </Link>
              </article>
            </Reveal>
          )
        })}
      </section>

      <InquiryBand />
    </>
  )
}
