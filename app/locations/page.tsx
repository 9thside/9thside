import type { Metadata } from 'next'
import Link from 'next/link'
import { site } from '@/lib/site'
import { cities } from '@/lib/seo'
import { pickPhotos } from '@/lib/photos'
import { Photo } from '@/components/shared/Photo'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs } from '@/components/shared/JsonLd'

export const metadata: Metadata = {
  title: { absolute: `Areas Served: Photographer Across Toronto & the GTA | ${site.name}` },
  description:
    'Where 9thside photographs weddings, couples and families: Toronto, Mississauga, Brampton, Vaughan, Markham and across the Greater Toronto Area and beyond.',
  alternates: { canonical: '/locations' },
}

export default function LocationsIndex() {
  return (
    <>
      <JsonLd data={breadcrumbs(site.url, [['Home', '/'], ['Areas served', '/locations']])} />
      <PageHeader
        eyebrow="Areas served · Toronto & the Greater Toronto Area"
        title={
          <>
            Wherever <em>you are.</em>
          </>
        }
        intro="Based in Toronto, working across the GTA and beyond. Each place has its own guide to locations, light and seasons."
      />
      <section className="shell grid gap-x-8 gap-y-14 pb-24 sm:grid-cols-2 md:pb-36 lg:grid-cols-3">
        {cities.map((city, i) => {
          const [photo] = pickPhotos(`city/${city.slug}`, 1, { orientation: 'landscape' })
          return (
            <Reveal key={city.slug} delay={(i % 3) * 0.06}>
              <Link href={`/locations/${city.slug}`} className="group block">
                {photo && (
                  <div className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
                    <Photo
                      photo={photo}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <h2 className="mt-5 font-display text-2xl font-light uppercase tracking-[0.1em] transition-colors duration-500 group-hover:text-accent">
                  {city.name}
                </h2>
                <p className="eyebrow mt-2 text-ink/45">{city.region}</p>
              </Link>
            </Reveal>
          )
        })}
      </section>
      <InquiryBand />
    </>
  )
}
