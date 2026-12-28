import type { H3Event } from 'h3'
import type { z } from 'zod'

export async function readValidatedRequestBody<T>(event: H3Event, schema: z.ZodType<T>): Promise<T> {
  const result = schema.safeParse(await readBody(event))
  if (!result.success) {
    console.error(`Invalid request body for ${event.path}:`, result.error.issues)
    throw createError({ statusCode: 400, statusMessage: 'Invalid request' })
  }
  return result.data
}
