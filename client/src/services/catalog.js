/**
 * Catalog service.
 *
 * Phase 1-2: resolves the clearly-labelled demo content so the interface can be
 * built and reviewed before the API exists. Phase 4 replaces the bodies of
 * these functions with fetch() calls to /api/destinations, /api/experiences,
 * etc. Pages already consume this layer, so no page rewrites will be needed.
 */
import {
  demoDestinations,
  demoExperiences,
  demoStories,
  destinationDetails,
  heroImage,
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

export async function getExperiences() {
  return demoExperiences
}

export async function getStories() {
  return demoStories
}

export async function getHeroImage() {
  return heroImage
}
