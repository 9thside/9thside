import type { Metadata } from 'next'
import { Suspense } from 'react'
import { findPhoto, highlights } from '@/lib/albums'
import { cities } from '@/lib/seo'
import { site } from '@/lib/site'
import { EnquiryFlow } from '@/components/contact/EnquiryFlow'
import { HeroFade } from '@/components/home/HeroTitle'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Check availability and enquire about wedding, portrait and event photography with 9thside in Toronto.',
  alternates: { canonical: '/contact' },
}

// Places offered as the visitor types a location. Anything else can still be typed.
const EXTRA_PLACES = [
  'Downtown Toronto',
  'Thornhill',
  'Woodbridge',
  'Kleinburg',
  'Unionville',
  'Stouffville',
  'King City',
  'Georgetown',
  'Port Credit',
  'Niagara Falls',
  'Niagara-on-the-Lake',
  'Cambridge',
  'Barrie',
  'London',
  'Ottawa',
  'Outside Ontario',
  'Not decided yet',
]

export default function ContactPage() {
  const places = [
    ...cities.filter((c) => c.slug !== 'niagara').map((c) => `${c.name}, Ontario`),
    ...EXTRA_PLACES.map((p) => (/Ontario|decided/.test(p) ? p : `${p}, Ontario`)),
  ]
  // One tall, high-resolution photograph per question.
  const photos = [...highlights.hero, findPhoto('m-r/29.jpg'), findPhoto('m-r/15.jpg')].filter((p) => p !== undefined)

  return (
    <section className="shell flex min-h-[100svh] flex-col pb-14 pt-28 md:pt-36">
      <HeroFade delay={0}>
        <h1 className="eyebrow text-accent">Enquire about wedding &amp; portrait photography</h1>
        <p className="prose-body mt-3 text-ink/55">A few short questions. It takes about a minute.</p>
      </HeroFade>

      <HeroFade delay={0.2} className="flex-1 pt-10 md:pt-12">
        <Suspense>
          <EnquiryFlow photos={photos} places={places} />
        </Suspense>
      </HeroFade>

      <div className="mt-20">
        <div className="rule" />
        <p className="pt-8 text-center text-sm leading-loose text-ink/55">
          Prefer to talk? Call or text{' '}
          <a href={`tel:${site.phoneHref}`} className="text-ink underline-offset-4 hover:underline">
            {site.phone}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${site.email}`} className="text-ink underline-offset-4 hover:underline">
            {site.email}
          </a>
          {site.clientGalleries && (
            <>
              <span className="mx-3 text-ink/25">·</span>
              <a href={site.clientGalleries} target="_blank" rel="noopener noreferrer" className="text-ink underline-offset-4 hover:underline">
                Existing client gallery
              </a>
            </>
          )}
        </p>
      </div>
    </section>
  )
}
