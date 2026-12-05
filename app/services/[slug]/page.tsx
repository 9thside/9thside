import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { albums } from '@/lib/albums'
import { site } from '@/lib/site'
import { areasServed, getServicePage, servicePages } from '@/lib/services'
import { AlbumCard } from '@/components/portfolio/AlbumCard'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { Faq } from '@/components/shared/Faq'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { PhotoRow } from '@/components/seo/blocks'
import { pickPhotos } from '@/lib/photos'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => servicePages.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getServicePage((await params).slug)
  if (!page) return {}
  return {
    title: { absolute: `${page.metaTitle} | ${site.name}` },
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url: `/services/${page.slug}` },
  }
}

export default async function ServiceLandingPage({ params }: Props) {
  const page = getServicePage((await params).slug)
  if (!page) notFound()

  const work = albums.filter((a) => a.category === page.category).slice(0, 4)
  const others = servicePages.filter((s) => s.slug !== page.slug)
  const row = pickPhotos(`service/${page.slug}`, 4, { categories: page.category ? [page.category] : undefined, orientation: 'portrait' })

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: page.name,
            serviceType: page.name,
            description: page.metaDescription,
            url: `${site.url}/services/${page.slug}`,
            provider: { '@id': `${site.url}/#studio` },
            areaServed: areasServed.map((name) => ({ '@type': 'City', name })),
          },
          faqSchema(page.faqs),
          breadcrumbs(site.url, [
            ['Home', '/'],
            ['Services', '/services'],
            [page.name, `/services/${page.slug}`],
          ]),
        ]}
      />

      <PageHeader
        eyebrow={page.eyebrow}
        title={
          <>
            {page.heading[0]} <em>{page.heading[1]}</em>
          </>
        }
        intro={page.intro}
      />

      <section className="shell grid gap-x-16 gap-y-12 pb-24 md:grid-cols-2 md:pb-36">
        {page.sections.map((s, i) => (
          <Reveal key={s.heading} delay={(i % 2) * 0.08} className="border-t border-ink/15 pt-6">
            <h2 className="font-display text-3xl font-light">{s.heading}</h2>
            <p className="prose-body mt-4 text-ink/65">{s.body}</p>
          </Reveal>
        ))}
      </section>

      <PhotoRow photos={row} />

      <section className="bg-paper-deep">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow text-accent">What is included</p>
            <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
              Considered from <em>start to finish.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul>
              {page.includes.map((item) => (
                <li key={item} className="border-b border-ink/15 py-5 font-display text-2xl font-light first:border-t">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {work.length > 0 && (
        <section className="shell py-24 md:py-36">
          <Reveal className="flex items-end justify-between border-b border-ink/15 pb-5">
            <h2 className="eyebrow text-accent">Recent {page.name.toLowerCase()}</h2>
            <Link href="/portfolio" className="eyebrow text-ink/60 transition-colors duration-500 hover:text-accent">
              Full portfolio
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12">
            {work.map((album, i) => (
              <Reveal key={album.slug} delay={(i % 2) * 0.1}>
                <AlbumCard album={album} sizes="(min-width: 768px) 48vw, 100vw" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <section className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="eyebrow text-accent">Good to know</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
            Questions, <em>answered.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq items={page.faqs} />
        </Reveal>
      </section>

      <section className="shell pb-24 md:pb-32">
        <Reveal className="border-t border-ink/15 pt-8">
          <p className="eyebrow text-accent">Areas served</p>
          <p className="prose-body mt-4 max-w-3xl text-ink/65">{areasServed.join(' · ')} and the wider Greater Toronto Area.</p>
          <p className="eyebrow mt-10 text-accent">More from the studio</p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link href="/weddings" className="link-line">
                Wedding photography
              </Link>
            </li>
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-line">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <InquiryBand href={`/contact?type=${encodeURIComponent(page.enquiryType)}`} />
    </>
  )
}
