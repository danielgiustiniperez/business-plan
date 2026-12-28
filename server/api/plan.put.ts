import { storedPlanSchema } from '#shared/schemas/plan'

export default defineEventHandler(async (event) => {
  const { plan, revision } = await readValidatedRequestBody(event, storedPlanSchema)
  const savedRevision = await savePlan(plan, revision)
  if (savedRevision === null) {
    throw createError({ statusCode: 409, statusMessage: 'The plan was changed elsewhere' })
  }
  return { revision: savedRevision }
})
