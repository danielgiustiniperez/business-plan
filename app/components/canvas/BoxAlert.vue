<script setup lang="ts">
const emit = defineEmits<{ dismiss: [] }>()
</script>

<template>
  <button
    type="button"
    title="A linked box changed. Click to dismiss"
    class="interactive highlight:brightness-110 flex h-8 shrink-0 items-center gap-2 rounded-lg bg-attention px-2 font-display text-sm font-bold tracking-wider text-white"
    @click="emit('dismiss')"
  >
    <AppIcon
      name="warning"
      class="size-4"
    />
    Check this box
  </button>
</template>
