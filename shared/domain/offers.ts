import appConfig from '../../config/app.json'
import type { Offer, Plan } from '../types/plan'
import { getCanvasDefinition } from '../utils/canvases'
import { createEmptyBox } from './boxes'

export function createOffer(id: string, name: string): Offer {
  const boxes = getCanvasDefinition('offer').boxes.map(box => [box.id, createEmptyBox()])
  return { id, name, boxes: Object.fromEntries(boxes) }
}

export function canAddOffer(plan: Plan): boolean {
  return plan.offers.length < appConfig.offers.maximum
}

export function canDeleteOffer(plan: Plan): boolean {
  return plan.offers.length > 1
}

export function addOffer(plan: Plan, id: string, name: string): Offer | null {
  if (!canAddOffer(plan) || !name.trim()) return null
  const offer = createOffer(id, name.trim())
  plan.offers.push(offer)
  return offer
}

export function renameOffer(plan: Plan, offerId: string, name: string): boolean {
  const offer = plan.offers.find(candidate => candidate.id === offerId)
  if (!offer || !name.trim()) return false
  offer.name = name.trim()
  return true
}

export function deleteOffer(plan: Plan, offerId: string): boolean {
  const index = plan.offers.findIndex(offer => offer.id === offerId)
  if (index === -1 || !canDeleteOffer(plan)) return false
  plan.offers.splice(index, 1)
  return true
}
