<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import categoriesData from '@/data/categories.json'
import products from '@/data/products.json'
import { ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const activeCategory = ref(route.query.category || 'all')

watch(
  () => route.query.category,
  (val) => {
    activeCategory.value = val || 'all'
  }
)

const selectCategory = (id) => {
  activeCategory.value = id
  router.replace({ query: id === 'all' ? {} : { category: id } })
}

const enabledGroups = computed(() =>
  categoriesData.catalogGroups.filter((g) => g.enabled)
)

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products
  return products.filter((p) => p.categoryId === activeCategory.value)
})
</script>

<template>
  <div class="pt-32 pb-24 md:pt-40 bg-[#FFF8ED]">
    <div class="luxury-container">
      <div class="mb-12 max-w-3xl space-y-4">
        <p class="eyebrow-label text-[#8E2026]">Complete Jewellery Catalogue · A–K</p>
        <h1 class="display-hero text-[#39251B]">
          South Indian <span class="font-editorial italic font-normal text-[#C18A36]">Ornaments</span>
        </h1>
        <p class="editorial-body text-[#39251B]/80">
          Explore our curated archive of 22K temple jewellery, harams, jhumkas, vanki, oddiyanam, chains, and bridal couture.
        </p>
      </div>

      <!-- Category Filter Pills -->
      <div class="no-scrollbar mb-14 flex items-center gap-2.5 overflow-x-auto border-b border-[#C18A36]/25 pb-5">
        <button
          type="button"
          class="shrink-0 rounded-full px-5 py-2.5 font-display text-xs font-bold tracking-[0.06em] transition"
          :class="activeCategory === 'all' ? 'bg-[#39251B] text-[#FFF8ED]' : 'border border-[#C18A36]/30 bg-white text-[#39251B] hover:border-[#C18A36]'"
          @click="selectCategory('all')"
        >
          All ({{ products.length }})
        </button>
        <button
          v-for="tile in categoriesData.exploreTiles"
          :key="tile.id"
          type="button"
          class="shrink-0 rounded-full px-5 py-2.5 font-display text-xs font-bold tracking-[0.06em] transition"
          :class="activeCategory === tile.id ? 'bg-[#39251B] text-[#FFF8ED]' : 'border border-[#C18A36]/30 bg-white text-[#39251B] hover:border-[#C18A36]'"
          @click="selectCategory(tile.id)"
        >
          {{ tile.name }}
        </button>
      </div>

      <!-- Filtered Product Grid -->
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in filteredProducts"
          :key="item.code"
          class="group flex flex-col rounded-2xl border border-[#C18A36]/25 bg-white p-4 transition hover:border-[#C18A36] hover:shadow-lg"
        >
          <RouterLink :to="`/jewellery/${item.code}`" class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
            <img
              :src="item.mainImage"
              :alt="item.name"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </RouterLink>
          <div class="mt-4 flex items-baseline justify-between border-b border-[#C18A36]/20 pb-2.5">
            <div>
              <span class="eyebrow-label text-[#C18A36]">{{ item.category }}</span>
              <h2 class="mt-1 font-display text-xl font-extrabold text-[#39251B]">
                <RouterLink :to="`/jewellery/${item.code}`" class="hover:text-[#8E2026]">
                  {{ item.name }}
                </RouterLink>
              </h2>
            </div>
            <span class="shrink-0 whitespace-nowrap text-xs font-bold text-[#A87935]">{{ item.code }}</span>
          </div>
          <div class="mt-3 flex items-center justify-between text-xs text-[#39251B]/75">
            <span>{{ item.purity }} · {{ item.weight }}</span>
            <RouterLink
              :to="`/jewellery/${item.code}`"
              class="inline-flex items-center gap-1 font-bold text-[#8E2026]"
            >
              <span>View Details</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </RouterLink>
          </div>
        </article>
      </div>

      <!-- Configurable A–K Category Directory -->
      <div class="mt-24 border-t border-[#C18A36]/30 pt-16">
        <div class="mb-10">
          <p class="eyebrow-label text-[#8E2026]">Complete Ornament Directory</p>
          <h2 class="display-section mt-2 text-[#39251B]">Categories A–K</h2>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="group in enabledGroups"
            :key="group.code"
            class="rounded-2xl border border-[#C18A36]/25 bg-[#F5EBDD]/60 p-6"
          >
            <div class="flex items-center justify-between border-b border-[#C18A36]/25 pb-3">
              <h3 class="font-display text-xl font-extrabold text-[#39251B]">
                {{ group.code }}. {{ group.name }}
              </h3>
            </div>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="sub in group.items"
                :key="sub"
                class="rounded-full bg-[#FFF8ED] px-3 py-1 text-xs font-medium text-[#39251B]/85 border border-[#C18A36]/20"
              >
                {{ sub }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
