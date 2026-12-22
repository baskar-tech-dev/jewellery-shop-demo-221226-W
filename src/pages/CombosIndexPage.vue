<script setup>
import { useCatalogue } from '@/composables/useCatalogue'
import { ArrowRight } from 'lucide-vue-next'

const { combos } = useCatalogue()
</script>

<template>
  <div class="pt-32 pb-24 md:pt-40 bg-[#FFF8ED]">
    <div class="luxury-container">
      <div class="mb-14 max-w-3xl space-y-4">
        <p class="eyebrow-label text-[#8E2026]">Matching Combinations · 16 Sets</p>
        <h1 class="display-hero text-[#39251B]">
          Complete Jewellery <span class="font-editorial italic font-normal text-[#C18A36]">Sets</span>
        </h1>
        <p class="editorial-body text-[#39251B]/80">
          Curated South Indian jewellery combinations—each linked directly to its individual ornament profiles.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <RouterLink
          v-for="cmb in combos"
          :key="cmb.id"
          :to="`/combos/${cmb.id}`"
          class="group flex flex-col justify-between rounded-3xl border border-[#C18A36]/25 bg-white p-4 transition hover:-translate-y-1 hover:border-[#C18A36] hover:shadow-xl"
        >
          <div>
            <div class="relative aspect-[4/4.2] overflow-hidden rounded-2xl bg-[#F5EBDD]">
              <img
                :src="cmb.fullSetImage"
                :alt="cmb.title"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span class="absolute left-3 top-3 rounded-full bg-[#39251B]/90 px-3 py-1 text-[10px] font-bold text-[#E7AC32]">
                {{ cmb.id }} · {{ cmb.includedProductCodes.length }} Pieces
              </span>
            </div>
            <p class="mt-4 font-tamil text-xs font-semibold text-[#A87935]">{{ cmb.tamilTitle }}</p>
            <h2 class="mt-1 font-display text-xl font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
              {{ cmb.title }}
            </h2>
            <p class="mt-2 text-xs text-[#39251B]/75 line-clamp-2">{{ cmb.description }}</p>
          </div>
          <div class="mt-4 flex items-center gap-1.5 border-t border-[#C18A36]/20 pt-3 text-xs font-bold text-[#8E2026]">
            <span>Inspect Set</span>
            <ArrowRight class="h-3.5 w-3.5" />
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
