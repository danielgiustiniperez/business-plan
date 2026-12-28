import type { Plan } from '#shared/types/plan'

/** The loaded plan and the server revision it is based on. */
export function useStoredPlan() {
  const plan = useState<Plan | null>('plan', () => null)
  const revision = useState('plan-revision', () => 0)
  const hasLoadFailed = useState('plan-load-failed', () => false)

  /** Loads once, so unsaved edits survive signing in again. */
  async function loadPlan(): Promise<void> {
    if (plan.value) return
    hasLoadFailed.value = false
    const result = await api.getPlan()
    if (result.ok) {
      plan.value = result.data.plan
      revision.value = result.data.revision
      return
    }
    if (result.failure === 'unauthorized') {
      useAuthentication().isSignedIn.value = false
      await navigateTo('/login')
      return
    }
    hasLoadFailed.value = true
  }

  return { plan, revision, hasLoadFailed, loadPlan }
}
