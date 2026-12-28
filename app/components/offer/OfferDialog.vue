<script setup lang="ts">
import appConfig from '~~/config/app.json'
import type { Offer } from '#shared/types/plan'

export type OfferDialogMode = 'create' | 'rename' | 'delete'

const props = defineProps<{ mode: OfferDialogMode, offer: Offer }>()
const emit = defineEmits<{ close: [] }>()

const { createOffer, renameOffer, removeOffer } = usePlanActions()
const name = ref(props.mode === 'rename' ? props.offer.name : '')

const contents = {
  create: { title: 'New offer', description: 'Name the offer for your next customer.', confirm: 'Create' },
  rename: { title: 'Rename offer', description: 'Choose a new name for this offer.', confirm: 'Rename' },
  delete: {
    title: 'Delete offer',
    description: `This permanently deletes the offer and its contents. Type "${props.offer.name}" to confirm.`,
    confirm: 'Delete',
  },
}
const content = contents[props.mode]

const isValid = computed(() =>
  props.mode === 'delete' ? name.value.trim() === props.offer.name : name.value.trim().length > 0,
)

const submitActions: Record<OfferDialogMode, () => void> = {
  create: () => createOffer(name.value),
  rename: () => renameOffer(props.offer.id, name.value),
  delete: () => removeOffer(props.offer.id),
}

function onSubmit() {
  if (!isValid.value) return
  submitActions[props.mode]()
  emit('close')
}
</script>

<template>
  <AppDialog @close="emit('close')">
    <form
      class="flex flex-col gap-4"
      @submit.prevent="onSubmit"
    >
      <h2 class="font-display text-xl font-bold tracking-wider">
        {{ content.title }}
      </h2>
      <p>{{ content.description }}</p>
      <input
        v-model="name"
        autofocus
        aria-label="Offer name"
        :maxlength="appConfig.offers.nameMaximumLength"
        class="rounded-lg border-2 border-line px-3 py-2 outline-none transition-[border-color,box-shadow] duration-150 ease-out hover:ring-4 hover:ring-black/10 focus:border-black focus:ring-4 focus:ring-black/15 motion-reduce:transition-none"
      >
      <div class="flex justify-end gap-4">
        <button
          type="button"
          class="interactive rounded-lg px-3 hover:bg-black/5 hover:ring-4 hover:ring-black/5 font-display font-bold tracking-wider"
          @click="emit('close')"
        >
          Cancel
        </button>
        <AppButton
          type="submit"
          :variant="mode === 'delete' ? 'danger' : 'dark'"
          :disabled="!isValid"
        >
          {{ content.confirm }}
        </AppButton>
      </div>
    </form>
  </AppDialog>
</template>
