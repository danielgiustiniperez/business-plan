<script setup lang="ts">
import { buildExport } from '#shared/domain/export'

const { plan } = useStoredPlan()

function exportPlan() {
  if (!plan.value) return
  const now = new Date()
  downloadJson(`business-plan-${now.toISOString().slice(0, 10)}.json`, buildExport(plan.value, now))
}
</script>

<template>
  <AppButton
    :disabled="!plan"
    @click="exportPlan"
  >
    <AppIcon
      name="download"
      class="size-5"
    />
    Export
  </AppButton>
</template>
