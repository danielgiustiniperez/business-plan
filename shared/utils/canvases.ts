import canvasesConfig from '../../config/canvases.json'
import type { BoxDefinition, CanvasDefinition, CanvasId } from '../types/config'

type UnnumberedCanvas = Omit<CanvasDefinition, 'boxes'> & { boxes: Omit<BoxDefinition, 'number'>[] }

export const canvasDefinitions: CanvasDefinition[] = (canvasesConfig as unknown as UnnumberedCanvas[]).map(
  canvas => ({
    ...canvas,
    boxes: canvas.boxes.map((box, index) => ({ ...box, number: index + 1 })),
  }),
)

export function getCanvasDefinition(canvasId: CanvasId): CanvasDefinition {
  return canvasDefinitions.find(canvas => canvas.id === canvasId)!
}
