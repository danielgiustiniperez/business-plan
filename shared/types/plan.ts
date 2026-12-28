import type { BoxReference, CanvasId } from './config'

export type StaticCanvasId = Exclude<CanvasId, 'offer'>

export interface BoxState {
  value: string
  /** Hash of each linked box's value as last acknowledged by this box. */
  seenHashes: Partial<Record<BoxReference, string>>
}

export type CanvasState = Record<string, BoxState>

export interface Offer {
  id: string
  name: string
  boxes: CanvasState
}

export interface Plan {
  businessName: string
  canvases: Record<StaticCanvasId, CanvasState>
  offers: Offer[]
}

export interface StoredPlan {
  revision: number
  plan: Plan
}

/** One concrete box in the plan. Offer boxes exist once per offer. */
export type BoxLocation
  = | { canvasId: StaticCanvasId, boxId: string }
    | { canvasId: 'offer', offerId: string, boxId: string }
