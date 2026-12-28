<script setup lang="ts">
const { plan } = useStoredPlan()
const { status, saveNow } = useAutoSave()
const route = useRoute()

const appearances = {
  saved: { label: 'Saved', variant: 'success', icon: 'check', hint: 'All changes are saved' },
  pending: { label: 'Save', variant: 'neutral', icon: 'check', hint: 'Unsaved changes. Click to save now' },
  saving: { label: 'Saving', variant: 'neutral', icon: null, hint: 'Saving your changes' },
  error: { label: 'Retry', variant: 'danger', icon: 'warning', hint: 'Saving failed. Click to try again' },
  expired: { label: 'Sign in', variant: 'danger', icon: 'warning', hint: 'Your session ended. Sign in to save' },
  conflict: {
    label: 'Reload',
    variant: 'danger',
    icon: 'warning',
    hint: 'The plan was changed elsewhere. Export to keep your edits, then reload',
  },
} as const

const appearance = computed(() => appearances[status.value])

async function onClick() {
  if (status.value === 'conflict') return window.location.reload()
  if (status.value === 'expired') return navigateTo({ path: '/login', query: { redirect: route.fullPath } })
  await saveNow()
}
</script>

<template>
  <AppButton
    :variant="appearance.variant"
    :disabled="!plan"
    :title="appearance.hint"
    class="min-w-28"
    @click="onClick"
  >
    <AppIcon
      v-if="appearance.icon"
      :name="appearance.icon"
      class="size-5"
    />
    <AppSpinner
      v-else
      class="size-4"
    />
    <span aria-live="polite">{{ appearance.label }}</span>
  </AppButton>
</template>
