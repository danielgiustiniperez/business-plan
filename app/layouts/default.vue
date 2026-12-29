<script setup lang="ts">
const { plan, hasLoadFailed, loadPlan } = useStoredPlan()
const { status, saveNow } = useAutoSave()

useHead({
  title: () =>
    ['Business Plan', plan.value?.businessName].filter(Boolean).join(' - '),
})

onMounted(async () => {
  await loadPlan()
  // Edits that could not be saved because the session ended are sent after signing in again.
  if (status.value === 'expired') await saveNow()
})
</script>

<template>
  <div class="flex h-dvh min-w-[1024px] flex-col">
    <AppHeader />
    <CanvasTabs />
    <main class="flex min-h-0 flex-1 flex-col gap-6 p-8">
      <slot v-if="plan" />
      <div
        v-else-if="hasLoadFailed"
        class="m-auto flex flex-col items-center gap-4"
      >
        <p>Your plan could not be loaded.</p>
        <AppButton @click="loadPlan">
          Try again
        </AppButton>
      </div>
      <CanvasSkeleton v-else />
    </main>
  </div>
</template>
