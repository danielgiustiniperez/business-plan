import { z } from 'zod'

const loginSchema = z.object({ password: z.string().max(1000) })

export default defineEventHandler(async (event) => {
  const client = getRequestIP(event) ?? 'unknown'
  if (isLoginBlocked(client)) {
    throw createError({ statusCode: 429, statusMessage: 'Too many attempts' })
  }
  const { password } = await readValidatedRequestBody(event, loginSchema)
  if (!isSitePassword(event, password)) {
    recordFailedLogin(client)
    throw createError({ statusCode: 401, statusMessage: 'Wrong password' })
  }
  await startAuthenticatedSession(event)
  return { authenticated: true }
})
