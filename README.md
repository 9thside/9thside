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

## Search (SEO)

- **Service pages** live in `lib/services.ts`; each entry becomes a page at
  `/services/<slug>` with its own title, description, copy and questions.
- **Journal articles** live in `lib/journal.ts`; each entry becomes a page at
  `/journal/<slug>`. Add an entry to publish a new article.
- **Areas served** is one list in `lib/services.ts`, used on pages and in the
  business details search engines read.
- Titles should stay under about 60 characters and descriptions under 160.
- The sitemap at `/sitemap.xml` updates itself from the albums, services and
  articles.

## Enquiries

The Enquire page (`components/contact/EnquiryFlow.tsx`) asks one question at a
time and emails the answers to the address in `lib/site.ts` through
[FormSubmit](https://formsubmit.co), a free form-to-email service that needs no
account. The first enquiry ever sent triggers a one-time activation email to
that address; click the link in it and every later enquiry arrives normally.

If sending fails, the visitor is shown the email address and phone number, and
a button that opens a pre-filled email with their answers.

To change the questions, edit the `STEPS` list at the top of that file.
