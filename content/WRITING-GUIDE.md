# Writing guide for 9thside content

This is the standard for every journal article and landing page on the site. It applies the
SEO, AEO (answer engines), GEO (AI search) and SXO (search experience) principles the studio
follows. The daily writer reads this file before writing.

## Who we are (the only facts you may state about the business)

- 9thside is the wedding and portrait photography studio of Nabeel Rushdi, based in Toronto.
- He has photographed weddings, couples and families across the Greater Toronto Area since 2016.
- Verified experience: weddings including nikkahs, mehndis and walimas, a Hindu temple wedding,
  engagement and proposal sessions, and family portraits.
- Photographs are delivered in a private online gallery. One wedding per day.
- Contact: the enquiry form at /contact, contact9thside@gmail.com, 647-993-4924.

Anything not on this list is unknown. Do not state it.

## Hard rules

1. Never invent facts: no statistics, prices, packages, turnaround times, awards, reviews,
   testimonials, client stories, or numbers of weddings photographed.
2. Never claim experience with a specific venue, city, community or tradition beyond the list above.
   Say what he offers and how he works, not what he has done.
3. Never name or describe a real client. Albums are referred to by initials only.
4. Traditions and customs: only widely known practices, hedged ("many families", "often").
5. Places: only well-known public places. Do not state permit rules or fees; say "check whether a
   permit is needed".
6. No health, legal or immigration advice.
7. If a fact would need a source and you cannot verify it, leave it out.

## How to write

- First person singular, warm and plain. Canadian spelling.
- No em dashes or en dashes. Use commas, periods or "and".
- Vary sentence length. Be specific. No filler openers.
- Banned phrases: "love story", "fairy tale", "special day", "big day", "memories that last a
  lifetime", "look no further", "in today's world", "whether you're", "capture the magic",
  "picture-perfect", "tie the knot".
- No keyword stuffing. Use the main phrase in the title, the answer and once or twice naturally.
- Write for someone planning an event who wants a useful answer in the first ten seconds.

## Structure of a journal article (one JSON file in content/journal/)

```json
{
  "slug": "kebab-case-matching-the-filename",
  "title": "Under 60 characters, the question or topic in plain words",
  "description": "110 to 155 characters summarising what the reader will learn",
  "date": "YYYY-MM-DD",
  "category": "Planning | Weddings | Engagements | Family | Locations | Behind the camera",
  "answer": "40 to 60 words that answer the title's question directly and completely. This is the block most likely to be quoted by search engines and AI assistants.",
  "blocks": [
    { "p": "Opening paragraph, 50 to 80 words." },
    { "h": "A subheading, ideally a question a reader would ask" },
    { "p": "A paragraph of 50 to 90 words." },
    { "list": ["Short, parallel items", "Four to seven of them"] },
    { "link": { "lead": "A sentence leading into the link:", "label": "Link text", "href": "/weddings" } }
  ],
  "faqs": [ { "q": "A real question", "a": "A 30 to 55 word answer" } ]
}
```

- 600 to 900 words in total. Four to six subheadings. At least one list.
- Exactly three `faqs`, different from the subheadings.
- Three to five `link` blocks to pages that exist on the site, including one to the most relevant
  parent page: /weddings, /services/<slug>, /photography/<slug>, /locations/<city>, /portfolio,
  /contact. Check the path exists before using it.
- Do not set `photo`; one is chosen automatically, so articles do not repeat images.
- Never write an article whose topic duplicates an existing one. Check content/journal/ first.

## Before saving, check

- The answer block stands on its own and is 40 to 60 words.
- Every factual statement is either general photography knowledge or on the facts list.
- No dashes, no banned phrases, no client names, no invented numbers.
- Every link path exists.
- `npm run build` passes.
