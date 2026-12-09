import type { Metadata } from 'next'
import Link from 'next/link'
import { site } from '@/lib/site'
import { collections, earlyBird, money, offer, offerActive, sessions, showPrices } from '@/lib/pricing'
import { PageHeader } from '@/components/shared/PageHeader'
import { Reveal } from '@/components/shared/Reveal'
import { Faq } from '@/components/shared/Faq'
import { InquiryBand } from '@/components/shared/InquiryBand'
import { JsonLd, breadcrumbs, faqSchema } from '@/components/shared/JsonLd'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: { absolute: 'Wedding Photography Prices in Toronto | 9thside' },
  description: showPrices
    ? `Wedding photography collections in Toronto and the GTA from ${money(collections[0].from)}. Engagement, family and event sessions priced clearly. Now booking ${offer.season}.`
    : `Wedding photography collections in Toronto and the GTA, tailored to your day. Now booking ${offer.season}.`,
  alternates: { canonical: '/pricing' },
}

const faqs = [
  {
    q: 'Why are these starting prices?',
    a: 'Because no two weddings run the same way. The final figure depends on the hours of coverage, the number of events and venues, and travel outside the GTA. After a short conversation about your day you receive one exact quote, with nothing added later.',
  },
  {
    q: 'How does the early-bird rate work?',
    a: `Reserve a ${offer.season} wedding date with a signed agreement by ${offer.endsLabel} and ${offer.percent}% comes off your wedding collection. It applies to weddings taking place in ${offer.season} and cannot be combined with other offers.`,
  },
  {
    q: 'How do I reserve my date?',
    a: 'A signed agreement and a deposit hold your date, and the payment schedule is written into the agreement so there are no surprises. Until then the date stays open to other couples.',
  },
  {
    q: 'What if my wedding does not fit a collection?',
    a: 'Most do not fit perfectly, and that is fine. Shorter nikkahs, three-day celebrations and weddings split across cities are all quoted individually, using these collections as the starting point.',
  },
  {
    q: 'Are taxes included?',
    a: 'Prices are in Canadian dollars and applicable taxes are added on your quote.',
  },
]

export default function PricingPage() {
  const active = offerActive()
  return (
    <>
      <JsonLd data={[breadcrumbs(site.url, [['Home', ''], ['Pricing', '/pricing']]), faqSchema(faqs)]} />
      <PageHeader
        eyebrow="Wedding photography prices · Toronto & the GTA"
        title={
          <>
            Clear, <em>considered.</em>
          </>
        }
        intro="Three wedding collections as a starting point, each shaped around your day before you book. No hidden fees, and one exact quote after we speak."
      />

      {active && (
        <section className="shell pb-16 md:pb-20">
          <Reveal>
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 bg-night px-7 py-10 text-center text-cream md:px-14 md:py-12">
              <p className="eyebrow text-cream/60">Now accepting {offer.season} bookings</p>
              <p className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-light leading-tight">
                {offer.percent}% off wedding collections <em>reserved by {offer.endsLabel}.</em>
              </p>
              <p className="max-w-md text-sm leading-relaxed text-cream/65">
                The early-bird rate is for {offer.season} weddings. Popular summer and autumn dates are usually the first to go.
              </p>
              <Link href="/contact?type=Wedding" className="btn-light mt-2">
                Check your date
              </Link>
            </div>
          </Reveal>
        </section>
      )}

      {/* Wedding collections */}
      <section className="shell pb-24 md:pb-32">
        <Reveal className="border-b border-ink/15 pb-5">
          <h2 className="eyebrow text-accent">Wedding collections</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <article
                className={cn(
                  'flex h-full flex-col border p-8 md:p-10',
                  c.featured ? 'border-ink bg-paper-deep' : 'border-ink/15'
                )}
              >
                <p className="eyebrow h-4 text-accent">{c.featured ? 'Most chosen' : ''}</p>
                <h3 className="display mt-4 text-[2.5rem]">{c.name}</h3>
                <p className="mt-2 font-display text-xl font-light italic text-ink/60">{c.line}</p>
                <div className="mt-8 border-y border-ink/15 py-6">
                  {showPrices ? (
                    <>
                      <p className="eyebrow text-ink/50">From</p>
                      <p className="mt-2 font-display text-5xl font-light">
                        {active && <span className="mr-3 text-2xl text-ink/35 line-through">{money(c.from)}</span>}
                        {money(active ? earlyBird(c.from) : c.from)}
                      </p>
                      {active && (
                        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-accent">
                          {offer.season} early-bird rate
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="font-display text-2xl font-light italic text-ink/70">Pricing guide on request</p>
                  )}
                </div>
                <ul className="mt-6 flex-1">
                  {c.includes.map((item) => (
                    <li key={item} className="border-b border-ink/10 py-3.5 text-sm text-ink/75 last:border-b-0">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?type=Wedding&collection=${encodeURIComponent(c.name)}`}
                  className={cn('mt-8 w-full text-center', c.featured ? 'btn-dark' : 'btn-ghost-dark')}
                >
                  Enquire
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-ink/55">
          Prices in Canadian dollars, plus applicable taxes. Extra hours, extra events and wedding films can be added to
          any collection.
        </p>
      </section>

      {/* Sessions */}
      <section className="bg-paper-deep">
        <div className="shell grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Reveal>
            <h2 className="eyebrow text-accent">Sessions &amp; events</h2>
            <p className="display mt-6 text-[clamp(2rem,4vw,3.5rem)]">
              Beyond <em>the wedding.</em>
            </p>
            <p className="prose-body mt-6 max-w-sm text-ink/65">
              Every session includes help with location and timing, hand-edited photographs and a private online gallery.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="border-t border-ink/15">
              {sessions.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-6">
                  <div>
                    <p className="font-display text-2xl font-light md:text-3xl">{s.name}</p>
                    <p className="mt-1 text-sm text-ink/55">{s.detail}</p>
                  </div>
                  <p className="shrink-0 text-right text-sm text-ink/75">
                    {showPrices && s.from !== null ? (
                      <>
                        <span className="text-ink/50">from </span>
                        <span className="font-display text-2xl font-light text-ink">{money(s.from)}</span>
                        {s.unit && <span className="block text-xs text-ink/50">{s.unit}</span>}
                      </>
                    ) : (
                      'By quote'
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/services" className="link-line mt-10">
              See all services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Questions */}
      <section className="shell py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="eyebrow text-accent">Questions about pricing</h2>
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
        </Reveal>
      </section>

      <InquiryBand eyebrow="Your date" title={<>Ask for <em>an exact quote.</em></>} href="/contact?type=Wedding" />
    </>
  )
}
