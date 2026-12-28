<script setup lang="ts">
import { offerNeedsAttention } from '#shared/domain/attention'
import { canAddOffer, canDeleteOffer } from '#shared/domain/offers'
import type { OfferDialogMode } from './OfferDialog.vue'

const { plan } = useStoredPlan()
const { selectedOffer, selectedOfferId } = useSelectedOffer()

const dialogMode = ref<OfferDialogMode | null>(null)

const actions = computed(() => [
  { mode: 'create', icon: 'plus', label: 'New offer', isEnabled: !!plan.value && canAddOffer(plan.value) },
  { mode: 'rename', icon: 'pencil', label: 'Rename offer', isEnabled: true },
  { mode: 'delete', icon: 'trash', label: 'Delete offer', isEnabled: !!plan.value && canDeleteOffer(plan.value) },
] as const)
</script>

<template>
  <div class="flex shrink-0 items-center justify-between gap-4">
    <div class="flex min-w-0 flex-wrap gap-4">
      <button
        v-for="offer in plan?.offers"
        :key="offer.id"
        type="button"
        class="interactive hover:ring-4 hover:ring-black/15 flex h-10 items-center gap-2 rounded-full border-2 px-4 font-display text-base font-bold tracking-wider"
        :class="offer.id === selectedOffer?.id ? 'border-black bg-muted' : 'border-line text-line hover:bg-black/5'"
        :aria-pressed="offer.id === selectedOffer?.id"
        @click="selectedOfferId = offer.id"
      >
        <AttentionDot v-if="plan && offerNeedsAttention(plan, offer)" />
        {{ offer.name }}
      </button>
    </div>

    <div class="flex shrink-0 gap-5 text-line">
      <button
        v-for="action in actions"
        :key="action.mode"
        type="button"
        :aria-label="action.label"
        :title="action.label"
        :disabled="!action.isEnabled"
        class="interactive flex rounded-full enabled:hover:text-black enabled:hover:bg-black/10 enabled:hover:ring-4 enabled:hover:ring-black/10 disabled:opacity-30"
        @click="dialogMode = action.mode"
      >
        <AppIcon
          :name="action.icon"
          class="size-8"
        />
      </button>
    </div>

    <OfferDialog
      v-if="dialogMode && selectedOffer"
      :mode="dialogMode"
      :offer="selectedOffer"
      @close="dialogMode = null"
    />
  </div>
</template>
