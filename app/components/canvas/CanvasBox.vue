<script setup lang="ts">
import appConfig from '~~/config/app.json'
import { findBox } from '#shared/domain/boxes'
import { needsAttention } from '#shared/domain/links'
import type { BoxColor, BoxDefinition } from '#shared/types/config'
import type { BoxLocation } from '#shared/types/plan'

const props = defineProps<{
  definition: BoxDefinition
  location: BoxLocation
}>()

const { plan } = useStoredPlan()
const { setBoxValue, dismissAlert } = usePlanActions()
const inputId = useId()

const colorClasses: Record<BoxColor, string> = {
  red: 'bg-box-red',
  blue: 'bg-box-blue',
  green: 'bg-box-green',
  yellow: 'bg-box-yellow',
}

const value = computed(
  () => (plan.value ? findBox(plan.value, props.location)?.value : '') ?? '',
)
const hasAlert = computed(() =>
  plan.value ? needsAttention(plan.value, props.location) : false,
)

const placement = computed(() => ({
  gridColumn: `${props.definition.column[0]} / span ${props.definition.column[1]}`,
  gridRow: `${props.definition.row[0]} / span ${props.definition.row[1]}`,
}))

function onInput(event: Event) {
  setBoxValue(props.location, (event.target as HTMLTextAreaElement).value)
}

/** Trimmed on leaving the box, because trimming while typing would remove the space between words. */
function onChange() {
  if (value.value !== value.value.trim()) setBoxValue(props.location, value.value.trim())
}
</script>

<template>
  <section
    class="flex min-h-0 min-w-0 flex-col items-start gap-2 overflow-hidden p-2"
    :class="colorClasses[definition.color]"
    :style="placement"
  >
    <label
      :for="inputId"
      class="font-display text-base leading-5 font-bold tracking-widest uppercase"
    >
      {{ definition.number }} {{ definition.title }}
    </label>
    <BoxAlert
      v-if="hasAlert"
      @dismiss="dismissAlert(location)"
    />
    <textarea
      :id="inputId"
      :value="value"
      :maxlength="appConfig.text.boxMaximumLength"
      placeholder="Type something..."
      class="min-h-0 w-full flex-1 resize-none overflow-y-auto bg-transparent text-base leading-5 outline-none placeholder:text-placeholder"
      @input="onInput"
      @change="onChange"
    />
  </section>
</template>
