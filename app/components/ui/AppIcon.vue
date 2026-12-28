<script setup lang="ts">
import check from '~/assets/icons/check.svg?url'
import download from '~/assets/icons/download.svg?url'
import pencil from '~/assets/icons/pencil.svg?url'
import plus from '~/assets/icons/plus.svg?url'
import trash from '~/assets/icons/trash.svg?url'
import warning from '~/assets/icons/warning.svg?url'

const icons = { check, download, pencil, plus, trash, warning }

const props = defineProps<{ name: keyof typeof icons }>()

/** Used as a mask so the icon takes the current text color. */
const style = computed(() => ({ mask: `url("${icons[props.name]}") center / contain no-repeat` }))
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-block shrink-0 bg-current"
    :style="style"
  />
</template>
