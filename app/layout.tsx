import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { OfferBar } from '@/components/layout/OfferBar'
import { Footer } from '@/components/layout/Footer'
import { SmoothScroll } from '@/components/shared/SmoothScroll'
import { Intro } from '@/components/shared/Intro'
import { Tracking } from '@/components/shared/Tracking'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { site } from '@/lib/site'
import { highlights } from '@/lib/albums'
import { areasServed, servicePages } from '@/lib/services'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const title = `Toronto Wedding & Portrait Photographer | ${site.name}`
const ogImage = highlights.selected[0] ?? highlights.hero[0]

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: site.description,
    type: 'website',
    siteName: site.name,
    locale: 'en_CA',
    images: ogImage ? [{ url: ogImage.src, width: ogImage.width, height: ogImage.height }] : undefined,
  },
  twitter: { card: 'summary_large_image', title, description: site.description },
  verification: site.googleVerification ? { google: site.googleVerification } : undefined,
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1 } },
}

export const viewport: Viewport = { themeColor: '#fbfaf8' }

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${site.url}/#studio`,
    name: site.name,
    alternateName: `${site.name} Photography`,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: site.phoneHref,
    logo: `${site.url}/media/logo-black-full-trim.png`,
    image: ogImage ? `${site.url}${ogImage.src}` : undefined,
    founder: { '@type': 'Person', name: site.founder, jobTitle: 'Photographer' },
    address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressRegion: 'ON', addressCountry: 'CA' },
    areaServed: areasServed.map((name) => ({ '@type': 'City', name })),
    sameAs: site.instagram ? [`https://instagram.com/${site.instagram}`] : undefined,
    knowsAbout: [
      'Wedding photography',
      'South Asian wedding photography',
      'Nikkah photography',
      'Engagement photography',
      'Portrait photography',
      'Event photography',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Photography services',
      itemListElement: [
        { name: 'Wedding photography', url: `${site.url}/weddings` },
        ...servicePages.map((s) => ({ name: s.name, url: `${site.url}/services/${s.slug}` })),
      ].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: s.url } })),
    },
  },
  { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: 'en-CA' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${serif.variable} ${body.variable}`}>
      <body>
        <Intro>
          <SmoothScroll>
            <OfferBar />
            <Nav />
            <main style={{ paddingTop: 'var(--offer-h, 0px)' }}>{children}</main>
            <Footer />
          </SmoothScroll>
        </Intro>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Tracking />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
