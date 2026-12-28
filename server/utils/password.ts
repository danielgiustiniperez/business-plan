import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

function digest(text: string): Buffer {
  return createHash('sha256').update(text).digest()
}

export function isSitePassword(event: H3Event, candidate: string): boolean {
  const sitePassword = readSecret(event, 'sitePassword')
  if (!sitePassword) {
    console.error('NUXT_SITE_PASSWORD is not set.')
    throw createError({ statusCode: 500, statusMessage: 'Server is not configured' })
  }
  return timingSafeEqual(digest(candidate), digest(sitePassword))
}
