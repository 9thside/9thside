import Link from 'next/link'
import { Reveal } from './Reveal'
import { site } from '@/lib/site'
import { offer, offerActive } from '@/lib/pricing'

interface InquiryBandProps {
  eyebrow?: string
  title?: React.ReactNode
  href?: string
}

export function InquiryBand({
  eyebrow = 'Enquiries',
  title = (
    <>
      Reserve <em>your date.</em>
    </>
  ),
  href = '/contact',
}: InquiryBandProps) {
  return (
    <section>
      <div className="rule" />
      <div className="shell py-24 text-center md:py-36">
        <Reveal>
          <p className="eyebrow text-accent">{eyebrow}</p>
          <h2 className="display mx-auto mt-7 max-w-3xl text-[clamp(2.5rem,6vw,5.25rem)]">{title}</h2>
          <p className="prose-body mx-auto mt-7 max-w-sm text-ink/60">
            A limited number of commissions are accepted each season. Every enquiry receives a personal reply.
          </p>
          {offerActive() && (
            <p className="mx-auto mt-5 max-w-sm text-xs uppercase leading-relaxed tracking-[0.16em] text-accent">
              Now booking {offer.season} · {offer.percent}% off wedding collections reserved by {offer.endsLabel}
            </p>
          )}
          <div className="mt-10 flex flex-col items-center gap-6">
            <Link href={href} className="btn-dark">
              Enquire
            </Link>
            <p className="text-sm text-ink/55">
              <a href={`mailto:${site.email}`} className="transition-colors duration-500 hover:text-accent">
                {site.email}
              </a>
              <span className="mx-3 text-ink/25">·</span>
              <a href={`tel:${site.phoneHref}`} className="transition-colors duration-500 hover:text-accent">
                {site.phone}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
