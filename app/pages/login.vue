<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const { isSignedIn } = useAuthentication()
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const errorMessages: Record<ApiFailure, string> = {
  unauthorized: 'Wrong password.',
  rateLimited: 'Too many attempts. Please wait a minute.',
  conflict: 'Signing in failed. Please try again.',
  failed: 'Signing in failed. Please try again.',
}

/** Only paths within this app are followed. */
function redirectTarget(): string {
  const target = route.query.redirect
  return typeof target === 'string' && /^\/(?![/\\])/.test(target) ? target : '/'
}

async function onSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''
  const result = await api.login(password.value)
  isSubmitting.value = false
  if (!result.ok) {
    errorMessage.value = errorMessages[result.failure]
    return
  }
  isSignedIn.value = true
  await navigateTo(redirectTarget())
}
</script>

<template>
  <main class="flex h-dvh items-center justify-center p-8">
    <form
      class="flex w-full max-w-sm flex-col gap-4"
      @submit.prevent="onSubmit"
    >
      <h1 class="font-display text-[2rem] font-bold tracking-widest">
        Business Plan
      </h1>
      <input
        v-model="password"
        type="password"
        autocomplete="current-password"
        autofocus
        required
        aria-label="Password"
        placeholder="Password"
        class="h-14 rounded-lg border-2 border-line px-4 highlight-ring transition-colors duration-150 ease-out motion-reduce:transition-none"
      >
      <p
        v-if="errorMessage"
        role="alert"
        class="text-attention"
      >
        {{ errorMessage }}
      </p>
      <AppButton
        type="submit"
        :disabled="isSubmitting"
      >
        <AppSpinner
          v-if="isSubmitting"
          class="size-5"
        />
        Sign in
      </AppButton>
    </form>
  </main>
</template>
