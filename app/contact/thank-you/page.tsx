import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import { albums, findPhoto } from '@/lib/albums'
import { posts } from '@/lib/journal'
import { site } from '@/lib/site'
import { Photo } from '@/components/shared/Photo'
import { ThanksHeading } from './ThanksHeading'
import { ReportLead } from './ReportLead'

export const metadata: Metadata = {
  title: 'Enquiry received',
  description: 'Your enquiry has been received.',
  alternates: { canonical: '/contact/thank-you' },
  // A confirmation page has no place in search results.
  robots: { index: false, follow: true },
}

const next = [
  { n: '01', title: 'I read it myself', body: 'Your enquiry comes straight to me, not to an assistant or a queue.' },
  { n: '02', title: 'You hear back', body: 'I reply personally, usually within a day or two, by email or phone.' },
  { n: '03', title: 'We talk it through', body: 'A short call to hear what you are planning and answer your questions.' },
]

export default function ThankYouPage() {
  const backdrop = findPhoto('m-r/30.jpg') ?? albums[0]?.cover
  const featured = albums.slice(0, 3)

  return (
    <>
      <ReportLead />
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-night text-cream">
        {backdrop && <Photo photo={backdrop} fill priority quality={85} sizes="100vw" className="kenburns" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
        <div className="shell relative pb-14 pt-40 md:pb-20">
          <p className="eyebrow text-cream/80">Enquiry received</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.6rem,6.2vw,5.75rem)]">
            <Suspense fallback={<>Thank you. <em>I&rsquo;ll be in touch.</em></>}>
              <ThanksHeading />
            </Suspense>
          </h1>
          <p className="prose-body mt-6 max-w-md text-cream/85">
            Your enquiry is with me now. There is nothing else you need to do.
          </p>
        </div>
      </section>

      <section className="shell py-20 md:py-28">
        <h2 className="eyebrow border-b border-ink/15 pb-5 text-accent">What happens next</h2>
        <ol className="grid gap-x-10 md:grid-cols-3">
          {next.map((step) => (
            <li key={step.n} className="border-b border-ink/15 py-8 md:border-b-0">
              <p className="eyebrow text-ink/40">{step.n}</p>
              <h3 className="mt-4 font-display text-3xl font-light">{step.title}</h3>
              <p className="prose-body mt-3 text-ink/65">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="prose-body mt-10 text-ink/60">
          In a hurry? Call or text{' '}
          <a href={`tel:${site.phoneHref}`} className="text-ink underline decoration-accent underline-offset-4">
            {site.phone}
          </a>
          .
        </p>
      </section>

      <section className="shell pb-24 md:pb-32">
        <div className="flex items-end justify-between border-b border-ink/15 pb-5">
          <h2 className="eyebrow text-accent">While you wait</h2>
          <Link href="/portfolio" className="eyebrow text-ink/60 transition-colors duration-500 hover:text-accent">
            Full portfolio
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {featured.map((album) => (
            <Link key={album.slug} href={`/portfolio/${album.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                <Photo
                  photo={album.hero}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="transition-transform duration-[1600ms] ease-expo group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-5 font-display text-2xl font-light uppercase tracking-[0.1em] transition-colors duration-500 group-hover:text-accent">
                {album.title}
              </p>
            </Link>
          ))}
        </div>
        {posts[0] && (
          <p className="prose-body mt-14 text-ink/60">
            Or read{' '}
            <Link href={`/journal/${posts[0].slug}`} className="text-ink underline decoration-accent underline-offset-4">
              {posts[0].title}
            </Link>{' '}
            in the journal.
          </p>
        )}
      </section>
    </>
  )
}
