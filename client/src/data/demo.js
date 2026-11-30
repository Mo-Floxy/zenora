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

/**
 * PHASE 3 SAMPLE STAYS — TEMPORARY FRONTEND FALLBACK.
 *
 * These properties are demo records for designing discovery and detail screens.
 * They are not live inventory. Phase 4 replaces this source with the REST API.
 */
export const demoHotels = [
  {
    slug: 'soneva-jani',
    name: 'Soneva Jani',
    destination: 'Maldives',
    destinationSlug: 'maldives',
    country: 'Maldives',
    type: 'Overwater Retreat',
    price: 1650,
    rating: 4.9,
    reviews: 482,
    capacity: 2,
    image: photo('1514282401047-d79a71a590e8', 1200),
    tag: 'Lagoon living',
    amenities: ['Private pool', 'Breakfast included', 'Airport transfer', 'Spa'],
    description: 'A private overwater world above a lagoon that changes colour with the light.',
  },
  {
    slug: 'burj-al-arab-suite',
    name: 'Burj Al Arab Suite',
    destination: 'Dubai',
    destinationSlug: 'dubai',
    country: 'United Arab Emirates',
    type: 'Luxury Hotel',
    price: 2100,
    rating: 4.8,
    reviews: 613,
    capacity: 2,
    image: photo('1566073771259-6a8506099945', 1200),
    tag: 'Iconic skyline',
    amenities: ['Private pool', 'Breakfast included', 'Spa', 'Free Wi-Fi'],
    description: 'A grand suite where the city unfolds below and every detail feels considered.',
  },
  {
    slug: 'maison-saint-germain',
    name: 'Maison Saint-Germain',
    destination: 'Paris',
    destinationSlug: 'paris',
    country: 'France',
    type: 'Boutique Hotel',
    price: 680,
    rating: 4.7,
    reviews: 298,
    capacity: 2,
    image: photo('1502602898657-3e91760cbb34', 1200),
    tag: 'Left bank calm',
    amenities: ['Breakfast included', 'Free Wi-Fi', 'Central location'],
    description: 'A quiet address on a lively street, with cafés and bookshops on the doorstep.',
  },
  {
    slug: 'aqua-caldera-suites',
    name: 'Aqua Caldera Suites',
    destination: 'Santorini',
    destinationSlug: 'santorini',
    country: 'Greece',
    type: 'Boutique Hotel',
    price: 990,
    rating: 4.9,
    reviews: 355,
    capacity: 2,
    image: photo('1533105079780-92b9be482077', 1200),
    tag: 'Caldera views',
    amenities: ['Private pool', 'Breakfast included', 'Sea view', 'Free Wi-Fi'],
    description: 'Whitewashed suites stepped into the cliff, each one facing the Aegean.',
  },
  {
    slug: 'ubud-grove-villas',
    name: 'Ubud Grove Villas',
    destination: 'Bali',
    destinationSlug: 'bali',
    country: 'Indonesia',
    type: 'Villa Resort',
    price: 420,
    rating: 4.8,
    reviews: 412,
    capacity: 4,
    image: photo('1537996194471-e657df975ab4', 1200),
    tag: 'Jungle retreat',
    amenities: ['Private pool', 'Family friendly', 'Breakfast included', 'Free Wi-Fi'],
    description: 'A green hideaway near Ubud where mornings begin with birdsong and rice terraces.',
  },
  {
    slug: 'alpine-lake-lodge',
    name: 'Alpine Lake Lodge',
    destination: 'Switzerland',
    destinationSlug: 'switzerland',
    country: 'Switzerland',
    type: 'Alpine Lodge',
    price: 780,
    rating: 4.6,
    reviews: 187,
    capacity: 4,
    image: photo('1530122037265-a5f1f91d3b99', 1200),
    tag: 'Mountain mornings',
    amenities: ['Spa', 'Family friendly', 'Breakfast included', 'Free Wi-Fi'],
    description: 'Timber, mountain air and a lake so still it seems to hold the whole sky.',
  },
  {
    slug: 'table-mountain-house',
    name: 'Table Mountain House',
    destination: 'Cape Town',
    destinationSlug: 'cape-town',
    country: 'South Africa',
    type: 'Boutique Hotel',
    price: 560,
    rating: 4.7,
    reviews: 221,
    capacity: 6,
    image: photo('1580060839134-75a5edca2e99', 1200),
    tag: 'Coastal design',
    amenities: ['Sea view', 'Breakfast included', 'Free Wi-Fi', 'Family friendly'],
    description: 'A design-led family house between the mountain and the Atlantic.',
  },
  {
    slug: 'tokyo-garden-hotel',
    name: 'Tokyo Garden Hotel',
    destination: 'Tokyo',
    destinationSlug: 'tokyo',
    country: 'Japan',
    type: 'City Hotel',
    price: 610,
    rating: 4.5,
    reviews: 504,
    capacity: 2,
    image: photo('1540959733332-eab4deabeeaf', 1200),
    tag: 'Quiet in the city',
    amenities: ['Spa', 'Free Wi-Fi', 'Central location'],
    description: 'A calm garden address a short walk from the city’s brightest neighbourhoods.',
  },
]

