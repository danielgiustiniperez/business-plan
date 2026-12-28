<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

console.error(props.error)

function goHome() {
  return clearError({ redirect: '/' })
}
</script>

<template>
  <main class="flex h-dvh flex-col items-center justify-center gap-4">
    <h1 class="font-display text-2xl font-bold">
      {{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}
    </h1>
    <AppButton @click="goHome">
      Go back
    </AppButton>
  </main>
</template>
