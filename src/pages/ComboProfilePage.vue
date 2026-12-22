<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight, ArrowLeft } from 'lucide-vue-next'

const route = useRoute()
const { combos, occasions, getComboById, getComboComponents } = useCatalogue()

const combo = computed(() => getComboById(route.params.id))
const components = computed(() => getComboComponents(combo.value))
const comboOccasions = computed(() =>
  (combo.value.occasionSlugs || [])
    .map((slug) => occasions.find((o) => o.slug === slug))
    .filter(Boolean)
)
const relatedCombos = computed(() =>
  combos.filter((c) => c.id !== combo.value.id).slice(0, 3)
)
</script>

<template>
  <div class="pt-28 pb-24 md:pt-36 bg-[#FFF8ED]">
    <div class="luxury-container">
      <div class="mb-8 flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-[#A87935]">
        <RouterLink to="/combos" class="inline-flex items-center gap-1.5 hover:text-[#39251B]">
          <ArrowLeft class="h-3.5 w-3.5" />
          <span>All Jewellery Sets</span>
        </RouterLink>
        <span>/</span>
        <span>{{ combo.id }}</span>
      </div>

      <!-- Set-First Hero -->
      <div class="grid grid-cols-1 items-center gap-12 rounded-[2.5rem] bg-[#39251B] p-8 text-[#FFF8ED] md:p-14 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-6">
          <span class="font-tamil text-sm font-bold text-[#E7AC32]">{{ combo.tamilTitle }}</span>
          <h1 class="display-hero text-[#FFF8ED]">{{ combo.title }}</h1>
          <p class="editorial-body text-[#FFF8ED]/85">{{ combo.description }}</p>

          <div v-if="comboOccasions.length" class="space-y-2 pt-2">
            <p class="eyebrow-label text-[#E7AC32]">Suitable Occasions</p>
            <div class="flex flex-wrap gap-2">
              <RouterLink
                v-for="occ in comboOccasions"
                :key="occ.slug"
                :to="`/occasions/${occ.slug}`"
                class="rounded-full border border-[#E7AC32]/50 px-4 py-1.5 text-xs font-semibold text-[#FFF8ED] hover:bg-[#E7AC32] hover:text-[#39251B]"
              >
                {{ occ.title }}
              </RouterLink>
            </div>
          </div>

          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire ${combo.id}`"
              :message="`Namaste, I would like to enquire about the ${combo.title} (${combo.id}) at Sri Varalakshmi Gold & Diamonds.`"
            />
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="aspect-[4/4.2] overflow-hidden rounded-3xl border-2 border-[#E7AC32]/45">
            <img :src="combo.fullSetImage" :alt="combo.title" class="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <!-- Included Ornament Gallery (Linked to Individual Product Profiles) -->
      <div class="mt-20">
        <p class="eyebrow-label text-[#8E2026]">Included Components ({{ components.length }})</p>
        <h2 class="display-section mt-2 text-[#39251B]">
          Ornaments in This <span class="font-editorial italic font-normal text-[#C18A36]">Set</span>
        </h2>

        <div class="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-8 md:overflow-visible md:pb-0">
          <RouterLink
            v-for="prod in components"
            :key="prod.code"
            :to="`/jewellery/${prod.code}`"
            class="group w-[260px] shrink-0 snap-center rounded-2xl border border-[#C18A36]/25 bg-white p-4 transition hover:border-[#C18A36] hover:shadow-lg md:w-auto"
          >
            <div class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img
                :src="prod.mainImage"
                :alt="prod.name"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div class="mt-4 flex items-baseline justify-between">
              <h3 class="font-display text-lg font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
                {{ prod.name }}
              </h3>
              <span class="shrink-0 whitespace-nowrap text-xs font-bold text-[#A87935]">{{ prod.code }}</span>
            </div>
            <p class="mt-1 text-xs text-[#39251B]/75">{{ prod.purity }} · {{ prod.weight }}</p>
            <span class="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#8E2026]">
              <span>View Ornament</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </span>
          </RouterLink>
        </div>
      </div>

      <!-- Related Combos -->
      <div class="mt-20 border-t border-[#C18A36]/25 pt-14">
        <h2 class="display-section text-[#39251B]">Related Sets</h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink
            v-for="rel in relatedCombos"
            :key="rel.id"
            :to="`/combos/${rel.id}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-[#F5EBDD]/60 p-4 hover:border-[#C18A36]"
          >
            <div class="aspect-[16/10] overflow-hidden rounded-xl bg-white">
              <img :src="rel.fullSetImage" :alt="rel.title" class="h-full w-full object-cover" />
            </div>
            <h3 class="mt-3 font-display text-lg font-extrabold text-[#39251B]">{{ rel.title }}</h3>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
