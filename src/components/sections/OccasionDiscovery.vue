<script setup>
import homepage from '@/data/homepage.json'
import { useCatalogue } from '@/composables/useCatalogue'
import { ArrowUpRight } from 'lucide-vue-next'

const { occasions } = useCatalogue()
const featuredOccasions = homepage.featuredOccasionSlugs
  .map((slug) => occasions.find((o) => o.slug === slug))
  .filter(Boolean)
</script>

<template>
  <section aria-label="Discover by Occasion" class="bg-[#FFF8ED] py-20 md:py-28">
    <div class="luxury-container">
      <div class="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p class="eyebrow-label text-[#8E2026]">Sacred Milestones · சுப நிகழ்வுகள்</p>
          <h2 class="display-section mt-2 text-[#39251B]">
            Discover by <span class="font-editorial italic font-normal text-[#C18A36]">Occasion</span>
          </h2>
        </div>
        <RouterLink
          to="/occasions"
          class="btn-outline-gold px-6 py-3 text-xs uppercase tracking-[0.14em]"
        >
          All 16 Occasions
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="occ in featuredOccasions"
          :key="occ.slug"
          :to="`/occasions/${occ.slug}`"
          class="group relative overflow-hidden rounded-3xl border border-[#C18A36]/25 bg-[#39251B]"
        >
          <div class="aspect-[16/10]">
            <img
              :src="occ.heroImage"
              :alt="occ.title"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#39251B]/90 via-[#39251B]/25 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FFF8ED]">
            <div>
              <span class="font-tamil text-xs font-semibold text-[#E7AC32]">{{ occ.tamilTitle }}</span>
              <h3 class="mt-0.5 font-display text-2xl font-extrabold">{{ occ.title }}</h3>
            </div>
            <ArrowUpRight class="h-5 w-5 text-[#E7AC32] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
