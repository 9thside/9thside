import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { site } from '@/lib/site'
import { SEO_UPDATED, cities, getCity } from '@/lib/seo'
import { cityServices, getCityService } from '@/lib/cityServices'
import { pickPhotos } from '@/lib/photos'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { Faq } from '@/components/shared/Faq'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { AnswerCapsule, AuthorNote, LeadPhoto, LinkList, PhotoRow, TextSection, personSchema } from '@/components/seo/blocks'
import { LocationList } from '@/components/seo/LocationList'

type Props = { params: Promise<{ city: string; service: string }> }

export const dynamicParams = false
export const generateStaticParams = () =>
  cities.flatMap((c) => cityServices.map((s) => ({ city: c.slug, service: s.slug })))

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params
  const city = getCity(citySlug)
  const service = getCityService(serviceSlug)
  if (!city || !service) return {}
  const answer = service.answer(city.name)
  return {
    title: { absolute: `${cap(service.noun)} in ${city.name} | ${site.name}` },
    description: answer.length > 158 ? `${answer.slice(0, 157).replace(/\s+\S*$/, '')}…` : answer,
    alternates: { canonical: `/locations/${city.slug}/${service.slug}` },
  }
}

export default async function CityServicePage({ params }: Props) {
  const { city: citySlug, service: serviceSlug } = await params
  const city = getCity(citySlug)
  const service = getCityService(serviceSlug)
  if (!city || !service) notFound()

  const seed = `${city.slug}/${service.slug}`
  const [lead] = pickPhotos(`${seed}/lead`, 1, { categories: service.categories, orientation: 'landscape', strict: true })
  const row = pickPhotos(`${seed}/row`, 4, { categories: service.categories, orientation: 'portrait', strict: true })
  // The city's own questions usually cover "where"; skip the service's generic version of it.
  const cityAsksWhere = city.faqs.some((f) => /^where/i.test(f.q))
  const faqs = [...service.faqs(city.name).filter((f) => !(cityAsksWhere && /^where are good places/i.test(f.q))), ...city.faqs]
  const nearby = city.nearby.map(getCity).filter((c) => c !== undefined)
  const path = `/locations/${city.slug}/${service.slug}`
  const what = service.noun.replace(/ photographer$/, '')

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `${cap(service.noun)} in ${city.name}`,
            serviceType: `${cap(what)} photography`,
            description: service.answer(city.name),
            url: `${site.url}${path}`,
            provider: { '@id': `${site.url}/#studio` },
            areaServed: { '@type': 'City', name: city.name },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url: `${site.url}${path}`,
            name: `${cap(service.noun)} in ${city.name}`,
            dateModified: SEO_UPDATED,
            author: personSchema,
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.answer-capsule'] },
          },
          faqSchema(faqs),
          breadcrumbs(site.url, [
            ['Home', '/'],
            ['Areas served', '/locations'],
            [city.name, `/locations/${city.slug}`],
            [cap(service.noun), path],
          ]),
        ]}
      />
      <PageHeader
        eyebrow={`${cap(service.noun)} in ${city.name} · ${city.region}`}
        title={
          <>
            {service.heading[0]} <em>{service.heading[1]}</em>
          </>
        }
      />
      <div className="answer-capsule">
        <AnswerCapsule>{service.answer(city.name)}</AnswerCapsule>
      </div>
      <LeadPhoto photo={lead} />

      <section className="shell grid gap-x-16 gap-y-12 py-16 md:grid-cols-2 md:py-24">
        <TextSection heading={`How I work in ${city.name}`}>
          <p>{service.approach(city.name)}</p>
        </TextSection>
        <TextSection heading={`${city.name} as a backdrop`}>
          <p>{city.intro}</p>
        </TextSection>
        <TextSection heading="Light and time of day">
          <p>{city.light}</p>
        </TextSection>
        <TextSection heading="Through the seasons">
          <p>{city.seasons}</p>
        </TextSection>
      </section>

      <LocationList
        city={city}
        goodFor={service.locationKey || undefined}
        heading={service.locationKey ? `Where to take ${what} photographs in ${city.name}` : `Portrait spots near venues in ${city.name}`}
      />
      <PhotoRow photos={row} />

      <section className="shell grid gap-12 py-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="eyebrow text-accent">Planning notes</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
            Before <em>the day.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ol>
            {service.tips.map((tip, i) => (
              <li key={tip} className="flex gap-6 border-b border-ink/15 py-5 first:border-t">
                <span className="eyebrow pt-1.5 text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="prose-body text-ink/75">{tip}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="eyebrow text-accent">Good to know</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
            Questions, <em>answered.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <section className="shell grid gap-12 pb-20 md:grid-cols-3 md:gap-12">
        <LinkList
          title={`More in ${city.name}`}
          links={[
            ...cityServices.filter((s) => s.slug !== service.slug).slice(0, 5).map((s) => ({ href: `/locations/${city.slug}/${s.slug}`, label: cap(s.noun) })),
            { href: `/locations/${city.slug}`, label: `All photography in ${city.name}` },
          ]}
        />
        <LinkList title="Nearby" links={nearby.map((c) => ({ href: `/locations/${c.slug}/${service.slug}`, label: `${cap(service.noun)} in ${c.name}` }))} />
        <LinkList title="Learn more" links={[service.parent, { href: '/portfolio', label: 'Portfolio' }, { href: '/journal', label: 'Planning advice' }]} />
      </section>

      <AuthorNote updated={SEO_UPDATED} />
      <InquiryBand href={`/contact?type=${encodeURIComponent(service.enquiryType)}`} />
    </>
  )
}
