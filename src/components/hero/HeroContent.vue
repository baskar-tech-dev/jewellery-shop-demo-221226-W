<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  headlineLine1: { type: String, required: true },
  headlineLine2: { type: String, required: true },
  subcopy: { type: String, required: true }
})
</script>

<template>
  <div class="space-y-4 md:space-y-5">
    <p class="eyebrow-label text-[#8E2026] text-[10px] sm:text-xs">
      {{ eyebrow }}
    </p>
    <h1 class="display-hero text-[#39251B]">
      <span class="block">{{ headlineLine1 }}</span>
      <span class="block text-[#8E2026]">{{ headlineLine2 }}</span>
    </h1>
    <p class="editorial-body max-w-md text-[#39251B]/90 text-sm sm:text-base">
      {{ subcopy }}
    </p>
  </div>
</template>
