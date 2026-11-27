/**
 * Catalog service.
 *
 * Phase 1: resolves the clearly-labelled demo content so the interface can be
 * built and reviewed before the API exists. Phase 4 replaces the bodies of
 * these functions with fetch() calls to /api/destinations, /api/experiences,
 * etc. Pages already consume this layer, so no page rewrites will be needed.
 */
import {
  demoDestinations,
  demoExperiences,
  demoStories,
  heroImage,
} from '../data/demo'

export const DATA_SOURCE = 'demo'

export async function getDestinations() {
  return demoDestinations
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
