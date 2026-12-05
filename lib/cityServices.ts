// The services offered in every city. Each city page (lib/seo.ts) is combined with
// each of these to make a page at /locations/<city>/<service>.

export interface CityService {
  slug: string
  /** "wedding photographer" */
  noun: string
  /** Heading shown large on the page. */
  heading: [plain: string, emphasis: string]
  /** Matches the `goodFor` values on city locations. Empty means any location. */
  locationKey: string
  /** Album categories the page's photographs come from. */
  categories: string[]
  enquiryType: string
  /** The site's main page for this kind of work. */
  parent: { href: string; label: string }
  answer: (city: string) => string
  approach: (city: string) => string
  tips: string[]
  faqs: (city: string) => { q: string; a: string }[]
}

export const cityServices: CityService[] = [
  {
    slug: 'wedding-photographer',
    noun: 'wedding photographer',
    heading: ['Your wedding,', 'beautifully kept.'],
    locationKey: 'wedding',
    categories: ['wedding'],
    enquiryType: 'Wedding',
    parent: { href: '/weddings', label: 'Wedding photography' },
    answer: (c) =>
      `9thside is the wedding photography studio of Nabeel Rushdi, based in Toronto and available for weddings in ${c}. I cover the full day, from getting ready to the send-off, plan outdoor portraits around the best light near your venue, and deliver every edited photograph in a private online gallery.`,
    approach: (c) =>
      `A wedding in ${c} gets the same approach as any other I photograph: a timeline built with you beforehand, light direction during portraits, and quiet observation for everything else. I look at your venue and the public spaces around it in advance, so on the day we already know where the portraits will happen and how long the walk is.`,
    tips: [
      'Set aside thirty to forty-five minutes for couple portraits, ideally before the ceremony or near sunset.',
      'Choose one portrait location close to the venue rather than two that need a drive between them.',
      'Give one person from each family a written list of the group photographs you want.',
      'Ask your venue where outdoor photographs are allowed and whether there is a covered spot for rain.',
    ],
    faqs: (c) => [
      {
        q: `Do you travel to ${c} for weddings?`,
        a: `Yes. I am based in Toronto and photograph weddings across the Greater Toronto Area, including ${c}. Travel within the GTA is part of how I normally work, and anything further is quoted clearly before you book.`,
      },
      {
        q: `How far ahead should we book a wedding photographer in ${c}?`,
        a: 'As soon as your date and venue are confirmed. I take one wedding per day, and weekend dates in spring, summer and early autumn are usually the first to go.',
      },
    ],
  },
  {
    slug: 'south-asian-wedding-photographer',
    noun: 'South Asian wedding photographer',
    heading: ['Every event,', 'one story.'],
    locationKey: 'wedding',
    categories: ['wedding'],
    enquiryType: 'Wedding',
    parent: { href: '/services/south-asian-wedding-photography', label: 'South Asian & Muslim wedding photography' },
    answer: (c) =>
      `Nabeel Rushdi of 9thside photographs South Asian and Muslim weddings in ${c}, including nikkahs, mehndis and walimas. Multi-day celebrations are photographed and edited as one story, with outdoor couple portraits planned before the hall and family photographs organised from a list agreed in advance.`,
    approach: (c) =>
      `Multi-day weddings in ${c} often move between a home, a mosque or temple, a banquet hall and somewhere outdoors for portraits. Before the first event I go through each day with you: what happens, in what order, who must be photographed together, and anything that should not be photographed. That conversation matters more than any piece of equipment.`,
    tips: [
      'Plan couple portraits outdoors before the main event, while outfits and makeup are fresh.',
      'Tell me which moments happen only once in your ceremony so I can be in position for them.',
      'Check any photography guidelines with the mosque, temple or gurdwara a week before.',
      'Keep the formal family list to the groupings you will print, and photograph the rest informally.',
    ],
    faqs: (c) => [
      {
        q: `Can you cover a nikkah, mehndi and walima in ${c} on different days?`,
        a: `Yes. I photograph multi-day weddings in ${c} and across the GTA as a single commission, so the whole gallery has a consistent look from the first event to the last.`,
      },
      {
        q: 'Where should we take portraits if the ceremony is in a hall?',
        a: 'Somewhere outdoors and close by. A park, garden or quiet street ten minutes from the hall gives far better light than the venue itself, and I suggest specific places once I know where you are getting married.',
      },
    ],
  },
  {
    slug: 'engagement-photographer',
    noun: 'engagement photographer',
    heading: ['Just the', 'two of you.'],
    locationKey: 'engagement',
    categories: ['couples', 'wedding'],
    enquiryType: 'Engagement',
    parent: { href: '/services/engagement-photography', label: 'Engagement & couples photography' },
    answer: (c) =>
      `9thside offers engagement photography in ${c} with Toronto photographer Nabeel Rushdi. Sessions last one to two hours, usually in the hour before sunset, at a location that suits you. I give light direction so you feel comfortable, and you receive the edited photographs in a private online gallery.`,
    approach: (c) =>
      `An engagement session in ${c} is mostly a walk with a camera nearby. I suggest a location that fits the look you want, give you something to do with your hands, and let conversation do the rest. It is also the easiest way to get used to being photographed before your wedding.`,
    tips: [
      'Book the hour before sunset; the light is softer and more flattering than at midday.',
      'Coordinate colours without matching exactly, and avoid large logos and busy patterns.',
      'Bring a second outfit if you want two different looks from one session.',
      'Pick a place that means something to you over a place that is simply popular.',
    ],
    faqs: (c) => [
      {
        q: `Where are good places for engagement photos in ${c}?`,
        a: `It depends on the look you want. The locations listed on this page cover the main options in ${c}, from waterfront and parkland to streets and historic buildings, and I can suggest which suits the season.`,
      },
      {
        q: 'How long does an engagement session take?',
        a: 'Most run between one and two hours. That is enough for one or two locations and a change of outfit without anyone feeling rushed.',
      },
    ],
  },
  {
    slug: 'proposal-photographer',
    noun: 'proposal photographer',
    heading: ['The moment,', 'unnoticed.'],
    locationKey: 'proposal',
    categories: ['couples', 'wedding'],
    enquiryType: 'Engagement',
    parent: { href: '/photography/proposal-photography', label: 'Proposal photography' },
    answer: (c) =>
      `Nabeel Rushdi of 9thside photographs surprise proposals in ${c}. We plan the exact spot, the time and where I will be standing, so your partner does not notice a photographer until afterwards. Once they have said yes, a short portrait session follows while the moment is still fresh.`,
    approach: (c) =>
      `A proposal in ${c} is planned backwards from the moment itself: where you will stop, which way you will face, where the light comes from and where I can stand without looking like I am waiting. You get a simple plan and a signal. Your partner sees someone with a camera, which nobody questions.`,
    tips: [
      'Choose a spot with a clear background and room for me to stand twenty or thirty metres away.',
      'Have a reason to be there that does not raise suspicion, such as a walk before dinner.',
      'Agree a signal with me, like adjusting your jacket, so I know it is about to happen.',
      'Kneel side-on to where I am standing so both of your faces are visible.',
    ],
    faqs: (c) => [
      {
        q: `How do you stay hidden during a proposal in ${c}?`,
        a: 'I arrive early, dress like anyone else out for a walk and use a longer lens from a distance. We agree the spot and a signal beforehand, so I am already in position when you arrive.',
      },
      {
        q: 'What if the weather is bad on the day?',
        a: 'We agree a backup time or a covered spot in advance. Overcast skies are not a problem and often give the most flattering light.',
      },
    ],
  },
  {
    slug: 'family-photographer',
    noun: 'family photographer',
    heading: ['People as they', 'actually are.'],
    locationKey: 'family',
    categories: ['portrait', 'couples'],
    enquiryType: 'Portraits',
    parent: { href: '/services/portrait-photography', label: 'Portrait & family photography' },
    answer: (c) =>
      `9thside offers family photography in ${c} with Toronto photographer Nabeel Rushdi. Sessions take place outdoors in a park or near your home, usually in the hour before sunset, and mix the portrait everyone wants for the wall with relaxed moments in between. Photographs are delivered in a private online gallery.`,
    approach: (c) =>
      `Family sessions in ${c} work best when children are allowed to move. I start with the group photograph while everyone is fresh, then let the session loosen: walking, playing, parents with each child, grandparents if they are there. The photographs people keep are usually from the second half.`,
    tips: [
      'Schedule around naps and meals; a rested, fed child matters more than perfect light.',
      'Dress everyone in colours that sit well together instead of identical outfits.',
      'Bring a snack and a favourite toy, and leave bribes for the very end.',
      'Choose a location with open shade and space for children to run.',
    ],
    faqs: (c) => [
      {
        q: `Where do family sessions in ${c} take place?`,
        a: `Usually at a park or green space in ${c}, or at your home. The locations on this page are good starting points, and I can recommend one that suits the ages of your children.`,
      },
      {
        q: 'Can grandparents and extended family join?',
        a: 'Yes. Tell me who is coming beforehand so I can plan the groupings and choose a location with somewhere to sit and easy access.',
      },
    ],
  },
  {
    slug: 'maternity-photographer',
    noun: 'maternity photographer',
    heading: ['Before', 'everything changes.'],
    locationKey: 'maternity',
    categories: ['portrait', 'couples'],
    enquiryType: 'Portraits',
    parent: { href: '/photography/maternity-photography', label: 'Maternity photography' },
    answer: (c) =>
      `Nabeel Rushdi of 9thside photographs maternity sessions in ${c}, outdoors or at home. Sessions are short and unhurried, planned for soft evening light, with simple direction and plenty of breaks. Partners and older children are welcome, and you receive the edited photographs in a private online gallery.`,
    approach: (c) =>
      `A maternity session in ${c} should be easy on you. I keep walking to a minimum, choose a location close to parking with somewhere to sit, and work in short stretches. Flowing fabric and soft evening light do most of the work; you only need to turn up.`,
    tips: [
      'Many people book between about twenty-eight and thirty-four weeks; choose what feels comfortable for you.',
      'Wear something fitted or flowing that shows your shape, in a solid colour.',
      'Pick a location with a short, flat walk from the car.',
      'Bring water and a layer; evenings cool down quickly outside summer.',
    ],
    faqs: (c) => [
      {
        q: `Can the session be at our home in ${c}?`,
        a: 'Yes. A room with a large window gives soft, flattering light, and being at home is often the most comfortable option late in pregnancy.',
      },
      {
        q: 'Can my partner and children be in the photographs?',
        a: 'Of course. I usually photograph you on your own first, then bring everyone in, so nobody is waiting around for long.',
      },
    ],
  },
  {
    slug: 'graduation-photographer',
    noun: 'graduation photographer',
    heading: ['Years of work,', 'one afternoon.'],
    locationKey: 'graduation',
    categories: ['portrait', 'couples'],
    enquiryType: 'Portraits',
    parent: { href: '/photography/graduation-photography', label: 'Graduation photography' },
    answer: (c) =>
      `9thside offers graduation photography in ${c} with Toronto photographer Nabeel Rushdi. Sessions take about an hour on campus or at a nearby landmark, on your own or with family and friends, and can be booked for a quieter day than convocation itself. Photographs arrive in a private online gallery.`,
    approach: (c) =>
      `Graduation portraits in ${c} are better on a quiet day than in the crowd after the ceremony. We pick two or three spots that meant something during your studies, photograph you in your gown and without it, then bring in the family who got you there.`,
    tips: [
      'Book a weekday before or after convocation for emptier backgrounds.',
      'Bring your gown, cap, hood and stole, and something to wear underneath that you like on its own.',
      'Steam the gown the night before; creases show in photographs.',
      'Tell me which buildings or spots matter to you so they are on the route.',
    ],
    faqs: (c) => [
      {
        q: `Can my family be in my graduation photos in ${c}?`,
        a: 'Yes. I usually photograph you alone first, then with parents, siblings and friends, so the family portraits are part of the same session.',
      },
      {
        q: 'Can friends share a graduation session?',
        a: 'Yes. Group sessions work well: individual portraits for each person, then photographs together. Let me know how many people are coming so I can plan the time.',
      },
    ],
  },
  {
    slug: 'headshot-photographer',
    noun: 'headshot photographer',
    heading: ['Look like you,', 'on a good day.'],
    locationKey: 'headshot',
    categories: ['portrait', 'couples'],
    enquiryType: 'Portraits',
    parent: { href: '/photography/professional-headshots', label: 'Professional headshots' },
    answer: (c) =>
      `Nabeel Rushdi of 9thside photographs professional headshots in ${c} for LinkedIn, company websites and personal brands. Sessions are short, on location or at your workplace, with direction on posture and expression so you look confident and approachable. You receive edited images sized for wherever they will be used.`,
    approach: (c) =>
      `A headshot in ${c} takes less time than most people expect. I talk you through posture and expression, show you the back of the camera as we go, and adjust until it looks like you on a good day. Outdoor locations give a softer, more modern look than a plain studio backdrop.`,
    tips: [
      'Wear what you would wear to meet an important client, in a solid colour.',
      'Bring one alternative top or jacket for a second look.',
      'Avoid a fresh haircut the day before; a few days earlier is better.',
      'Tell me where the images will be used so the crop and background suit it.',
    ],
    faqs: (c) => [
      {
        q: `Do you photograph team headshots at offices in ${c}?`,
        a: `Yes. I can come to your workplace in ${c} and photograph a team in one visit, keeping lighting and framing consistent so the images match on your website.`,
      },
      {
        q: 'How long does a headshot session take?',
        a: 'Individual sessions are short, and most of that time is spent getting you comfortable. Team sessions depend on the number of people and are planned in advance.',
      },
    ],
  },
  {
    slug: 'event-photographer',
    noun: 'event photographer',
    heading: ['The room,', 'the energy.'],
    locationKey: '',
    categories: ['wedding', 'couples', 'portrait'],
    enquiryType: 'Event',
    parent: { href: '/services/event-photography', label: 'Event photography' },
    answer: (c) =>
      `9thside provides event photography in ${c} with Toronto photographer Nabeel Rushdi: milestone birthdays, engagement parties, anniversaries, galas and corporate events. I work from a short list of people and moments agreed beforehand, photograph the room candidly, and can deliver a small set of selects quickly on request.`,
    approach: (c) =>
      `For an event in ${c} I arrive before the guests to photograph the room and the details while they are untouched, then stay close to the people the event is for. A short list agreed beforehand covers the photographs that must not be missed; everything else is candid.`,
    tips: [
      'Send a short list of the people and moments that matter most.',
      'Tell me the running order so I am in place for speeches, cake and entrances.',
      'Ask the venue about lighting; a slightly brighter room makes a real difference.',
      'If you need images for social media the next day, say so before the event.',
    ],
    faqs: (c) => [
      {
        q: `What kinds of events do you photograph in ${c}?`,
        a: 'Private celebrations such as birthdays, anniversaries and engagement parties, and professional events such as conferences, launches and galas.',
      },
      {
        q: 'Can you photograph a posed group as well as candids?',
        a: 'Yes. Tell me which groups you want, and I will find a moment and a spot with good light so it takes only a few minutes.',
      },
    ],
  },
]

export const getCityService = (slug: string) => cityServices.find((s) => s.slug === slug)
