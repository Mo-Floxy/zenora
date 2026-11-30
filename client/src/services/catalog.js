/**
 * Catalog service.
 *
 * Phases 1-3: resolves the clearly-labelled demo content so the interface can
 * be built and reviewed before the API exists. Phase 4 replaces the bodies of
 * these functions with fetch() calls to /api/destinations, /api/hotels, etc.
 * Pages already consume this layer, so no page rewrites will be needed.
 */
import {
  demoDestinations,
  demoExperiences,
  demoHotels,
  demoStories,
  cityHeroImage,
  destinationDetails,
  heroImage,
  hotelDetails,
} from '../data/demo'

export const DATA_SOURCE = 'demo'

export async function getDestinations() {
  return demoDestinations
}

/** The catalog list plus the extended sample copy for one detail page. */
export async function getDestination(slug) {
  const destination = demoDestinations.find((item) => item.slug === slug)
  if (!destination) return null
  return { ...destination, ...(destinationDetails[slug] || {}) }
}

export async function getHotels() {
  return demoHotels
}

/** The stay list plus the extended sample copy for one hotel detail page. */
export async function getHotel(slug) {
  const hotel = demoHotels.find((item) => item.slug === slug)
  if (!hotel) return null
  return { ...hotel, ...(hotelDetails[slug] || {}) }
}

export async function getExperiences() {
  return demoExperiences
}

export async function getStories() {
  return demoStories
}

export async function getHeroImage() {
  return cityHeroImage
}
