<template>
  <div
    role="status"
    aria-label="Loading"
    class="grid min-h-0 flex-1 animate-pulse grid-cols-3 grid-rows-3 gap-0.5"
  >
    <div
      v-for="index in 9"
      :key="index"
      class="bg-gray-200"
    />
  </div>
</template>
