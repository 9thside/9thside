// Journal articles. Each one answers a question couples actually search for,
// and links to the relevant service pages. Add a post by adding an entry here.

export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { link: { href: string; label: string; lead: string } }

export interface Post {
  slug: string
  title: string
  description: string
  /** ISO date the article was published. */
  date: string
  /** Album whose cover photograph illustrates the article. */
  album: string
  category: string
  blocks: Block[]
}

export const posts: Post[] = [
  {
    slug: 'how-to-choose-a-wedding-photographer-in-toronto',
    title: 'How to choose a wedding photographer in Toronto',
    description:
      'What to look for when choosing a wedding photographer in Toronto and the GTA: full galleries, light, how they handle family photos, and the questions worth asking.',
    date: '2026-12-04',
    album: 'm-r',
    category: 'Planning',
    blocks: [
      { p: 'There are hundreds of wedding photographers in Toronto and the GTA, and most of their websites look good. That is exactly the problem: a homepage shows the twenty best photographs somebody has ever taken. Your wedding will be photographed in whatever light, weather and timeline the day gives you. Here is how to tell who will handle that well.' },
      { h: 'Ask to see a complete wedding' },
      { p: 'A highlight reel tells you what a photographer can do on their best day. A full gallery tells you what you will actually receive. Look at how they handle the difficult parts: a dark hall, harsh midday sun, a crowded family photo, a ceremony where they could not move around.' },
      { h: 'Look at the light, not the location' },
      { p: 'Beautiful venues make beautiful backgrounds, but the thing that makes people look good is light. Notice whether skin tones look natural, whether faces are evenly lit, and whether the colours of outfits look true. This matters even more with richly coloured and embroidered clothing, where poor editing shows immediately.' },
      { h: 'Make sure they understand your kind of wedding' },
      { p: 'A nikkah, a mehndi, a church ceremony and a temple wedding all move differently. A photographer who has been through yours before knows where to stand, which moments happen only once, and which family photographs cannot be missed.' },
      { link: { href: '/services/south-asian-wedding-photography', label: 'South Asian & Muslim wedding photography', lead: 'If you are planning a multi-day celebration, read more about how I photograph them:' } },
      { h: 'Questions worth asking' },
      { list: [
        'Can we see two or three complete galleries from weddings like ours?',
        'How do you plan family and group photographs so they do not take over the day?',
        'How much time should we set aside for couple portraits, and when?',
        'How will we receive our photographs, and can family download them?',
        'What happens if it rains?',
      ] },
      { h: 'Meet them before you book' },
      { p: 'Your photographer is beside you for more of the day than almost anyone else. A short call or coffee tells you whether you will be comfortable with them in the room, and that comfort shows in the photographs more than any piece of equipment does.' },
      { link: { href: '/weddings', label: 'Wedding photography in Toronto', lead: 'See how I approach a wedding day:' } },
    ],
  },
  {
    slug: 'nikkah-photography-guide',
    title: 'Nikkah photography: the moments worth planning for',
    description:
      'A photographer’s guide to nikkah photography: the key moments, how to plan portraits around the ceremony, mosque guidelines and how to organise family photos.',
    date: '2026-12-04',
    album: 'n-h',
    category: 'Weddings',
    blocks: [
      { p: 'A nikkah is often short, and its most important moments happen once and quickly. A little planning makes the difference between a gallery that tells the whole story and one that missed the signing because nobody knew where the photographer was allowed to stand.' },
      { h: 'The moments that matter' },
      { list: [
        'Getting ready, and the details: outfits, jewellery, henna',
        'The arrival of each family',
        'The khutbah and the signing of the nikkah',
        'The moment the couple first see each other, and the veil being lifted where that is part of the ceremony',
        'The ring exchange and the dua',
        'Parents and grandparents watching — often the most emotional photographs of the day',
        'Family portraits immediately afterwards',
      ] },
      { h: 'Talk to the mosque first' },
      { p: 'Mosques differ on where a photographer may stand, whether flash is permitted and which areas are open to them. Asking a week before avoids a surprise on the day, and lets your photographer plan around it.' },
      { h: 'Plan the couple portraits separately' },
      { p: 'The ceremony space is rarely the best place for portraits. Setting aside thirty to forty-five minutes somewhere outdoors, before the ceremony or straight after, gives you the photographs you will frame. Overcast days are a gift for this: the light is soft and flattering all day.' },
      { h: 'Write the family list down' },
      { p: 'Group photographs go quickly when one person from each side has a written list and gathers people. Without one, they are the part of the day that runs long and leaves everyone tired.' },
      { link: { href: '/services/south-asian-wedding-photography', label: 'Nikkah, mehndi and walima photography', lead: 'More on how I cover every event as one story:' } },
      { link: { href: '/portfolio', label: 'Browse the portfolio', lead: 'See complete galleries:' } },
    ],
  },
  {
    slug: 'wedding-photography-timeline',
    title: 'How much time to leave for photos on your wedding day',
    description:
      'A realistic wedding photography timeline: how long to allow for getting ready, couple portraits, family photos and golden hour, and where days usually run late.',
    date: '2026-12-04',
    album: 'o-h',
    category: 'Planning',
    blocks: [
      { p: 'Most wedding days run late, and when they do, photography time is what gets squeezed. Building a little slack into the right places protects the photographs you care about most.' },
      { h: 'A realistic guide' },
      { list: [
        'Getting ready and details: 45 to 60 minutes',
        'First look, if you are having one: 15 minutes',
        'Couple portraits: 30 to 45 minutes',
        'Wedding party: 20 to 30 minutes',
        'Family photographs: about 3 minutes per grouping',
        'A second short session near sunset: 15 minutes',
      ] },
      { h: 'Where the time goes' },
      { p: 'Hair and makeup finishing late is the most common reason a day slips. The second is travel between locations, especially across the GTA on a weekend. Add fifteen minutes to both and you will rarely need it all.' },
      { h: 'Keep the family list short' },
      { p: 'Ten groupings is half an hour. Twenty-five is over an hour of standing in formal outfits. Decide which combinations you will actually print, and photograph the rest informally during the reception.' },
      { h: 'Use the light' },
      { p: 'If your ceremony is at midday, the sun will be overhead and harsh. A short portrait session in open shade then, and fifteen minutes in the hour before sunset, gives you two very different sets of photographs for very little time.' },
      { link: { href: '/weddings', label: 'Wedding photography', lead: 'I help every couple build their timeline. Here is what else is included:' } },
    ],
  },
  {
    slug: 'what-to-wear-engagement-shoot',
    title: 'What to wear for an engagement shoot',
    description:
      'What to wear for engagement photos: colours that photograph well, coordinating without matching, dressing for the location and season, and what to avoid.',
    date: '2026-12-04',
    album: 'h-a',
    category: 'Engagements',
    blocks: [
      { p: 'The outfits you choose shape an engagement session more than the location does. The aim is simple: you should look like yourselves on a good day, and nothing you are wearing should pull attention away from your faces.' },
      { h: 'Coordinate, do not match' },
      { p: 'Pick two or three colours that sit well together and build both outfits from them. Identical outfits tend to merge into one shape in photographs; complementary ones let each of you stand out.' },
      { h: 'Choose solid colours and texture' },
      { p: 'Solid colours, knits, linen and denim photograph well. Small busy patterns, large logos and neon shades draw the eye and can cast colour onto skin.' },
      { h: 'Dress for the place' },
      { p: 'Earth tones suit parks and trails. Sharper, darker outfits suit downtown streets and architecture. If you are bringing two looks, make one casual and one dressed up so the gallery has range.' },
      { h: 'Be comfortable' },
      { p: 'You will be walking, sitting and moving. Shoes you can walk in and clothes you are not adjusting every minute matter more than they sound, because discomfort shows.' },
      { h: 'A few practical things' },
      { list: [
        'Empty your pockets: phones and keys show',
        'Bring a layer in spring and fall; evenings cool quickly',
        'Iron or steam everything the night before',
        'If you wear glasses, bring them — you should look like you',
      ] },
      { link: { href: '/services/engagement-photography', label: 'Engagement & couples photography', lead: 'Planning a session in Toronto or the GTA?' } },
    ],
  },
  {
    slug: 'rain-on-your-wedding-day-photos',
    title: 'What happens to the photos if it rains on your wedding day',
    description:
      'Rain on your wedding day does not ruin the photographs. How overcast light, umbrellas and a flexible plan can produce some of the best images of the day.',
    date: '2026-12-04',
    album: 't-z',
    category: 'Weddings',
    blocks: [
      { p: 'Every couple with an outdoor plan in Ontario worries about rain. It is worth knowing that photographers often quietly hope for cloud, and that some of the photographs my couples love most were taken under an umbrella.' },
      { h: 'Overcast light is flattering light' },
      { p: 'Cloud turns the whole sky into a soft light source. There are no hard shadows under eyes, nobody is squinting, and colours — reds, golds and greens especially — come through deeper than they do in bright sun.' },
      { h: 'Bring good umbrellas' },
      { p: 'A plain black or clear umbrella looks elegant in photographs and gives you something to do together. Two is better than one. Avoid branded or brightly patterned ones if you can.' },
      { h: 'Have a covered option' },
      { p: 'A porch, a gazebo, a covered walkway or even a wide doorway gives you outdoor light without getting wet. When we plan your day I will look for one near your venue.' },
      { h: 'Stay flexible with timing' },
      { p: 'Rain usually comes in waves. If portraits are scheduled loosely, we can step out for ten minutes when it eases rather than losing the session altogether.' },
      { h: 'Embrace it' },
      { p: 'The couples who laugh about the weather get the best photographs of it. Nobody remembers a wedding as the one where it drizzled; they remember how the two of you were with each other.' },
      { link: { href: '/portfolio/t-z', label: 'See a rainy-day gallery', lead: 'A pre-shoot photographed in drizzle under a moody sky:' } },
      { link: { href: '/weddings', label: 'Wedding photography in Toronto', lead: 'More on how I plan a wedding day:' } },
    ],
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
