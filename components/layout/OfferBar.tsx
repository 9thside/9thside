'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { offer, offerActive, showPrices } from '@/lib/pricing'

const KEY = '9thside-offer-closed'

/**
 * The announcement strip above the navigation. It sets --offer-h so the fixed
 * navigation and the page both move down by its height while it is showing.
 */
export function OfferBar() {
  const pathname = usePathname()
  const [closed, setClosed] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) setClosed(true)
    } catch {}
  }, [])

  // Kept off the enquiry flow so nothing competes with the questions.
  if (!offerActive() || closed || pathname.startsWith('/contact')) return null

  const close = () => {
    setClosed(true)
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {}
  }

  return (
    <>
      <style>{':root{--offer-h:2.75rem}'}</style>
      <div className="fixed inset-x-0 top-0 z-[60] flex h-11 items-center justify-center bg-night px-11 text-cream">
        <Link href="/pricing" className="group flex items-center gap-3 text-center text-[0.7rem] uppercase tracking-[0.18em] md:text-xs">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-accent sm:block" aria-hidden />
          <span>
            <span className="lg:hidden">
              Now booking {offer.season} · {offer.percent}% off to {offer.endsShort}
            </span>
            <span className="hidden lg:inline">
              Now accepting {offer.season} bookings
              <span className="mx-3 text-cream/40">·</span>
              Early-bird: {offer.percent}% off wedding collections reserved by {offer.endsLabel}
            </span>
          </span>
          <span className="hidden border-b border-cream/50 pb-px transition-colors duration-300 group-hover:border-cream lg:inline">
            {showPrices ? 'See pricing' : 'Details'}
          </span>
        </Link>
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
          className="absolute right-1 top-0 flex h-11 w-11 items-center justify-center text-lg text-cream/60 transition-colors hover:text-cream"
        >
          ×
        </button>
      </div>
    </>
  )
}
