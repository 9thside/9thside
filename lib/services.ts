// One landing page per kind of photography, each written to answer a specific search.
// Shown at /services/<slug>. Edit the copy here.

export interface ServicePage {
  slug: string
  /** Album category whose work is shown on the page (see album.json). */
  category?: string
  /** Value passed to the enquiry flow so the right option is pre-selected. */
  enquiryType: string
  name: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: [plain: string, emphasis: string]
  intro: string
  sections: { heading: string; body: string }[]
  includes: string[]
  faqs: { q: string; a: string }[]
}

export const areasServed = [
  'Toronto',
  'Mississauga',
  'Brampton',
  'Vaughan',
  'Markham',
  'Scarborough',
  'Etobicoke',
  'North York',
  'Oakville',
  'Milton',
  'Burlington',
  'Richmond Hill',
  'Ajax',
  'Pickering',
  'Hamilton',
]

export const servicePages: ServicePage[] = [
  {
    slug: 'south-asian-wedding-photography',
    category: 'wedding',
    enquiryType: 'Wedding',
    name: 'South Asian wedding photography',
    metaTitle: 'South Asian & Muslim Wedding Photographer Toronto',
    metaDescription:
      'South Asian and Muslim wedding photography in Toronto and the GTA: nikkah, mehndi, walima and multi-day celebrations photographed with care for the traditions that matter.',
    eyebrow: 'South Asian & Muslim wedding photographer · Toronto & the GTA',
    heading: ['Every event,', 'one story.'],
    intro:
      'Nikkahs, mehndis, walimas, temple ceremonies and the days in between. I photograph South Asian weddings across Toronto and the GTA as one continuous story, with a consistent look from the first event to the last.',
    sections: [
      {
        heading: 'Nikkah photography',
        body: 'The signing, the first look across the partition, the veil being lifted, the ring exchange, the dua. A nikkah moves quickly and many of its moments happen once, so I plan positions with your families and the imam beforehand and stay unobtrusive during the ceremony itself.',
      },
      {
        heading: 'Mehndi and pre-wedding events',
        body: 'Colour, music and family at their most relaxed. I look for the details — henna being applied, hands, jewellery, the outfits you chose months ago — alongside the laughter in the room.',
      },
      {
        heading: 'Walima and reception portraits',
        body: 'The strongest couple portraits usually come from thirty quiet minutes outdoors before the hall. I help you build that time into the day so you are not pulled away from your guests later.',
      },
      {
        heading: 'Respect for how your family does things',
        body: 'Every family observes these traditions a little differently. Before the wedding we talk through what will happen, who must be photographed with whom, and anything that should not be photographed at all.',
      },
    ],
    includes: [
      'Coverage across multiple days and events',
      'Outdoor couple portraits before the ceremony or reception',
      'Family and group photographs planned in advance',
      'Detail photographs of outfits, henna and jewellery',
      'Private online gallery for family here and abroad',
    ],
    faqs: [
      {
        q: 'Do you photograph nikkah ceremonies in mosques?',
        a: 'Yes. I photograph nikkahs in mosques, halls and at home. I check any photography guidelines with the mosque beforehand and work quietly during the ceremony.',
      },
      {
        q: 'Can you cover a wedding that runs over several days?',
        a: 'Yes. Many of the weddings I photograph include a mehndi, a nikkah and a walima on different days. They are photographed and edited as one story so the whole gallery feels consistent.',
      },
      {
        q: 'When should we do our couple portraits?',
        a: 'Usually before the main event, outdoors, while outfits and makeup are fresh. Setting aside about thirty to forty-five minutes makes the biggest difference to the final gallery.',
      },
      {
        q: 'Do you travel outside Toronto?',
        a: 'Yes. I photograph weddings across the GTA, including Mississauga, Brampton, Vaughan, Markham and Scarborough, and travel further on request.',
      },
    ],
  },
  {
    slug: 'engagement-photography',
    category: 'couples',
    enquiryType: 'Engagement',
    name: 'Engagement & couples photography',
    metaTitle: 'Engagement & Proposal Photographer in Toronto',
    metaDescription:
      'Engagement, couples and surprise proposal photography in Toronto and the GTA. Relaxed sessions in a place that means something to you, photographed naturally.',
    eyebrow: 'Engagement & couples photographer · Toronto & the GTA',
    heading: ['Just the', 'two of you.'],
    intro:
      'An hour or two somewhere that means something to you. Engagement sessions, anniversary portraits and surprise proposals across Toronto and the GTA, photographed so you look like yourselves.',
    sections: [
      {
        heading: 'Engagement sessions',
        body: 'A relaxed walk through a park, the waterfront or downtown with a little direction and a lot of room to be yourselves. It is also the best way to get comfortable in front of the camera before your wedding.',
      },
      {
        heading: 'Surprise proposals',
        body: 'I help you plan the spot, the timing and where I will be hidden, then photograph the moment itself and a short portrait session straight afterwards while the adrenaline is still there.',
      },
      {
        heading: 'Choosing a location and time',
        body: 'Light matters more than the location. The hour before sunset gives the softest, most flattering light, and I will suggest places that suit the look you want and the time of year.',
      },
    ],
    includes: [
      'Help choosing a location and outfits',
      'Golden-hour scheduling',
      'Proposal planning and discreet coverage',
      'Images sized for save-the-dates and social media',
      'Private online gallery',
    ],
    faqs: [
      {
        q: 'How long is an engagement session?',
        a: 'Most sessions run one to two hours, which is enough time for a couple of locations or outfits without feeling rushed.',
      },
      {
        q: 'What should we wear?',
        a: 'Something you feel good in that suits the location. Solid, complementary colours photograph better than busy patterns or large logos, and it helps to bring a second outfit.',
      },
      {
        q: 'How do you stay hidden for a proposal?',
        a: 'We agree on the exact spot and time in advance, and I arrive early and position myself like any other person with a camera. You will know where I am; your partner will not.',
      },
    ],
  },
  {
    slug: 'portrait-photography',
    category: 'portrait',
    enquiryType: 'Portraits',
    name: 'Portrait & family photography',
    metaTitle: 'Family & Portrait Photographer in Toronto',
    metaDescription:
      'Family portraits, graduation photos, headshots and personal branding photography in Toronto and the GTA. Natural light, relaxed sessions, on location or in studio.',
    eyebrow: 'Portrait & family photographer · Toronto & the GTA',
    heading: ['People as they', 'actually are.'],
    intro:
      'Family portraits, graduation photographs, headshots and personal branding sessions across Toronto and the GTA. Natural light where possible, shaped light where needed, and enough time that nobody feels rushed.',
    sections: [
      {
        heading: 'Family portraits',
        body: 'Outdoor family sessions that leave room for children to be children. I mix the photograph everyone wants for the wall with the smaller moments in between.',
      },
      {
        heading: 'Graduation photographs',
        body: 'Portraits on campus or somewhere that marked those years, on your own or with the family who got you there.',
      },
      {
        heading: 'Headshots and personal branding',
        body: 'Clean, current portraits for LinkedIn, a website or press. We talk about where the images will be used so the framing and style fit.',
      },
    ],
    includes: [
      'Individual, couple and family sessions',
      'Graduation portraits',
      'Headshots and personal branding',
      'On location or in studio',
      'Private online gallery',
    ],
    faqs: [
      {
        q: 'When is the best time for outdoor family photos?',
        a: 'The hour before sunset gives the most flattering light. With young children, a morning session an hour or so after sunrise often works better for their mood.',
      },
      {
        q: 'Where do portrait sessions take place?',
        a: 'Anywhere that suits you: a park, your home, a campus or a studio. I can suggest locations around Toronto and the GTA for the season.',
      },
      {
        q: 'How do we receive the photographs?',
        a: 'In a private online gallery where you can download the edited images in full resolution and share them with family.',
      },
    ],
  },
  {
    slug: 'event-photography',
    category: 'event',
    enquiryType: 'Event',
    name: 'Event photography',
    metaTitle: 'Event Photographer in Toronto & the GTA',
    metaDescription:
      'Event photography in Toronto and the GTA: milestone birthdays, engagement parties, galas, corporate events and brand activations, covered candidly and delivered quickly.',
    eyebrow: 'Event photographer · Toronto & the GTA',
    heading: ['The room,', 'the energy.'],
    intro:
      'Milestone birthdays, engagement parties, galas, corporate events and brand activations across Toronto and the GTA. Candid coverage of the people in the room and the work that went into it.',
    sections: [
      {
        heading: 'Private celebrations',
        body: 'Birthdays, anniversaries, engagement parties and family gatherings, photographed so the people who were there recognise how it felt.',
      },
      {
        heading: 'Corporate events and galas',
        body: 'Speakers, stage moments, guests and sponsors, covered with a shot list agreed in advance so nothing important is missed.',
      },
      {
        heading: 'Details and venue',
        body: 'Decor, table settings and signage photographed before guests arrive, for the hosts, planners and vendors who created them.',
      },
    ],
    includes: [
      'Candid and group coverage',
      'Speaker and stage photography',
      'Venue and detail photographs',
      'Fast-turnaround selects on request',
      'Private online gallery',
    ],
    faqs: [
      {
        q: 'Can you work from a shot list?',
        a: 'Yes. For corporate events especially, a short list of people and moments agreed beforehand makes sure the important photographs are covered.',
      },
      {
        q: 'How quickly can we have the photographs?',
        a: 'A small set of selects can be turned around quickly on request for social media or press, with the full gallery following.',
      },
    ],
  },
  {
    slug: 'commercial-photography',
    category: 'commercial',
    enquiryType: 'Commercial',
    name: 'Commercial & brand photography',
    metaTitle: 'Commercial & Brand Photographer in Toronto',
    metaDescription:
      'Commercial and brand photography in Toronto: team portraits, product and lifestyle images, and campaign photography with full commercial usage rights.',
    eyebrow: 'Commercial & brand photographer · Toronto',
    heading: ['Images that', 'work hard.'],
    intro:
      'Photography for founders, teams and products in Toronto: a consistent library of images for your website, your social channels and your campaigns, with full commercial usage.',
    sections: [
      {
        heading: 'Brand and team photography',
        body: 'Portraits of the people behind the business and photographs of them at work, in a style that matches the brand.',
      },
      {
        heading: 'Product and lifestyle',
        body: 'Clean product photographs and images of the product in use, planned around where they will appear.',
      },
      {
        heading: 'Planned around a brief',
        body: 'We start from what the images need to do and where they will live, then build a shot list so the day is efficient and nothing is left out.',
      },
    ],
    includes: ['Brand and team photography', 'Product and lifestyle images', 'Campaign and editorial', 'Commercial usage rights', 'Private online gallery'],
    faqs: [
      {
        q: 'Can we use the images in advertising?',
        a: 'Yes. Commercial work includes usage rights for digital and print. Any wider licensing needs are agreed upfront.',
      },
      {
        q: 'Do you shoot on location?',
        a: 'Yes, at your office, shop or site, or in a studio when the brief calls for it.',
      },
    ],
  },
  {
    slug: 'real-estate-photography',
    category: 'real-estate',
    enquiryType: 'Real estate',
    name: 'Real estate photography',
    metaTitle: 'Real Estate Photographer in Toronto & the GTA',
    metaDescription:
      'Real estate and interior photography in Toronto and the GTA for listings, developers and designers. Clean lines, true colour and light that sells the room.',
    eyebrow: 'Real estate photographer · Toronto & the GTA',
    heading: ['Spaces at', 'their best.'],
    intro:
      'Interior and exterior photography for listings, developers and designers across Toronto and the GTA. Straight lines, true colour, and light that shows the room the way it feels in person.',
    sections: [
      {
        heading: 'Listing photography',
        body: 'A complete set of interiors and exteriors, composed to show the layout and flow of the home and delivered ready to upload.',
      },
      {
        heading: 'Interiors for designers and builders',
        body: 'Slower, more considered photographs of finished spaces for portfolios, websites and award submissions.',
      },
      {
        heading: 'Twilight and exterior',
        body: 'Exterior photographs at dusk, when interior lights and the evening sky balance, for listings that need to stand out.',
      },
    ],
    includes: ['Interiors and exteriors', 'Listing-ready delivery', 'Twilight photography', 'Video walkthroughs on request'],
    faqs: [
      {
        q: 'How should we prepare a home for photographs?',
        a: 'Clear surfaces, open blinds, turn on every light and remove cars from the driveway. A tidy, well-lit home photographs far better than any editing can fix.',
      },
      {
        q: 'Which areas do you cover?',
        a: 'Toronto and the surrounding GTA, including Mississauga, Brampton, Vaughan and Markham.',
      },
    ],
  },
]

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug)
