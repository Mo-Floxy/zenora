/**
 * PHASE 1 DEMO CONTENT — TEMPORARY FRONTEND FALLBACK.
 *
 * Everything in this file is sample content used only to design and test the
 * interface before the REST API exists. It is NOT the application's data
 * source: Phase 4 moves this content into the MySQL seed scripts and the UI
 * reads it through src/services/catalog.js. No live availability, pricing or
 * bookings are represented here.
 */

const photo = (id, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=85`

export const demoDestinations = [
  {
    slug: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    continent: 'Asia',
    category: 'Beach Escapes',
    price: 2480,
    duration: '7 nights',
    description:
      'Overwater villas, impossibly blue lagoons and sunsets that seem to linger forever.',
    image: photo('1514282401047-d79a71a590e8', 1200),
    tag: 'Island life',
  },
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    continent: 'Asia',
    category: 'Luxury Getaways',
    price: 1690,
    duration: '5 nights',
    description:
      'A skyline of ambition, where desert heritage and future-facing design meet.',
    image: photo('1512453979798-5ea266f8880c', 1200),
    tag: 'City of wonders',
  },
  {
    slug: 'paris',
    name: 'Paris',
    country: 'France',
    continent: 'Europe',
    category: 'Cultural Discoveries',
    price: 1180,
    duration: '4 nights',
    description:
      'Café mornings, museum afternoons and long evenings along the Seine.',
    image: photo('1502602898657-3e91760cbb34', 1200),
    tag: 'Timeless',
  },
  {
    slug: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    continent: 'Europe',
    category: 'Romantic Retreats',
    price: 1540,
    duration: '5 nights',
    description:
      'Whitewashed terraces above the caldera, painted in honey-gold light.',
    image: photo('1533105079780-92b9be482077', 1200),
    tag: 'Aegean beauty',
  },
  {
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    continent: 'Asia',
    category: 'Cultural Discoveries',
    price: 940,
    duration: '7 nights',
    description:
      'Temple mornings, emerald rice terraces and a beautifully slower rhythm.',
    image: photo('1537996194471-e657df975ab4', 1200),
    tag: 'Slow living',
  },
  {
    slug: 'switzerland',
    name: 'Switzerland',
    country: 'Switzerland',
    continent: 'Europe',
    category: 'Mountain Adventures',
    price: 1970,
    duration: '6 nights',
    description:
      'Alpine air, glassy lakes and rail journeys through postcard valleys.',
    image: photo('1530122037265-a5f1f91d3b99', 1200),
    tag: 'Alpine escape',
  },
  {
    slug: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    continent: 'Africa',
    category: 'Adventure Travel',
    price: 1320,
    duration: '6 nights',
    description:
      'Where two oceans meet beneath the watchful shadow of Table Mountain.',
    image: photo('1580060839134-75a5edca2e99', 1200),
    tag: 'Wild coastline',
  },
  {
    slug: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    continent: 'Asia',
    category: 'Cultural Discoveries',
    price: 1610,
    duration: '5 nights',
    description:
      'Neon nights, quiet shrines and a city that generously rewards curiosity.',
    image: photo('1540959733332-eab4deabeeaf', 1200),
    tag: 'Never dull',
  },
]

export const demoExperiences = [
  {
    slug: 'beach-escapes',
    title: 'Beach Escapes',
    subtitle: 'Turquoise horizons and barefoot days.',
    image: photo('1507525428034-b723cf961d3e', 1000),
    icon: 'Waves',
  },
  {
    slug: 'mountain-adventures',
    title: 'Mountain Adventures',
    subtitle: 'Above the clouds, closer to everything.',
    image: photo('1464822759023-fed622ff2c3b', 1000),
    icon: 'Mountain',
  },
  {
    slug: 'luxury-getaways',
    title: 'Luxury Getaways',
    subtitle: 'Considered indulgence in every detail.',
    image: photo('1566073771259-6a8506099945', 1000),
    icon: 'Gem',
  },
  {
    slug: 'cultural-discoveries',
    title: 'Cultural Discoveries',
    subtitle: 'Stories written in streets and shrines.',
    image: photo('1493976040374-85c8e12f0c0e', 1000),
    icon: 'Landmark',
  },
  {
    slug: 'romantic-retreats',
    title: 'Romantic Retreats',
    subtitle: 'For the two of you, and no one else.',
    image: photo('1516483638261-f4dbaf036963', 1000),
    icon: 'Heart',
  },
  {
    slug: 'adventure-travel',
    title: 'Adventure Travel',
    subtitle: 'Say yes to the unfamiliar.',
    image: photo('1500534314209-a25ddb2bd429', 1000),
    icon: 'Compass',
  },
]

export const demoStories = [
  {
    slug: 'the-quiet-art-of-travelling-slowly',
    category: 'Travel Guide',
    title: 'The quiet art of travelling slowly',
    excerpt:
      'Why the most memorable journeys leave room for doing beautifully nothing at all.',
    readTime: '8 min read',
    image: photo('1476514525535-07fb3b4ae5f1', 1200),
  },
  {
    slug: 'chasing-the-northern-lights',
    category: 'Journal',
    title: 'Chasing the northern lights, without the chase',
    excerpt:
      'A practical, unhurried guide to the skies that gave ZENORA its name.',
    readTime: '6 min read',
    image: photo('1531366936337-7c912a4589a7', 1200),
  },
  {
    slug: 'where-the-city-meets-the-sea',
    category: 'City Notes',
    title: 'Where the city meets the sea',
    excerpt:
      'Three coastal neighbourhoods worth slowing down for, from Lisbon to Cape Town.',
    readTime: '5 min read',
    image: photo('1499856871958-5b9627545d1a', 1200),
  },
]

/**
 * Extended, clearly-labelled sample copy for destination detail pages.
 * Merged onto the base destination records by the catalog service until the
 * Phase 4 API replaces both sources.
 */
export const destinationDetails = {
  maldives: {
    overview:
      'Twenty-six atolls spread across the Indian Ocean, each one a different shade of blue. Days here move to the rhythm of the tide: long swims, unhurried lunches and a sunset that feels like it was made for you.',
    highlights: [
      'Sleep above the lagoon in an overwater villa',
      'Snorkel reefs that glow with colour',
      'Dine on the sand beneath a sky full of stars',
    ],
    bestTime: 'November – April',
    gettingAround: 'Seaplane or speedboat transfer from Malé',
    gallery: [photo('1514282401047-d79a71a590e8', 1000), photo('1507525428034-b723cf961d3e', 1000), photo('1530053969600-caed2596d242', 1000)],
  },
  dubai: {
    overview:
      'A city that treats ambition as an art form. Desert dunes sit an hour from glass towers, and centuries-old souks share the skyline with museums designed for the next hundred years.',
    highlights: [
      'See the city from the Burj Khalifa at dusk',
      'Cross the desert in a 4x4 and watch the dunes turn gold',
      'Get lost in the old souk and its quiet courtyards',
    ],
    bestTime: 'November – March',
    gettingAround: 'Metro, taxi and walking in the older districts',
    gallery: [photo('1512453979798-5ea266f8880c', 1000), photo('1566073771259-6a8506099945', 1000), photo('1493976040374-85c8e12f0c0e', 1000)],
  },
  paris: {
    overview:
      'Paris rewards the unhurried. Morning coffee at a corner café, an afternoon that wanders between museums, then a walk along the Seine when the light turns soft and the city slows down.',
    highlights: [
      'Walk the Seine from Île Saint-Louis at sunset',
      'Spend a slow morning in the Louvre',
      'Find a neighbourhood bakery and stay loyal to it',
    ],
    bestTime: 'April – June, September – October',
    gettingAround: 'Metro, river boats and very good walking shoes',
    gallery: [photo('1502602898657-3e91760cbb34', 1000), photo('1499856871958-5b9627545d1a', 1000), photo('1516483638261-f4dbaf036963', 1000)],
  },
  santorini: {
    overview:
      'A volcanic caldera painted in white and blue, where terraces step down toward the Aegean. The famous sunsets are real — but the quiet lanes and the water below are the part you remember.',
    highlights: [
      'Watch the caldera from a terrace in Oia',
      'Swim in the warm, clear Aegean',
      'Taste the local volcanic wine at a cliffside vineyard',
    ],
    bestTime: 'May – October',
    gettingAround: 'Walking, local buses and boat trips',
    gallery: [photo('1533105079780-92b9be482077', 1000), photo('1507525428034-b723cf961d3e', 1000), photo('1530053969600-caed2596d242', 1000)],
  },
  bali: {
    overview:
      'Bali is more than a beach. Temple mornings, emerald rice terraces and a gentle island rhythm make it the place travellers return to when they want to feel slower and more awake.',
    highlights: [
      'Watch sunrise at a lakeside temple',
      'Walk the rice terraces near Ubud',
      'Take a boat to a nearby island for the day',
    ],
    bestTime: 'April – October',
    gettingAround: 'Private driver, scooter or local boat',
    gallery: [photo('1537996194471-e657df975ab4', 1000), photo('1493976040374-85c8e12f0c0e', 1000), photo('1500534314209-a25ddb2bd429', 1000)],
  },
  switzerland: {
    overview:
      'Alpine air, glassy lakes and trains that turn a journey into the highlight. Switzerland makes the difficult look effortless — every viewpoint feels only a short walk from the last.',
    highlights: [
      'Ride the mountain railways above the clouds',
      'Take a boat across a turquoise alpine lake',
      'Walk a ridge trail with a village waiting below',
    ],
    bestTime: 'June – September, December – March',
    gettingAround: 'Trains, cable cars and well-marked trails',
    gallery: [photo('1530122037265-a5f1f91d3b99', 1000), photo('1464822759023-fed622ff2c3b', 1000), photo('1476514525535-07fb3b4ae5f1', 1000)],
  },
  'cape-town': {
    overview:
      'Where two oceans meet beneath Table Mountain. Cape Town pairs wild coastline and world-class wine with neighbourhoods that reward curiosity and a little extra time.',
    highlights: [
      'Walk the plateau on top of Table Mountain',
      'Drive the coastal road past Chapman’s Peak',
      'Spend an afternoon in the Cape Winelands',
    ],
    bestTime: 'November – March',
    gettingAround: 'Car for the coastline, walking in the city',
    gallery: [photo('1580060839134-75a5edca2e99', 1000), photo('1500534314209-a25ddb2bd429', 1000), photo('1531366936337-7c912a4589a7', 1000)],
  },
  tokyo: {
    overview:
      'Neon crossings and quiet shrines, tiny restaurants and enormous ideas. Tokyo is a city that generously rewards curiosity — especially if you leave room to wander.',
    highlights: [
      'Explore a neighbourhood rather than a checklist',
      'Eat at a counter seat where the menu changes nightly',
      'Find a garden that feels a world away from the traffic',
    ],
    bestTime: 'March – May, October – November',
    gettingAround: 'Metro, trains and neighbourhood walking',
    gallery: [photo('1540959733332-eab4deabeeaf', 1000), photo('1493976040374-85c8e12f0c0e', 1000), photo('1512453979798-5ea266f8880c', 1000)],
  },
}

// Bundled with the site so the first screen never depends on a remote host.
export const heroImage = '/hero-background.jpg'
