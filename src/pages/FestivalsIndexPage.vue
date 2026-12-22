<script setup>
import { useCatalogue } from '@/composables/useCatalogue'
import { ArrowUpRight } from 'lucide-vue-next'

const { festivals } = useCatalogue()
</script>

<template>
  <div class="pt-32 pb-24 md:pt-40 bg-[#FFF8ED]">
    <div class="luxury-container">
      <div class="mb-14 max-w-3xl space-y-4">
        <p class="eyebrow-label text-[#8E2026]">12 Auspicious Festivals</p>
        <h1 class="display-hero text-[#39251B]">
          Festival <span class="font-editorial italic font-normal text-[#C18A36]">Collections</span>
        </h1>
        <p class="editorial-body text-[#39251B]/80">
          Curated gold jewellery and matching sets celebrating Pongal, Akshaya Tritiya, Deepavali, Navaratri, Varalakshmi Vratham, and more.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <RouterLink
          v-for="fest in festivals"
          :key="fest.slug"
          :to="`/festivals/${fest.slug}`"
          class="group relative overflow-hidden rounded-3xl bg-[#39251B]"
        >
          <div class="aspect-[4/4.3]">
            <img
              :src="fest.heroImage"
              :alt="fest.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#39251B]/95 via-[#39251B]/30 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#FFF8ED]">
            <div>
              <span class="font-tamil text-xs font-semibold text-[#E7AC32]">{{ fest.tamilTitle }}</span>
              <h2 class="mt-0.5 font-display text-xl font-extrabold">{{ fest.title }}</h2>
            </div>
            <ArrowUpRight class="h-4 w-4 text-[#E7AC32]" />
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
