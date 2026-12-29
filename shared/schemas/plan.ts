import { z } from 'zod'
import appConfig from '../../config/app.json'
import type { BoxReference, CanvasId } from '../types/config'
import type { CanvasState, Plan, StaticCanvasId, StoredPlan } from '../types/plan'
import { createEmptyBox } from '../domain/boxes'
import { canvasDefinitions, getCanvasDefinition } from '../utils/canvases'

const boxSchema = z.object({
  value: z.string().trim().max(appConfig.text.boxMaximumLength),
  seenHashes: z.record(z.string(), z.string()).transform(hashes => hashes as Partial<Record<BoxReference, string>>),
})

/** Boxes added to the configuration after data was saved are filled in as empty. */
function canvasSchema(canvasId: CanvasId): z.ZodType<CanvasState> {
  const shape = getCanvasDefinition(canvasId).boxes.map(box => [box.id, boxSchema.default(createEmptyBox)])
  return z.object(Object.fromEntries(shape)) as unknown as z.ZodType<CanvasState>
}

const staticCanvasShape = canvasDefinitions
  .filter(canvas => canvas.id !== 'offer')
  .map(canvas => [canvas.id, canvasSchema(canvas.id)])

const offerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(appConfig.offers.nameMaximumLength),
  boxes: canvasSchema('offer'),
})

export const planSchema: z.ZodType<Plan> = z.object({
  businessName: z.string().max(appConfig.text.businessNameMaximumLength),
  canvases: z.object(Object.fromEntries(staticCanvasShape)) as unknown as z.ZodType<Record<StaticCanvasId, CanvasState>>,
  offers: z.array(offerSchema).min(1).max(appConfig.offers.maximum),
})

export const storedPlanSchema: z.ZodType<StoredPlan> = z.object({
  revision: z.number().int().nonnegative(),
  plan: planSchema,
})
