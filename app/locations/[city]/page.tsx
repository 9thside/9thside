import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { site } from '@/lib/site'
import { SEO_UPDATED, cities, getCity } from '@/lib/seo'
import { cityServices } from '@/lib/cityServices'
import { pickPhotos } from '@/lib/photos'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { Faq } from '@/components/shared/Faq'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { AnswerCapsule, AuthorNote, LeadPhoto, LinkList, PhotoRow, TextSection, personSchema } from '@/components/seo/blocks'
import { LocationList } from '@/components/seo/LocationList'

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false
export const generateStaticParams = () => cities.map((c) => ({ city: c.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city)
  if (!city) return {}
  return {
    title: { absolute: `Photographer in ${city.name}: Weddings & Portraits | ${site.name}` },
    description: city.answer.length > 158 ? `${city.answer.slice(0, 157).replace(/\s+\S*$/, '')}…` : city.answer,
    alternates: { canonical: `/locations/${city.slug}` },
  }
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export default async function CityPage({ params }: Props) {
  const city = getCity((await params).city)
  if (!city) notFound()
  const [lead] = pickPhotos(`city/${city.slug}`, 1, { orientation: 'landscape' })
  const row = pickPhotos(`city/${city.slug}/row`, 4, { orientation: 'portrait' })
  const nearby = city.nearby.map(getCity).filter((c) => c !== undefined)
  const url = `${site.url}/locations/${city.slug}`

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url,
            name: `Photographer in ${city.name}`,
            dateModified: SEO_UPDATED,
            author: personSchema,
            about: { '@type': 'City', name: city.name },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.answer-capsule'] },
          },
          faqSchema(city.faqs),
          breadcrumbs(site.url, [
            ['Home', '/'],
            ['Areas served', '/locations'],
            [city.name, `/locations/${city.slug}`],
          ]),
        ]}
      />
      <PageHeader
        eyebrow={`Wedding & portrait photographer in ${city.name} · ${city.region}`}
        title={
          <>
            Photography in <em>{city.name}.</em>
          </>
        }
      />
      <div className="answer-capsule">
        <AnswerCapsule>{city.answer}</AnswerCapsule>
      </div>
      <LeadPhoto photo={lead} />

      <section className="shell grid gap-x-16 gap-y-12 py-16 md:grid-cols-2 md:py-24">
        <TextSection heading={`${city.name} as a backdrop`}>
          <p>{city.intro}</p>
        </TextSection>
        <TextSection heading="Light and time of day">
          <p>{city.light}</p>
        </TextSection>
        <TextSection heading="Through the seasons">
          <p>{city.seasons}</p>
        </TextSection>
        <Reveal className="border-t border-ink/15 pt-6">
          <LinkList
            title={`Photography in ${city.name}`}
            links={cityServices.map((s) => ({ href: `/locations/${city.slug}/${s.slug}`, label: `${cap(s.noun)} in ${city.name}` }))}
          />
        </Reveal>
      </section>

      <LocationList city={city} heading={`Places for photographs in ${city.name}`} />
      <PhotoRow photos={row} />

      <section className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="eyebrow text-accent">Good to know</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
            {city.name}, <em>answered.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq items={city.faqs} />
        </Reveal>
      </section>

      <section className="shell grid gap-12 pb-20 md:grid-cols-2 md:gap-16">
        <LinkList title="Nearby" links={[...nearby.map((c) => ({ href: `/locations/${c.slug}`, label: `Photographer in ${c.name}` })), { href: '/locations', label: 'All areas served' }]} />
        <LinkList
          title="Explore"
          links={[
            { href: '/weddings', label: 'Wedding photography' },
            { href: '/photography', label: 'Every kind of photography' },
            { href: '/portfolio', label: 'Portfolio' },
          ]}
        />
      </section>

      <AuthorNote updated={SEO_UPDATED} />
      <InquiryBand />
    </>
  )
}
