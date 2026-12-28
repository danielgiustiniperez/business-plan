<script setup lang="ts">
const variants = {
  dark: 'bg-black',
  success: 'bg-success',
  danger: 'bg-attention',
  neutral: 'bg-placeholder',
}

withDefaults(defineProps<{ variant?: keyof typeof variants, type?: 'button' | 'submit' }>(), {
  variant: 'dark',
  type: 'button',
})
</script>

<template>
  <button
    :type="type"
    class="interactive enabled:hover:ring-4 enabled:hover:ring-black/15 enabled:hover:brightness-110 flex h-10 shrink-0 items-center justify-center gap-2 rounded-md px-4 font-display text-base font-bold tracking-wider text-white disabled:opacity-40"
    :class="variants[variant]"
  >
    <slot />
  </button>
</template>
