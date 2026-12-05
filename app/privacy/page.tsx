import type { Metadata } from 'next'
import { site } from '@/lib/site'
import { PageHeader } from '@/components/shared/PageHeader'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How 9thside handles enquiry details, photographs and website analytics.',
  alternates: { canonical: '/privacy' },
}

const sections = [
  {
    heading: 'When you send an enquiry',
    body: [
      'The answers you give in the enquiry form (your name, email address, phone number if you add one, and the details of what you are planning) are emailed to me so I can reply. The form is delivered by FormSubmit, a form-to-email service.',
      'I use those details only to respond to you and, if you book, to plan and deliver your photography. I do not add you to a mailing list or sell or share your details for marketing.',
    ],
  },
  {
    heading: 'Analytics and advertising',
    body: [
      'This site uses Vercel Analytics to count visits without identifying you. It may also use Google Analytics, Google Ads and the Meta pixel to understand which pages and adverts lead to enquiries. These tools set cookies and collect information such as your approximate location, device and the pages you view.',
      'When you complete an enquiry, the fact that an enquiry was made may be reported to Google and Meta so I can measure my advertising. If your email address or phone number is included in that report, it is sent in hashed (scrambled) form so the original cannot be read.',
      'You can limit this by using your browser’s privacy settings or a content blocker, and through the ad settings in your Google and Meta accounts.',
    ],
  },
  {
    heading: 'Photographs',
    body: [
      'Photographs on this site are shown by initials only, without client names or dates. If you appear in a photograph here and would like it removed, contact me and I will take it down.',
    ],
  },
  {
    heading: 'Your choices',
    body: [`To see, correct or delete the details I hold about you, email ${site.email} or call ${site.phone}.`],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="How your details are handled." />
      <section className="shell pb-24 md:pb-32">
        <div className="mx-auto max-w-2xl">
          {sections.map((s) => (
            <div key={s.heading} className="border-t border-ink/15 py-10">
              <h2 className="font-display text-3xl font-light">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="prose-body mt-4 text-ink/70">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="border-t border-ink/15 pt-6 text-sm text-ink/50">
            {site.name} · {site.founder} · {site.location}
          </p>
        </div>
      </section>
    </>
  )
}
