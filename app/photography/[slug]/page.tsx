import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { site } from '@/lib/site'
import { SEO_UPDATED, cities, getTopic, photoPlan, topics } from '@/lib/seo'
import { pickPhotos } from '@/lib/photos'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { Faq } from '@/components/shared/Faq'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { AnswerCapsule, AuthorNote, LeadPhoto, LinkList, PhotoRow, TextSection, personSchema } from '@/components/seo/blocks'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => topics.map((t) => ({ slug: t.slug }))

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopic((await params).slug)
  if (!topic) return {}
  // Named after the kind of photography (not "photographer") so it cannot collide with a city page's title.
  const title = `${topic.name} in Toronto & the GTA | ${site.name}`
  return {
    title: { absolute: title.length > 62 ? `${topic.name} in Toronto | ${site.name}` : title },
    description: topic.answer.length > 158 ? `${topic.answer.slice(0, 157).replace(/\s+\S*$/, '')}…` : topic.answer,
    alternates: { canonical: `/photography/${topic.slug}` },
    openGraph: { title: topic.name, description: topic.intro, url: `/photography/${topic.slug}` },
  }
}

export default async function TopicPage({ params }: Props) {
  const topic = getTopic((await params).slug)
  if (!topic) notFound()

  const plan = photoPlan(topic)
  const from = { categories: plan.categories, shows: plan.shows, strict: plan.strict }
  const [lead] = plan.lead ? pickPhotos(`${topic.slug}/lead`, 1, { ...from, orientation: 'landscape' }) : []
  const row = pickPhotos(`${topic.slug}/row`, 4, { ...from, orientation: 'portrait' })
  const related = topic.related.map(getTopic).filter((t) => t !== undefined)
  const wedding = topic.kind === 'community' || topic.group.startsWith('Wedding')
  const enquiryType = wedding ? 'Wedding' : topic.group.startsWith('Couples') ? 'Engagement' : topic.group.startsWith('Professional') ? 'Commercial' : 'Portraits'
  const url = `${site.url}/photography/${topic.slug}`

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: topic.name,
            serviceType: topic.name,
            description: topic.answer,
            url,
            provider: { '@id': `${site.url}/#studio` },
            areaServed: cities.map((c) => ({ '@type': 'City', name: c.name })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url,
            name: topic.name,
            dateModified: SEO_UPDATED,
            author: personSchema,
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.answer-capsule'] },
          },
          faqSchema(topic.faqs),
          breadcrumbs(site.url, [
            ['Home', '/'],
            ['Photography', '/photography'],
            [topic.name, `/photography/${topic.slug}`],
          ]),
        ]}
      />

      <PageHeader eyebrow={titleCase(topic.searchPhrase)} title={topic.name} />
      <div className="answer-capsule">
        <AnswerCapsule>{topic.answer}</AnswerCapsule>
      </div>
      <LeadPhoto photo={lead} caption={plan.caption} />

      <section className="shell py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="statement text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.5]">{topic.intro}</p>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-12 pb-8 md:grid-cols-2">
        {topic.sections.map((s) => (
          <TextSection key={s.heading} heading={s.heading}>
            <p>{s.body}</p>
          </TextSection>
        ))}
        {topic.moments && (
          <Reveal className="border-t border-ink/15 pt-6">
            <h2 className="font-display text-3xl font-light">The photographs that matter</h2>
            <ul className="mt-4">
              {topic.moments.map((m) => (
                <li key={m} className="border-b border-ink/10 py-3 text-[0.95rem] font-light text-ink/70">
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
        {topic.events && (
          <Reveal className="border-t border-ink/15 pt-6">
            <h2 className="font-display text-3xl font-light">Events I can cover</h2>
            <dl className="mt-4">
              {topic.events.map((e) => (
                <div key={e.name} className="border-b border-ink/10 py-3">
                  <dt className="font-display text-xl font-light">{e.name}</dt>
                  <dd className="mt-1 text-[0.95rem] font-light text-ink/65">{e.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </section>

      <PhotoRow photos={row} caption={plan.caption} />

      {topic.tips && (
        <section className="bg-paper-deep">
          <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="eyebrow text-accent">Planning notes</p>
              <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
                Before <em>the day.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ol>
                {topic.tips.map((tip, i) => (
                  <li key={tip} className="flex gap-6 border-b border-ink/15 py-5 first:border-t">
                    <span className="eyebrow pt-1.5 text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                    <span className="prose-body text-ink/75">{tip}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>
      )}

      <section className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="eyebrow text-accent">Good to know</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)]">
            Questions, <em>answered.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Faq items={topic.faqs} />
        </Reveal>
      </section>

      <section className="shell grid gap-12 pb-20 md:grid-cols-2 md:gap-16">
        <LinkList
          title="Related"
          links={[
            ...related.map((t) => ({ href: `/photography/${t.slug}`, label: t.name })),
            wedding
              ? { href: '/weddings', label: 'Wedding photography in Toronto' }
              : { href: '/services', label: 'All photography services' },
          ]}
        />
        <LinkList
          title="Where I work"
          links={[
            ...['toronto', 'mississauga', 'brampton', 'markham'].map((c) => {
              const city = cities.find((x) => x.slug === c)
              return { href: `/locations/${c}`, label: `Photographer in ${city?.name ?? c}` }
            }),
            { href: '/locations', label: 'All areas served' },
          ]}
        />
      </section>

      <AuthorNote updated={SEO_UPDATED} />
      <InquiryBand href={`/contact?type=${encodeURIComponent(enquiryType)}`} />
    </>
  )
}
