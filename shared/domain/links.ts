import type { BoxLink, BoxReference } from '../types/config'
import type { BoxLocation, Plan, StaticCanvasId } from '../types/plan'
import { boxLinks } from '../utils/boxLinks'
import { hashText } from '../utils/hash'
import { findBox, toBoxReference } from './boxes'

/** The boxes whose changes this box has to be checked against. */
export function getWatchedReferences(reference: BoxReference, links: BoxLink[] = boxLinks): BoxReference[] {
  return links.filter(link => link.check === reference).map(link => link.when)
}

/**
 * Seen from another canvas, an offer reference stands for that box on every offer canvas,
 * concatenated. Seen from an offer canvas, it stands for that box on the same offer.
 */
function getReferencedValue(plan: Plan, reference: BoxReference, location: BoxLocation): string {
  const [canvasId, boxId] = reference.split('.') as [StaticCanvasId | 'offer', string]
  if (canvasId === 'offer') {
    const offers = location.canvasId === 'offer'
      ? plan.offers.filter(offer => offer.id === location.offerId)
      : plan.offers
    return offers.map(offer => offer.boxes[boxId]?.value.trim() ?? '').join('')
  }
  return plan.canvases[canvasId][boxId]?.value.trim() ?? ''
}

export function needsAttention(plan: Plan, location: BoxLocation, links: BoxLink[] = boxLinks): boolean {
  const box = findBox(plan, location)
  // There is nothing to check in a blank box.
  if (!box?.value.trim()) return false
  return getWatchedReferences(toBoxReference(location), links).some((reference) => {
    const seenHash = box.seenHashes[reference] ?? hashText('')
    return seenHash !== hashText(getReferencedValue(plan, reference, location))
  })
}

export function acknowledgeBox(plan: Plan, location: BoxLocation, links: BoxLink[] = boxLinks): void {
  const box = findBox(plan, location)
  if (!box) return
  box.seenHashes = Object.fromEntries(
    getWatchedReferences(toBoxReference(location), links).map(reference => [
      reference,
      hashText(getReferencedValue(plan, reference, location)),
    ]),
  )
}

export function updateBoxValue(plan: Plan, location: BoxLocation, value: string, links: BoxLink[] = boxLinks): void {
  const box = findBox(plan, location)
  if (!box) return
  box.value = value
  acknowledgeBox(plan, location, links)
}
