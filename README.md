# 9thside

The 9thside photography site — Next.js (App Router), Tailwind, deployed on Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Albums

Every folder in `public/photos/` is an album. It gets its own page at
`/portfolio/<folder-name>`, a card on the portfolio page, and shows up under its
category. There is nothing else to register.

### Add an album from a Pixieset export

1. In Pixieset, open the collection and use **Download → All photos** (originals or web size).
2. Unzip it, then run:

   ```bash
   npm run album -- "~/Downloads/Sara & Omar" --title "S & O" --category wedding
   ```

   This resizes every photo to 2400px, writes them to `public/photos/s-o/`
   and creates an `album.json` there.
3. Commit and push. Vercel rebuilds and the album is live.

Albums are titled with initials only ("S & O") and carry no dates, for client
privacy; the title also sets the web address, so keep names out of it.

Categories: `wedding`, `couples`, `portrait`, `event`, `commercial`, `real-estate`.

### album.json

```json
{
  "title": "S & O",
  "category": "wedding",
  "description": "A sentence or two shown at the top of the album.",
  "cover": "014.jpg",
  "hero": "032.jpg",
  "featured": ["032.jpg", "007.jpg", "051.jpg"],
  "hide": [],
  "order": 0
}
```

- `cover` — landscape photo used on cards and at the top of the album page.
- `hero` — portrait photo used where a tall crop is needed.
- `featured` — the album's best frames (used on the homepage feature).
- `hide` — files kept in the folder but left out of the gallery grid.
- `listed` — set to `false` for a folder of loose photographs that should be
  usable on the homepage and across the site but have no album page.
- `order` — lower numbers appear first in the portfolio (ties sort by title).

All fields are optional; sensible defaults are used when they are missing.

### Choosing the homepage highlights

Edit `content/highlights.json`:

- `heroWide` — the full-screen slideshow at the top of the homepage on
  computers. Wide photos, each written as `"album-folder/filename"`.
- `hero` — the same slideshow on phones. Tall (portrait) photos only.
- `albums` — the three album folders shown under "Selected commissions".
- `selected` — supporting photos used on the Weddings and About pages.

## Where things live

| What | Where |
| --- | --- |
| Email, Instagram handle, Pixieset link, service descriptions | `lib/site.ts` |
| Homepage highlight photos | `content/highlights.json` |
| Page copy | `app/**/page.tsx` |
| Colours and fonts | `tailwind.config.ts`, `app/globals.css`, `app/layout.tsx` |

`lib/data/albums.generated.json` is rebuilt automatically before `dev` and
`build` — do not edit it by hand.

## Search (SEO, AEO, GEO, SXO)

The site has about 330 pages. Most are generated from content files, so text is
edited in one place and every page that uses it updates.

| Pages | Address | Content lives in |
| --- | --- | --- |
| Main services (6) | `/services/<slug>` | `lib/services.ts` |
| Events and sessions (36) | `/photography/<slug>` | `content/seo/events-1.json`, `events-2.json` |
| Communities and traditions (16) | `/photography/<slug>` | `content/seo/communities.json` |
| Cities (24) | `/locations/<city>` | `content/seo/cities-1.json`, `cities-2.json` |
| Each service in each city (216) | `/locations/<city>/<service>` | the city files plus `lib/cityServices.ts` |
| Journal articles | `/journal/<slug>` | one file each in `content/journal/` |

- To remove a page, delete its entry (or file). To stop offering a service in
  every city, delete it from `lib/cityServices.ts`.
- Every generated page opens with a short "In short" answer, has questions and
  answers, names the author, and links to its parent pages.
- `content/WRITING-GUIDE.md` is the standard all content follows.
- **Photographs** are chosen automatically from the whole portfolio so pages do
  not repeat the same few. Each album's `shows` list in `album.json` (for
  example `nikkah`, `mehndi`, `proposal`) decides which pages may use it, so a
  page about one ceremony never shows another. Where no album matches, the page
  shows general work with a caption that says so.
- `/sitemap.xml` lists every page and updates itself. `/llms.txt` is the same
  guide in plain text for AI assistants.
- To verify the site with Google Search Console, paste the verification code
  into `googleVerification` in `lib/site.ts`.

### Daily articles

`content/journal-topics.md` is the backlog. A scheduled task takes the next
topic each day, writes it to `content/journal/` following the writing guide,
and ticks it off.

## Tracking (Google Ads, Analytics, Meta)

Paste the IDs into `tracking` in `lib/site.ts`. An empty ID switches that tool
off, and with all of them empty the site loads no tracking scripts.

| Setting | What it turns on |
| --- | --- |
| `googleAdsId` | Google Ads tag on every page |
| `googleAdsLeadLabel` | Reports a completed enquiry to Google Ads as a conversion |
| `ga4Id` | Google Analytics 4, with `generate_lead`, `phone_click` and `email_click` events |
| `metaPixelId` | Meta pixel: page views, `Lead` on a completed enquiry, `Contact` on phone or email taps |

A completed enquiry is reported once, from `/contact/thank-you`. Refreshing
that page or opening it directly reports nothing.

**Meta Conversions API** (server-side copy of the Lead event) also needs an
access token. In Vercel, open the project's Settings, then Environment
Variables, add `META_CAPI_TOKEN` with the token from Meta Events Manager, and
redeploy. Never put the token in the code. Without it, the pixel still works.

## Enquiries

The Enquire page (`components/contact/EnquiryFlow.tsx`) asks one question at a
time and emails the answers to the address in `lib/site.ts` through
[FormSubmit](https://formsubmit.co), a free form-to-email service that needs no
account. The first enquiry ever sent triggers a one-time activation email to
that address; click the link in it and every later enquiry arrives normally.

If sending fails, the visitor is shown the email address and phone number, and
a button that opens a pre-filled email with their answers.

To change the questions, edit the `STEPS` list at the top of that file.

After a successful send the visitor lands on `/contact/thank-you`, a page of
its own so advertising and analytics tools can count completed enquiries. It is
hidden from search results. Location suggestions come from the list in
`app/contact/page.tsx`; the calendar is `components/contact/DatePicker.tsx`.

## Prices and the 2027 banner

Everything lives in `lib/pricing.ts`:

- `collections` and `sessions` hold the starting prices shown on `/pricing`.
- `showPrices = false` hides every dollar figure and shows "pricing guide on request" instead.
- `offer` controls the strip at the top of every page and the early-bird rate (`percent`, `endsAt`). It removes itself after the end date; set `enabled: false` to remove it sooner.
