<script setup lang="ts">
import type { StaticCanvasId } from '#shared/types/plan'
import { canvasDefinitions } from '#shared/utils/canvases'

definePageMeta({
  validate: route => canvasDefinitions.some(canvas => canvas.id !== 'offer' && canvas.id === route.params.canvas),
})

const route = useRoute()
const canvasId = computed(() => route.params.canvas as StaticCanvasId)
</script>

<template>
  <CanvasGrid :canvas-id="canvasId" />
</template>
