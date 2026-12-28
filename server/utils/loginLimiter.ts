import appConfig from '~~/config/app.json'

interface Attempts {
  count: number
  resetsAt: number
}

const failedAttempts = new Map<string, Attempts>()

function currentAttempts(client: string): Attempts {
  const existing = failedAttempts.get(client)
  if (existing && existing.resetsAt > Date.now()) return existing
  return { count: 0, resetsAt: Date.now() + appConfig.login.windowSeconds * 1000 }
}

export function isLoginBlocked(client: string): boolean {
  return currentAttempts(client).count >= appConfig.login.maximumFailedAttempts
}

export function recordFailedLogin(client: string): void {
  const attempts = currentAttempts(client)
  failedAttempts.set(client, { ...attempts, count: attempts.count + 1 })
}
