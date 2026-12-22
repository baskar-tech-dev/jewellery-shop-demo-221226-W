<script setup>
import { ArrowRight } from 'lucide-vue-next'

defineProps({
  primaryLabel: { type: String, default: 'Explore Collections' },
  secondaryLabel: { type: String, default: 'Bridal Couture' }
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 sm:gap-4">
    <RouterLink
      to="/collections/lakshmi-collection"
      class="btn-temple-gold px-6 py-3.5 sm:px-7 sm:py-4 text-[11px] sm:text-xs tracking-[0.14em] uppercase"
    >
      <span>{{ primaryLabel }}</span>
      <ArrowRight class="h-4 w-4" />
    </RouterLink>
    <RouterLink
      to="/bridal"
      class="btn-outline-gold bg-[#FFF8ED]/80 backdrop-blur-sm px-6 py-3.5 sm:px-7 sm:py-4 text-[11px] sm:text-xs tracking-[0.14em] uppercase"
    >
      {{ secondaryLabel }}
    </RouterLink>
  </div>
</template>
