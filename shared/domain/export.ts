import type { CanvasDefinition } from '../types/config'
import type { CanvasState, Plan } from '../types/plan'
import { canvasDefinitions, getCanvasDefinition } from '../utils/canvases'

function exportBoxes(definition: CanvasDefinition, state: CanvasState) {
  return definition.boxes.map(box => ({
    number: box.number,
    title: box.title,
    value: state[box.id]?.value ?? '',
  }))
}

export function buildExport(plan: Plan, exportedAt: Date) {
  return {
    businessName: plan.businessName,
    exportedAt: exportedAt.toISOString(),
    canvases: canvasDefinitions.map(definition =>
      definition.id === 'offer'
        ? {
            canvas: definition.title,
            offers: plan.offers.map(offer => ({
              name: offer.name,
              boxes: exportBoxes(getCanvasDefinition('offer'), offer.boxes),
            })),
          }
        : { canvas: definition.title, boxes: exportBoxes(definition, plan.canvases[definition.id]) },
    ),
  }
}
