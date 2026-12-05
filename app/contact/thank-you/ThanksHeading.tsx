'use client'

import { useSearchParams } from 'next/navigation'

/** "Thank you, Sam." using the first name passed from the enquiry flow, if there is one. */
export function ThanksHeading() {
  // Letters, spaces, hyphens and apostrophes only, and not too long.
  const raw = useSearchParams().get('name') ?? ''
  const name = /^[\p{L}][\p{L}\s'’-]{0,29}$/u.test(raw) ? raw : ''
  return (
    <>
      Thank you{name ? `, ${name}` : ''}. <em>I&rsquo;ll be in touch.</em>
    </>
  )
}
