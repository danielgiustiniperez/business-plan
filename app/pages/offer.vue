<script setup lang="ts">
const { selectedOffer } = useSelectedOffer()
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col gap-8">
    <OfferToolbar />
    <CanvasGrid
      v-if="selectedOffer"
      canvas-id="offer"
      :offer-id="selectedOffer.id"
    />
  </div>
</template>
