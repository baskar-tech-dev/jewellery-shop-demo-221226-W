<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const { occasions, getOccasionBySlug, getProductsByOccasion, getCombosByOccasion } = useCatalogue()

const occasion = computed(() => getOccasionBySlug(route.params.slug))
const occasionProducts = computed(() => getProductsByOccasion(occasion.value.slug))
const occasionCombos = computed(() => getCombosByOccasion(occasion.value.slug))
const relatedOccasions = computed(() =>
  (occasion.value.relatedOccasionSlugs || [])
    .map((slug) => occasions.find((o) => o.slug === slug))
    .filter(Boolean)
)
</script>

<template>
  <div class="pt-28 pb-24 md:pt-36 bg-[#FFF8ED]">
    <div class="luxury-container">
      <!-- Occasion Hero -->
      <div class="grid grid-cols-1 items-center gap-10 rounded-[2.5rem] bg-[#F5EBDD] p-8 border border-[#C18A36]/30 md:p-14 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-5">
          <span class="font-tamil text-sm font-bold text-[#8E2026]">{{ occasion.tamilTitle }}</span>
          <h1 class="display-hero text-[#39251B]">{{ occasion.title }}</h1>
          <p class="editorial-body text-[#39251B]/80">{{ occasion.intro }}</p>
          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire for ${occasion.title}`"
              :message="`Namaste, I am looking for gold jewellery for ${occasion.title} at Sri Varalakshmi Gold & Diamonds.`"
            />
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="aspect-[16/10] overflow-hidden rounded-3xl border border-[#C18A36]/35">
            <img :src="occasion.heroImage" :alt="occasion.title" class="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <!-- Matching Combos -->
      <div v-if="occasionCombos.length" class="mt-20">
        <p class="eyebrow-label text-[#8E2026]">Curated Sets</p>
        <h2 class="display-section mt-2 text-[#39251B]">Matching Combos</h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink
            v-for="cmb in occasionCombos"
            :key="cmb.id"
            :to="`/combos/${cmb.id}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4 hover:border-[#C18A36] hover:shadow-lg"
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
      </div>

      <!-- Relevant Individual Jewellery -->
      <div v-if="occasionProducts.length" class="mt-20">
        <p class="eyebrow-label text-[#8E2026]">Individual Ornaments</p>
        <h2 class="display-section mt-2 text-[#39251B]">Featured Designs</h2>
        <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <RouterLink
            v-for="item in occasionProducts"
            :key="item.code"
            :to="`/jewellery/${item.code}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4 hover:border-[#C18A36]"
          >
            <div class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img :src="item.mainImage" :alt="item.name" class="h-full w-full object-cover" />
            </div>
            <h3 class="mt-3 font-display text-lg font-extrabold text-[#39251B] group-hover:text-[#8E2026]">{{ item.name }}</h3>
            <p class="text-xs font-bold text-[#A87935]">{{ item.code }} · {{ item.weight }}</p>
          </RouterLink>
        </div>
      </div>

      <!-- Related Occasions -->
      <div v-if="relatedOccasions.length" class="mt-20 border-t border-[#C18A36]/25 pt-12">
        <p class="eyebrow-label text-[#8E2026] mb-4">Related Occasions</p>
        <div class="flex flex-wrap gap-3">
          <RouterLink
            v-for="rel in relatedOccasions"
            :key="rel.slug"
            :to="`/occasions/${rel.slug}`"
            class="btn-outline-gold px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
          >
            {{ rel.title }}
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
