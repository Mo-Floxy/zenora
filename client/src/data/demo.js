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

// Bundled with the site so the first screen never depends on a remote host.
export const heroImage = '/hero-background.jpg'
