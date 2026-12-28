import type { BoxReference } from '../types/config'
import type { BoxLocation, BoxState, Plan } from '../types/plan'

export function createEmptyBox(): BoxState {
  return { value: '', seenHashes: {} }
}

export function toBoxReference(location: BoxLocation): BoxReference {
  return `${location.canvasId}.${location.boxId}`
}

export function findBox(plan: Plan, location: BoxLocation): BoxState | null {
  if (location.canvasId === 'offer') {
    return plan.offers.find(offer => offer.id === location.offerId)?.boxes[location.boxId] ?? null
  }
  return plan.canvases[location.canvasId][location.boxId] ?? null
}
