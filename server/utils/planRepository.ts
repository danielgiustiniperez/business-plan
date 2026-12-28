import { randomUUID } from 'node:crypto'
import { resolve } from 'node:path'
import { Mutex } from 'async-mutex'
import { createEmptyPlan } from '#shared/domain/plan'
import { storedPlanSchema } from '#shared/schemas/plan'
import type { Plan, StoredPlan } from '#shared/types/plan'

/** Serialises writes so the revision check and the write happen as one step. */
const writeLock = new Mutex()

function planFilePath(): string {
  return resolve(useRuntimeConfig().dataDirectory, 'business-plan.json')
}

export async function readPlan(): Promise<StoredPlan> {
  const content = await readJsonFile(planFilePath())
  if (content === null) return { revision: 0, plan: createEmptyPlan(randomUUID()) }
  return storedPlanSchema.parse(content)
}

/** Returns null when the plan changed since the caller loaded it. */
export async function savePlan(plan: Plan, expectedRevision: number): Promise<number | null> {
  return writeLock.runExclusive(async () => {
    const current = await readPlan()
    if (current.revision !== expectedRevision) return null
    const revision = current.revision + 1
    await writeJsonFile(planFilePath(), { revision, plan })
    return revision
  })
}
