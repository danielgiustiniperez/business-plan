import { FetchError } from 'ofetch'
import type { StoredPlan } from '#shared/types/plan'

export type ApiFailure = 'unauthorized' | 'conflict' | 'rateLimited' | 'failed'

export type ApiResult<T> = { ok: true, data: T } | { ok: false, failure: ApiFailure }

const failuresByStatus: Record<number, ApiFailure> = {
  401: 'unauthorized',
  409: 'conflict',
  429: 'rateLimited',
}

async function toResult<T>(request: Promise<T>): Promise<ApiResult<T>> {
  try {
    return { ok: true, data: await request }
  }
  catch (error) {
    console.error(error)
    const status = error instanceof FetchError ? error.statusCode : undefined
    return { ok: false, failure: failuresByStatus[status ?? 0] ?? 'failed' }
  }
}

export const api = {
  getSession: () => toResult($fetch<{ authenticated: boolean }>('/api/auth/session')),
  login: (password: string) => toResult($fetch('/api/auth/login', { method: 'POST', body: { password } })),
  getPlan: () => toResult($fetch<StoredPlan>('/api/plan')),
  savePlan: (stored: StoredPlan) =>
    toResult($fetch<{ revision: number }>('/api/plan', { method: 'PUT', body: stored })),
}
