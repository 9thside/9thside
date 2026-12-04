import type { Metadata } from 'next'
import { Suspense } from 'react'
import { site } from '@/lib/site'
import { EnquiryFlow } from '@/components/contact/EnquiryFlow'
import { HeroFade } from '@/components/home/HeroTitle'

export const metadata: Metadata = {
  title: 'Enquire',
  description: 'Check availability and enquire about wedding, portrait and event photography with 9thside in Toronto.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <section className="shell flex min-h-[100svh] flex-col pb-14 pt-32 md:pt-44">
      <HeroFade delay={0} className="text-center">
        <h1 className="eyebrow text-accent">Enquire about wedding &amp; portrait photography</h1>
        <p className="prose-body mx-auto mt-4 max-w-sm text-ink/55">A few short questions. It takes about a minute.</p>
      </HeroFade>

      <HeroFade delay={0.2} className="flex-1 pt-12 md:pt-16">
        <Suspense>
          <EnquiryFlow />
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
