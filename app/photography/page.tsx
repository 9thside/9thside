import type { Metadata } from 'next'
import Link from 'next/link'
import { site } from '@/lib/site'
import { topicGroups } from '@/lib/seo'
import { servicePages } from '@/lib/services'
import { pickPhotos } from '@/lib/photos'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs } from '@/components/shared/JsonLd'
import { LeadPhoto } from '@/components/seo/blocks'

export const metadata: Metadata = {
  title: { absolute: `Every Kind of Photography I Offer in Toronto | ${site.name}` },
  description:
    'A guide to the photography 9thside offers in Toronto and the GTA: wedding events and traditions, couples sessions, family milestones, and professional work.',
  alternates: { canonical: '/photography' },
}

export default function PhotographyIndex() {
  const groups = topicGroups()
  const [lead] = pickPhotos('photography-index', 1, { orientation: 'landscape' })
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs(site.url, [['Home', '/'], ['Photography', '/photography']]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Photography offered by 9thside',
            itemListElement: groups
              .flatMap((g) => g.items)
              .map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${site.url}/photography/${t.slug}` })),
          },
        ]}
      />
      <PageHeader
        eyebrow="Photography in Toronto & the GTA"
        title={
          <>
            Whatever you are <em>planning.</em>
          </>
        }
        intro="Every event, tradition and kind of session I photograph, each with its own guide to what matters and how to plan for it."
      />
      <LeadPhoto photo={lead} />

      <div className="shell space-y-20 py-20 md:py-28">
        {groups.map((group) => (
          <section key={group.name}>
            <Reveal>
              <h2 className="eyebrow border-b border-ink/15 pb-5 text-accent">{group.name}</h2>
            </Reveal>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((t) => (
                <li key={t.slug}>
                  <Link href={`/photography/${t.slug}`} className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-5 sm:mr-8">
                    <span className="font-display text-xl font-light transition-colors duration-500 group-hover:text-accent">{t.name}</span>
                    <span aria-hidden className="text-ink/35 transition-all duration-500 group-hover:translate-x-1 group-hover:text-accent">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2 className="eyebrow border-b border-ink/15 pb-5 text-accent">Main services</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
            {[{ slug: '', name: 'Wedding photography', href: '/weddings' }, ...servicePages.map((s) => ({ ...s, href: `/services/${s.slug}` }))].map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group flex items-baseline justify-between gap-6 border-b border-ink/15 py-5 sm:mr-8">
                  <span className="font-display text-xl font-light transition-colors duration-500 group-hover:text-accent">{s.name}</span>
                  <span aria-hidden className="text-ink/35">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <InquiryBand />
    </>
  )
}
