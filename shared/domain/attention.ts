import type { BoxLink, CanvasId } from '../types/config'
import type { Offer, Plan } from '../types/plan'
import { boxLinks } from '../utils/boxLinks'
import { getCanvasDefinition } from '../utils/canvases'
import { needsAttention } from './links'

export function offerNeedsAttention(plan: Plan, offer: Offer, links: BoxLink[] = boxLinks): boolean {
  return getCanvasDefinition('offer').boxes.some(box =>
    needsAttention(plan, { canvasId: 'offer', offerId: offer.id, boxId: box.id }, links),
  )
}

export function canvasNeedsAttention(plan: Plan, canvasId: CanvasId, links: BoxLink[] = boxLinks): boolean {
  if (canvasId === 'offer') {
    return plan.offers.some(offer => offerNeedsAttention(plan, offer, links))
  }
  return getCanvasDefinition(canvasId).boxes.some(box =>
    needsAttention(plan, { canvasId, boxId: box.id }, links),
  )
}
