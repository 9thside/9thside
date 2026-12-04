import type { Metadata } from 'next'
import { albums, albumCategories } from '@/lib/albums'
import { AlbumBrowser } from '@/components/portfolio/AlbumBrowser'
import { PageHeader } from '@/components/shared/PageHeader'
import { InquiryBand } from '@/components/shared/InquiryBand'

export const metadata: Metadata = {
  title: { absolute: 'Wedding Photography Portfolio — Toronto & the GTA | 9thside' },
  description:
    'Wedding, engagement and portrait photography portfolio by 9thside. Complete galleries from weddings and couples sessions across Toronto and the GTA.',
  alternates: { canonical: '/portfolio' },
}

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Wedding & portrait photography portfolio · Toronto"
        title={
          <>
            Selected <em>commissions.</em>
          </>
        }
        intro="Complete albums rather than a highlight reel — because a day is more than its ten best frames."
      />
      <section className="shell pb-28 md:pb-44">
        <AlbumBrowser albums={albums} categories={albumCategories()} />
      </section>
      <InquiryBand />
    </>
  )
}
