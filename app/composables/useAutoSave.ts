import { createGlobalState, useDebounceFn, useEventListener } from '@vueuse/core'
import appConfig from '~~/config/app.json'

export type SaveStatus = 'saved' | 'pending' | 'saving' | 'error' | 'expired' | 'conflict'

/** App-lifetime state: pending edits must survive the layout unmounting for the login page. */
export const useAutoSave = createGlobalState(() => {
  const { plan, revision } = useStoredPlan()
  const { isSignedIn } = useAuthentication()
  const status = ref<SaveStatus>('saved')
  let changeCount = 0
  let savedCount = 0
  let isRequestRunning = false

  /** Only one request runs at a time; edits made meanwhile are sent right after it. */
  async function saveNow(): Promise<void> {
    if (isRequestRunning || status.value === 'conflict') return
    isRequestRunning = true
    while (plan.value && savedCount < changeCount) {
      const includedChanges = changeCount
      status.value = 'saving'
      const result = await api.savePlan({ revision: revision.value, plan: plan.value })
      if (!result.ok) {
        handleFailure(result.failure)
        isRequestRunning = false
        return
      }
      revision.value = result.data.revision
      savedCount = includedChanges
    }
    status.value = 'saved'
    isRequestRunning = false
  }

  function handleFailure(failure: ApiFailure): void {
    if (failure === 'unauthorized') {
      isSignedIn.value = false
      status.value = 'expired'
      return
    }
    status.value = failure === 'conflict' ? 'conflict' : 'error'
  }

  const saveSoon = useDebounceFn(saveNow, appConfig.autoSave.debounceMilliseconds, {
    maxWait: appConfig.autoSave.maxWaitMilliseconds,
  })

  function markChanged(): void {
    changeCount += 1
    if (status.value === 'conflict') return
    if (status.value !== 'saving') status.value = 'pending'
    saveSoon()
  }

  useEventListener(window, 'beforeunload', (event: BeforeUnloadEvent) => {
    if (status.value !== 'saved') event.preventDefault()
  })

  return { status, markChanged, saveNow }
})
