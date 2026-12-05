import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, getPost, postPhoto, posts } from '@/lib/journal'
import { pickPhotos } from '@/lib/photos'
import { site } from '@/lib/site'
import { Photo } from '@/components/shared/Photo'
import { PageHeader } from '@/components/shared/PageHeader'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { Faq } from '@/components/shared/Faq'
import { AnswerCapsule, PhotoRow } from '@/components/seo/blocks'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const cover = postPhoto(post)
  return {
    title: { absolute: `${post.title} | ${site.name}` },
    description: post.description,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/journal/${post.slug}`,
      publishedTime: post.date,
      images: cover ? [{ url: cover.src, width: cover.width, height: cover.height }] : undefined,
    },
  }
}

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const cover = postPhoto(post)
  const row = pickPhotos(`journal/${post.slug}/row`, 4, { orientation: 'portrait' })
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.date,
            image: cover ? `${site.url}${cover.src}` : undefined,
            author: { '@type': 'Person', name: site.founder, url: `${site.url}/about` },
            publisher: { '@id': `${site.url}/#studio` },
            mainEntityOfPage: `${site.url}/journal/${post.slug}`,
          },
          ...(post.faqs?.length ? [faqSchema(post.faqs)] : []),
          breadcrumbs(site.url, [
            ['Home', '/'],
            ['Journal', '/journal'],
            [post.title, `/journal/${post.slug}`],
          ]),
        ]}
      />

      <article>
        <PageHeader eyebrow={post.category} title={post.title} intro={`By ${site.founder} · ${formatDate(post.date)}`} />

        {post.answer && (
          <div className="answer-capsule pb-14">
            <AnswerCapsule>{post.answer}</AnswerCapsule>
          </div>
        )}

        {cover && (
          <div className="shell">
            <div className="relative mx-auto aspect-[3/2] max-w-5xl overflow-hidden bg-paper-deep">
              <Photo photo={cover} fill priority quality={85} sizes="(min-width: 1024px) 1024px, 100vw" />
            </div>
          </div>
        )}

        <div className="shell py-16 md:py-24">
          <div className="mx-auto max-w-2xl">
            {post.blocks.map((block, i) => {
              if ('h' in block)
                return (
                  <h2 key={i} className="mt-14 font-display text-3xl font-light md:text-4xl">
                    {block.h}
                  </h2>
                )
              if ('p' in block)
                return (
                  <p key={i} className="mt-5 text-[1.05rem] font-light leading-[1.9] text-ink/75">
                    {block.p}
                  </p>
                )
              if ('list' in block)
                return (
                  <ul key={i} className="mt-6 border-t border-ink/15">
                    {block.list.map((item) => (
                      <li key={item} className="border-b border-ink/15 py-4 text-[1.02rem] font-light leading-relaxed text-ink/75">
                        {item}
                      </li>
                    ))}
                  </ul>
                )
              return (
                <p key={i} className="mt-8 text-[1.05rem] font-light leading-[1.9] text-ink/75">
                  {block.link.lead}{' '}
                  <Link href={block.link.href} className="text-ink underline decoration-accent underline-offset-4 hover:text-accent">
                    {block.link.label}
                  </Link>
                  .
                </p>
              )
            })}
          </div>
        </div>
        {post.faqs && post.faqs.length > 0 && (
          <div className="shell pb-16">
            <div className="mx-auto max-w-2xl">
              <h2 className="mb-6 font-display text-3xl font-light md:text-4xl">Common questions</h2>
              <Faq items={post.faqs} />
            </div>
          </div>
        )}
      </article>

      <PhotoRow photos={row} />

      <section className="shell pb-24 md:pb-32">
        <p className="eyebrow border-t border-ink/15 pt-8 text-accent">Keep reading</p>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {more.map((p) => (
            <li key={p.slug}>
              <Link href={`/journal/${p.slug}`} className="group block">
                <p className="eyebrow text-ink/45">{p.category}</p>
                <p className="mt-2 font-display text-2xl font-light leading-snug transition-colors duration-500 group-hover:text-accent">
                  {p.title}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <InquiryBand />
    </>
  )
}
