import type { H3Event } from 'h3'
import appConfig from '~~/config/app.json'

interface SessionData {
  isAuthenticated?: boolean
}

const minimumSecretLength = 32

function openSession(event: H3Event) {
  const sessionSecret = readSecret(event, 'sessionSecret')
  if (sessionSecret.length < minimumSecretLength) {
    console.error(`NUXT_SESSION_SECRET must be at least ${minimumSecretLength} characters long.`)
    throw createError({ statusCode: 500, statusMessage: 'Server is not configured' })
  }
  return useSession<SessionData>(event, {
    name: appConfig.session.cookieName,
    password: sessionSecret,
    maxAge: appConfig.session.maxAgeSeconds,
    cookie: { httpOnly: true, sameSite: 'lax', secure: !import.meta.dev, path: '/' },
  })
}

export async function isAuthenticated(event: H3Event): Promise<boolean> {
  const session = await openSession(event)
  return session.data.isAuthenticated === true
}

export async function startAuthenticatedSession(event: H3Event): Promise<void> {
  const session = await openSession(event)
  await session.update({ isAuthenticated: true })
}
