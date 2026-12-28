<script setup lang="ts">
const emit = defineEmits<{ close: [] }>()
const dialog = useTemplateRef('dialog')

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    class="m-auto w-full max-w-md rounded-lg border-2 border-line p-6 backdrop:bg-black/40"
    @close="emit('close')"
  >
    <slot />
  </dialog>
</template>
