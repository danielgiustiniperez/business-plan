<script setup lang="ts">
import type { CanvasId } from '#shared/types/config'
import type { BoxLocation, StaticCanvasId } from '#shared/types/plan'
import { getCanvasDefinition } from '#shared/utils/canvases'

/** offerId is only given for the offer canvas. */
const props = defineProps<{ canvasId: CanvasId, offerId?: string }>()

const definition = computed(() => getCanvasDefinition(props.canvasId))

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${definition.value.columns}, minmax(0, 1fr))`,
  gridTemplateRows: `repeat(${definition.value.rows}, minmax(0, 1fr))`,
}))

function locate(boxId: string): BoxLocation {
  return props.offerId
    ? { canvasId: 'offer', offerId: props.offerId, boxId }
    : { canvasId: props.canvasId as StaticCanvasId, boxId }
}
</script>

<template>
  <!-- The gap and border reveal the background, which draws the 2px grid lines. -->
  <div
    class="grid min-h-0 flex-1 gap-0.5 border-2 border-line bg-line"
    :style="gridStyle"
  >
    <CanvasBox
      v-for="box in definition.boxes"
      :key="`${offerId ?? canvasId}.${box.id}`"
      :definition="box"
      :location="locate(box.id)"
    />
  </div>
</template>