/**
 * Extended sample copy for stay detail pages, merged by the catalog service.
 */
export const hotelDetails = {
  'soneva-jani': {
    overview:
      'Soneva Jani is built for the slow rhythm of the lagoon. Villas stretch over turquoise water with private pools, open decks and staircases that drop straight into the sea. Days begin with breakfast delivered by boat and end with a sky full of stars.',
    highlights: [
      'A villa above the lagoon with its own pool and slide',
      'Private dining on the sand or on your deck',
      'Snorkelling and sunset cruises arranged by the resident team',
    ],
    rooms: [
      { name: 'Water Retreat', size: '180 m²', view: 'Lagoon', sleeps: 2, price: 1650, perks: ['Private pool', 'Outdoor deck', 'Breakfast included'] },
      { name: 'Water Retreat with Slide', size: '210 m²', view: 'Open ocean', sleeps: 2, price: 1980, perks: ['Private slide', 'Private pool', 'Sunset deck'] },
    ],
    policies: { checkIn: '15:00', checkOut: '12:00', cancellation: 'Flexible until 14 days before arrival' },
    gallery: [photo('1514282401047-d79a71a590e8', 1000), photo('1507525428034-b723cf961d3e', 1000), photo('1530053969600-caed2596d242', 1000)],
  },
  'burj-al-arab-suite': {
    overview:
      'A suite at Burj Al Arab is less a room than a perspective on Dubai. The Gulf stretches to one horizon, the skyline to the other, and the service is quietly meticulous from the first greeting to the last morning.',
    highlights: [
      'A private butler and tailored in-suite dining',
      'Full access to the spa and private beach',
      'A skyline view that turns golden at dusk',
    ],
    rooms: [
      { name: 'Panorama Suite', size: '240 m²', view: 'Gulf and skyline', sleeps: 2, price: 2100, perks: ['Private pool', 'Butler service', 'Breakfast included'] },
      { name: 'Signature Suite', size: '320 m²', view: 'Panoramic city', sleeps: 2, price: 2750, perks: ['Private cinema', 'Spa access', 'Airport transfer'] },
    ],
    policies: { checkIn: '15:00', checkOut: '12:00', cancellation: 'Flexible until 7 days before arrival' },
    gallery: [photo('1566073771259-6a8506099945', 1000), photo('1512453979798-5ea266f8880c', 1000), photo('1493976040374-85c8e12f0c0e', 1000)],
  },
  'maison-saint-germain': {
    overview:
      'Maison Saint-Germain sits on a quiet Parisian street a few minutes from the Luxembourg Gardens. Expect worn timber floors, deep windows, strong coffee and the particular pleasure of coming back to a calm room after a loud day.',
    highlights: [
      'A courtyard breakfast room that fills with morning light',
      'Walking distance to the Seine and the classical Left Bank',
      'Small, thoughtful rooms with a distinctly Parisian feel',
    ],
    rooms: [
      { name: 'Classic Double', size: '24 m²', view: 'Courtyard', sleeps: 2, price: 680, perks: ['Breakfast included', 'Free Wi-Fi', 'Rain shower'] },
      { name: 'Garden Room', size: '32 m²', view: 'Garden', sleeps: 2, price: 840, perks: ['Garden view', 'Breakfast included', 'Bathtub'] },
    ],
    policies: { checkIn: '14:00', checkOut: '11:00', cancellation: 'Flexible until 3 days before arrival' },
    gallery: [photo('1502602898657-3e91760cbb34', 1000), photo('1499856871958-5b9627545d1a', 1000), photo('1516483638261-f4dbaf036963', 1000)],
  },
  'aqua-caldera-suites': {
    overview:
      'Aqua Caldera Suites hangs on the edge of the volcanic caldera, with each terrace facing the same impossibly blue arc of sea. The sunsets are famous, but the early mornings — quiet lanes and water far below — are the real luxury.',
    highlights: [
      'A private terrace with uninterrupted caldera views',
      'Breakfast served slowly as the island wakes up',
      'A short walk to Oia without being in the middle of it',
    ],
    rooms: [
      { name: 'Caldera Suite', size: '42 m²', view: 'Caldera', sleeps: 2, price: 990, perks: ['Private pool', 'Sea view', 'Breakfast included'] },
      { name: 'Sunset Suite', size: '58 m²', view: 'Western caldera', sleeps: 2, price: 1240, perks: ['Private terrace', 'Sea view', 'Free Wi-Fi'] },
    ],
    policies: { checkIn: '15:00', checkOut: '11:00', cancellation: 'Flexible until 14 days before arrival' },
    gallery: [photo('1533105079780-92b9be482077', 1000), photo('1507525428034-b723cf961d3e', 1000), photo('1530053969600-caed2596d242', 1000)],
  },
  'ubud-grove-villas': {
    overview:
      'Ubud Grove Villas is a collection of private villas tucked into the green outside Ubud. Each has its own pool and outdoor living space, with rice terraces, temples and long lunches only a short drive away.',
    highlights: [
      'A private pool surrounded by tropical garden',
      'Open-air living spaces built for warm evenings',
      'Family-friendly villas with room to spread out',
    ],
    rooms: [
      { name: 'Grove Villa', size: '95 m²', view: 'Tropical garden', sleeps: 4, price: 420, perks: ['Private pool', 'Kitchenette', 'Breakfast included'] },
      { name: 'Terrace Villa', size: '140 m²', view: 'Rice terrace', sleeps: 4, price: 560, perks: ['Two bedrooms', 'Private pool', 'Free Wi-Fi'] },
    ],
    policies: { checkIn: '14:00', checkOut: '12:00', cancellation: 'Flexible until 7 days before arrival' },
    gallery: [photo('1537996194471-e657df975ab4', 1000), photo('1493976040374-85c8e12f0c0e', 1000), photo('1500534314209-a25ddb2bd429', 1000)],
  },
  'alpine-lake-lodge': {
    overview:
      'Alpine Lake Lodge is a warm timber retreat on the edge of a still mountain lake. Trails begin at the door, the sauna waits after a long walk, and dinner is served with the windows facing the peaks.',
    highlights: [
      'Lake and mountain views from every room',
      'A sauna and spa for cold alpine evenings',
      'Trails, cable cars and villages within easy reach',
    ],
    rooms: [
      { name: 'Lake Double', size: '30 m²', view: 'Alpine lake', sleeps: 2, price: 780, perks: ['Lake view', 'Breakfast included', 'Sauna access'] },
      { name: 'Family Suite', size: '56 m²', view: 'Mountains', sleeps: 4, price: 1040, perks: ['Two bedrooms', 'Spa access', 'Free Wi-Fi'] },
    ],
    policies: { checkIn: '15:00', checkOut: '11:00', cancellation: 'Flexible until 10 days before arrival' },
    gallery: [photo('1530122037265-a5f1f91d3b99', 1000), photo('1464822759023-fed622ff2c3b', 1000), photo('1476514525535-07fb3b4ae5f1', 1000)],
  },
  'table-mountain-house': {
    overview:
      'Table Mountain House brings together the best of Cape Town: mountain trails in the morning, Atlantic light in the afternoon and long dinners in the city at night. The family suites make it an easy base for exploring together.',
    highlights: [
      'A rooftop terrace facing Table Mountain',
      'Family suites with room for everyone',
      'A short drive to the coast and the Cape Winelands',
    ],
    rooms: [
      { name: 'Coastal Double', size: '34 m²', view: 'Atlantic', sleeps: 2, price: 560, perks: ['Sea view', 'Breakfast included', 'Free Wi-Fi'] },
      { name: 'Mountain Family Suite', size: '78 m²', view: 'Table Mountain', sleeps: 6, price: 880, perks: ['Three bedrooms', 'Kitchenette', 'Family friendly'] },
    ],
    policies: { checkIn: '14:00', checkOut: '11:00', cancellation: 'Flexible until 7 days before arrival' },
    gallery: [photo('1580060839134-75a5edca2e99', 1000), photo('1500534314209-a25ddb2bd429', 1000), photo('1531366936337-7c912a4589a7', 1000)],
  },
  'tokyo-garden-hotel': {
    overview:
      'Tokyo Garden Hotel is a quiet pocket behind a busy neighbourhood. A small garden, a deep bath and a considered breakfast make it easy to reset between days of trains, food and neon.',
    highlights: [
      'A garden courtyard hidden from the street',
      'An on-site spa and deep soaking baths',
      'Walkable access to shopping, shrines and tiny restaurants',
    ],
    rooms: [
      { name: 'Garden Double', size: '26 m²', view: 'Courtyard garden', sleeps: 2, price: 610, perks: ['Garden view', 'Free Wi-Fi', 'Soaking bath'] },
      { name: 'Skyline Twin', size: '38 m²', view: 'City', sleeps: 2, price: 760, perks: ['City view', 'Spa access', 'Breakfast included'] },
    ],
    policies: { checkIn: '15:00', checkOut: '11:00', cancellation: 'Flexible until 5 days before arrival' },
    gallery: [photo('1540959733332-eab4deabeeaf', 1000), photo('1493976040374-85c8e12f0c0e', 1000), photo('1512453979798-5ea266f8880c', 1000)],
  },
}

// Bundled with the site so the first screen never depends on a remote host.
export const cityHeroImage = '/hero-background-city.jpg'

// Kept for secondary pages that still use the teal sea imagery.
export const heroImage = '/hero-background.jpg'
