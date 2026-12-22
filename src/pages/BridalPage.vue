<script setup>
import BridalCampaign from '@/components/sections/BridalCampaign.vue'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight } from 'lucide-vue-next'

const { collections, combos, products } = useCatalogue()

const bridalCollections = collections.filter((c) => c.kind === 'bridal')
const bridalCombos = combos.filter((c) =>
  c.occasionSlugs?.includes('wedding-muhurtham') ||
  c.occasionSlugs?.includes('engagement') ||
  c.occasionSlugs?.includes('reception')
)
const bridalPieces = products.filter(
  (p) => p.occasionSlugs?.includes('wedding-muhurtham')
).slice(0, 6)
</script>

<template>
  <div>
    <BridalCampaign />

    <!-- 7 Bridal Categories -->
    <section class="py-20 bg-[#F5EBDD]">
      <div class="luxury-container">
        <div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p class="eyebrow-label text-[#8E2026]">Seven Bridal Worlds</p>
            <h1 class="display-section mt-2 text-[#39251B]">Bridal Collections</h1>
          </div>
          <WhatsAppCTA
            label="Book Bridal Styling"
            message="Namaste, I would like to book a South Indian bridal jewellery consultation."
          />
        </div>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <RouterLink
            v-for="col in bridalCollections"
            :key="col.slug"
            :to="`/collections/${col.slug}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-[#FFF8ED] p-4 transition hover:border-[#C18A36] hover:shadow-lg"
          >
            <div class="aspect-[16/10] overflow-hidden rounded-xl bg-white">
              <img :src="col.heroImage" :alt="col.title" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <h2 class="mt-3 font-display text-xl font-extrabold text-[#39251B] group-hover:text-[#8E2026]">{{ col.title }}</h2>
            <p class="mt-1 text-xs text-[#39251B]/75">{{ col.subtitle }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Bridal Combos -->
    <section class="py-20 bg-[#FFF8ED]">
      <div class="luxury-container">
        <h2 class="display-section text-[#39251B] mb-10">Complete Bridal Sets</h2>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink
            v-for="cmb in bridalCombos.slice(0, 6)"
            :key="cmb.id"
            :to="`/combos/${cmb.id}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4 hover:border-[#C18A36]"
          >
            <div class="aspect-[16/10] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img :src="cmb.fullSetImage" :alt="cmb.title" class="h-full w-full object-cover" />
            </div>
            <div class="mt-3 flex items-center justify-between">
              <h3 class="font-display text-lg font-extrabold text-[#39251B]">{{ cmb.title }}</h3>
              <ArrowRight class="h-4 w-4 text-[#8E2026]" />
            </div>
          </RouterLink>
        </div>

        <h2 class="display-section text-[#39251B] mt-20 mb-10">Individual Bridal Ornaments</h2>
        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <RouterLink
            v-for="item in bridalPieces"
            :key="item.code"
            :to="`/jewellery/${item.code}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4 hover:border-[#C18A36]"
          >
            <div class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img :src="item.mainImage" :alt="item.name" class="h-full w-full object-cover" />
            </div>
            <div class="mt-3 flex items-baseline justify-between">
              <h3 class="font-display text-lg font-extrabold text-[#39251B]">{{ item.name }}</h3>
              <span class="shrink-0 whitespace-nowrap text-xs font-bold text-[#A87935]">{{ item.code }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
