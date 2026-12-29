import { describe, expect, it } from 'vitest'
import { buildExport } from '#shared/domain/export'
import { addOffer, deleteOffer, renameOffer } from '#shared/domain/offers'
import { createEmptyPlan } from '#shared/domain/plan'
import { planSchema } from '#shared/schemas/plan'
import { canvasDefinitions } from '#shared/utils/canvases'

describe('canvas configuration', () => {
  it.each(canvasDefinitions)('fills the $title grid without overlaps', (canvas) => {
    const cells = canvas.boxes.flatMap(({ column, row }) =>
      Array.from({ length: column[1] }, (_, x) =>
        Array.from({ length: row[1] }, (_, y) => `${column[0] + x}:${row[0] + y}`),
      ).flat(),
    )
    expect(cells).toHaveLength(canvas.columns * canvas.rows)
    expect(new Set(cells).size).toBe(cells.length)
  })
})

describe('offers', () => {
  it('keeps between one and three offers', () => {
    const plan = createEmptyPlan('first')
    expect(deleteOffer(plan, 'first')).toBe(false)
    expect(addOffer(plan, 'second', 'Second')).not.toBeNull()
    expect(addOffer(plan, 'third', 'Third')).not.toBeNull()
    expect(addOffer(plan, 'fourth', 'Fourth')).toBeNull()
    expect(deleteOffer(plan, 'second')).toBe(true)
  })

  it('refuses blank names', () => {
    const plan = createEmptyPlan('first')
    expect(renameOffer(plan, 'first', '   ')).toBe(false)
    expect(addOffer(plan, 'second', '')).toBeNull()
  })
})

describe('stored data', () => {
  it('fills in boxes that are missing from saved data', () => {
    const plan = createEmptyPlan('first')
    delete plan.canvases.model.customers
    expect(planSchema.parse(plan).canvases.model.customers).toEqual({ value: '', seenHashes: {} })
  })

  it('trims the whitespace around box values', () => {
    const plan = createEmptyPlan('first')
    plan.canvases.model.customers!.value = '  Founders\n\nTeams \n'
    expect(planSchema.parse(plan).canvases.model.customers!.value).toBe('Founders\n\nTeams')
  })

  it('exports every canvas without internal hashes', () => {
    const exported = buildExport(createEmptyPlan('first'), new Date(0))
    expect(exported.canvases.map(canvas => canvas.canvas)).toEqual(canvasDefinitions.map(canvas => canvas.title))
    expect(JSON.stringify(exported)).not.toContain('seenHashes')
  })
})
