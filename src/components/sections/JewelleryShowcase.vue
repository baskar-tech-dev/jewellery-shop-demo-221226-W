<script setup>
import { ref, computed } from 'vue'
import products from '@/data/products.json'
import { ArrowRight } from 'lucide-vue-next'

const filterTabs = [
  { id: 'all', label: 'All Pieces' },
  { id: 'haram', label: 'Haram' },
  { id: 'necklaces', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bangles', label: 'Bangles' },
  { id: 'vanki', label: 'Vanki & Oddiyanam' },
  { id: 'chains', label: 'Chains & Rings' }
]

const activeTab = ref('all')

const visibleProducts = computed(() => {
  if (activeTab.value === 'all') return products.slice(0, 10)
  if (activeTab.value === 'vanki') {
    return products.filter((p) => p.categoryId === 'vanki' || p.categoryId === 'oddiyanam')
  }
  if (activeTab.value === 'chains') {
    return products.filter((p) => p.categoryId === 'chains' || p.categoryId === 'rings')
  }
  return products.filter((p) => p.categoryId === activeTab.value)
})
</script>

<template>
  <section aria-label="Complete Jewellery Showcase" class="bg-[#F5EBDD]/55 py-24 md:py-32">
    <div class="luxury-container">
      <div class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="eyebrow-label text-[#8E2026]">Curated Exhibition</p>
          <h2 class="display-section mt-2 text-[#39251B]">
            Jewellery <span class="font-editorial italic font-normal text-[#A87935]">Showcase</span>
          </h2>
        </div>
        <RouterLink to="/jewellery" class="btn-outline-gold px-6 py-3 text-xs uppercase tracking-[0.14em]">
          View Full Catalogue
        </RouterLink>
      </div>

      <!-- Category Filter Tabs -->
      <div class="no-scrollbar mb-12 flex items-center gap-2.5 overflow-x-auto pb-2">
        <button
          v-for="tab in filterTabs"
          :key="tab.id"
          type="button"
          class="shrink-0 rounded-full px-5 py-2.5 font-display text-xs font-bold tracking-[0.06em] transition"
          :class="
            activeTab === tab.id
              ? 'bg-[#39251B] text-[#FFF8ED]'
              : 'border border-[#C18A36]/35 bg-[#FFF8ED] text-[#39251B] hover:border-[#C18A36]'
          "
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Image-First Product Gallery (No Pricing / No Cart) -->
      <div class="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(item, idx) in visibleProducts"
          :key="item.code"
          class="group flex flex-col rounded-2xl bg-[#FFF8ED] p-3.5 border border-[#C18A36]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#C18A36] hover:shadow-xl"
          :class="idx === 0 ? 'lg:col-span-2' : ''"
        >
          <RouterLink
            :to="`/jewellery/${item.code}`"
            class="relative block overflow-hidden rounded-xl bg-[#F5EBDD]"
            :class="idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/4.3]'"
          >
            <img
              :src="item.mainImage"
              :alt="item.name"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span class="absolute left-3 top-3 rounded-full bg-[#FFF8ED]/95 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#39251B]">
              {{ item.code }}
            </span>
          </RouterLink>

          <div class="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
            <div>
              <span class="text-[11px] font-bold tracking-[0.16em] uppercase text-[#C18A36]">
                {{ item.category }}
              </span>
              <h3 class="mt-1 font-display text-lg font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
                <RouterLink :to="`/jewellery/${item.code}`">{{ item.name }}</RouterLink>
              </h3>
            </div>

            <div class="mt-3 flex items-center justify-between border-t border-[#C18A36]/20 pt-3 text-xs text-[#39251B]/75">
              <span>{{ item.purity }} · {{ item.weight }}</span>
              <RouterLink
                :to="`/jewellery/${item.code}`"
                class="inline-flex items-center gap-1 font-bold text-[#8E2026]"
              >
                <span>View Details</span>
                <ArrowRight class="h-3.5 w-3.5" />
              </RouterLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
