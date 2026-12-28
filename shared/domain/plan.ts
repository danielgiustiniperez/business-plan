import appConfig from '../../config/app.json'
import type { StaticCanvasId, CanvasState, Plan } from '../types/plan'
import { canvasDefinitions } from '../utils/canvases'
import { createEmptyBox } from './boxes'
import { createOffer } from './offers'

export function createEmptyPlan(firstOfferId: string): Plan {
  const canvases = canvasDefinitions
    .filter(canvas => canvas.id !== 'offer')
    .map(canvas => [canvas.id, Object.fromEntries(canvas.boxes.map(box => [box.id, createEmptyBox()]))])

  return {
    businessName: '',
    canvases: Object.fromEntries(canvases) as Record<StaticCanvasId, CanvasState>,
    offers: [createOffer(firstOfferId, appConfig.offers.defaultName)],
  }
}
