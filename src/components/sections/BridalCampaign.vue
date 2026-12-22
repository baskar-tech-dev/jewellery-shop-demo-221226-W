<script setup>
import campaigns from '@/data/campaigns.json'
import { ArrowRight } from 'lucide-vue-next'

const bridal = campaigns.bridalCampaign
</script>

<template>
  <section aria-label="Bridal Campaign" class="relative min-h-[86vh] flex items-center overflow-hidden bg-[#39251B] text-[#FFF8ED]">
    <img
      :src="bridal.image"
      alt="South Indian bride in red Kanjeevaram saree wearing temple gold harams, jhumkas, vanki and oddiyanam"
      loading="lazy"
      class="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div
      class="absolute inset-0"
      style="
        background: linear-gradient(
          95deg,
          rgba(57, 37, 27, 0.90) 0%,
          rgba(142, 32, 38, 0.55) 48%,
          rgba(57, 37, 27, 0.25) 100%
        );
      "
    />

    <div class="luxury-container relative z-10 py-24 md:py-32">
      <div class="max-w-3xl space-y-6">
        <p class="eyebrow-label text-[#E7AC32]">{{ bridal.eyebrow }}</p>
        <h2 class="display-hero text-[#FFF8ED]">
          {{ bridal.heading }}
        </h2>
        <p class="font-editorial text-xl md:text-2xl italic text-[#FFF8ED]/90 max-w-xl">
          {{ bridal.description }}
        </p>
        <div class="pt-3">
          <RouterLink
            to="/bridal"
            class="inline-flex items-center gap-3 rounded-full bg-[#E7AC32] px-8 py-4 font-display text-xs font-bold tracking-[0.14em] uppercase text-[#39251B] transition hover:bg-[#FFF8ED]"
          >
            <span>Explore Bridal Dreams</span>
            <ArrowRight class="h-4 w-4" />
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
