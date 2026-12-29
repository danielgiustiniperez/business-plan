<script setup lang="ts">
import appConfig from '~~/config/app.json'

const { plan } = useStoredPlan()
const { setBusinessName } = usePlanActions()

function onInput(event: Event) {
  setBusinessName((event.target as HTMLInputElement).value)
}
</script>

<template>
  <h1
    class="flex min-w-0 flex-1 items-baseline gap-[0.4em] font-display text-xl font-bold tracking-widest"
  >
    <span class="shrink-0">Business Plan -</span>
    <input
      :value="plan?.businessName"
      :disabled="!plan"
      :maxlength="appConfig.text.businessNameMaximumLength"
      aria-label="Business name"
      placeholder="[BUSINESS NAME]"
      class="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
      @input="onInput"
    >
  </h1>
</template>
