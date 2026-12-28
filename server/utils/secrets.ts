import type { H3Event } from 'h3'

/**
 * Nuxt converts environment values such as "12345" or "true" into numbers and booleans,
 * so secrets are read as the original text.
 */
export function readSecret(event: H3Event, key: 'sitePassword' | 'sessionSecret'): string {
  const environmentNames = { sitePassword: 'NUXT_SITE_PASSWORD', sessionSecret: 'NUXT_SESSION_SECRET' }
  return process.env[environmentNames[key]] ?? String(useRuntimeConfig(event)[key])
}
