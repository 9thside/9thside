'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { site } from '@/lib/site'
import { reportContactClick, reportPageView } from '@/lib/track'

const { googleAdsId, ga4Id, metaPixelId } = site.tracking
const googleIds = [ga4Id, googleAdsId].filter(Boolean)

/** Loads the Google tag and Meta pixel when their IDs are set in lib/site.ts. Renders nothing otherwise. */
export function Tracking() {
  const pathname = usePathname()
  const first = useRef(true)

  // The tags count the first page themselves; later pages are reported here.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    reportPageView()
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null
      const href = link?.getAttribute('href') ?? ''
      if (href.startsWith('tel:')) reportContactClick('phone')
      else if (href.startsWith('mailto:')) reportContactClick('email')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      {googleIds.length > 0 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleIds[0]}`} strategy="afterInteractive" />
          <Script id="google-tag" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${googleIds.map((id) => `gtag('config', '${id}');`).join('\n')}`}
          </Script>
        </>
      )}
      {metaPixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
        </Script>
      )}
    </>
  )
}
