<script setup lang="ts">
import { canvasNeedsAttention } from '#shared/domain/attention'
import { canvasDefinitions } from '#shared/utils/canvases'

const { plan } = useStoredPlan()

const tabs = computed(() =>
  canvasDefinitions.map(canvas => ({
    ...canvas,
    hasAttention: plan.value
      ? canvasNeedsAttention(plan.value, canvas.id)
      : false,
  })),
)
</script>

<template>
  <nav
    class="flex h-13 shrink-0 items-center gap-4 overflow-x-auto border-b-2 border-line px-8"
  >
    <NuxtLink
      v-for="tab in tabs"
      :key="tab.id"
      :to="`/${tab.id}`"
      class="interactive highlight:text-black flex items-center gap-2 rounded-md px-3 py-1 text-base font-bold tracking-widest text-muted"
      active-class="!text-black"
    >
      <AttentionDot v-if="tab.hasAttention" />
      {{ tab.title }}
    </NuxtLink>
  </nav>
</template>
