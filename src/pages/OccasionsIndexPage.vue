<script setup>
import { useCatalogue } from '@/composables/useCatalogue'
import { ArrowUpRight } from 'lucide-vue-next'

const { occasions } = useCatalogue()
</script>

<template>
  <div class="pt-32 pb-24 md:pt-40 bg-[#FFF8ED]">
    <div class="luxury-container">
      <div class="mb-14 max-w-3xl space-y-4">
        <p class="eyebrow-label text-[#8E2026]">16 Auspicious Milestones</p>
        <h1 class="display-hero text-[#39251B]">
          Discover by <span class="font-editorial italic font-normal text-[#C18A36]">Occasion</span>
        </h1>
        <p class="editorial-body text-[#39251B]/80">
          From Muhurtham weddings and Seemantham to Kaadhu Kuthu, Bharatanatyam, and Sashtiapthapoorthi.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <RouterLink
          v-for="occ in occasions"
          :key="occ.slug"
          :to="`/occasions/${occ.slug}`"
          class="group relative overflow-hidden rounded-3xl bg-[#39251B]"
        >
          <div class="aspect-[4/4.3]">
            <img
              :src="occ.heroImage"
              :alt="occ.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#39251B]/95 via-[#39251B]/30 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#FFF8ED]">
            <div>
              <span class="font-tamil text-xs font-semibold text-[#E7AC32]">{{ occ.tamilTitle }}</span>
              <h2 class="mt-0.5 font-display text-xl font-extrabold">{{ occ.title }}</h2>
            </div>
            <ArrowUpRight class="h-4 w-4 text-[#E7AC32]" />
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
