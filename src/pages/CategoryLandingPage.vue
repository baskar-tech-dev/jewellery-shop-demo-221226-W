<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const { categories, getCategoryBySlug, getProductsByCategory, getCombosByCategory } = useCatalogue()

const category = computed(() => getCategoryBySlug(route.params.slug))
const categoryProducts = computed(() => getProductsByCategory(category.value.slug))
const categoryCombos = computed(() => getCombosByCategory(category.value.slug).slice(0, 3))
</script>

<template>
  <div class="pt-28 pb-24 md:pt-36 bg-[#FFF8ED]">
    <div class="luxury-container">
      <!-- Category Hero -->
      <div class="grid grid-cols-1 items-center gap-10 rounded-[2rem] bg-[#F5EBDD] p-8 border border-[#C18A36]/30 md:p-12 lg:grid-cols-12">
        <div class="lg:col-span-7 space-y-5">
          <span class="font-tamil text-sm font-bold text-[#8E2026]">{{ category.tamilName }}</span>
          <h1 class="display-hero text-[#39251B]">{{ category.name }}</h1>
          <p class="editorial-body max-w-xl text-[#39251B]/80">{{ category.description }}</p>
          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire ${category.name}`"
              :message="`Namaste, I would like to explore ${category.name} at Sri Varalakshmi Gold & Diamonds.`"
            />
          </div>
        </div>
        <div class="lg:col-span-5">
          <div class="aspect-[4/3.6] overflow-hidden rounded-2xl border border-[#C18A36]/35 bg-white">
            <img :src="category.heroImage" :alt="category.name" class="h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <!-- Category Products -->
      <div class="mt-16">
        <h2 class="display-section text-[#39251B]">
          Featured <span class="font-editorial italic font-normal text-[#C18A36]">{{ category.name }}</span>
        </h2>

        <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink
            v-for="item in categoryProducts"
            :key="item.code"
            :to="`/jewellery/${item.code}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4 transition hover:border-[#C18A36] hover:shadow-lg"
          >
            <div class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img
                :src="item.mainImage"
                :alt="item.name"
                class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div class="mt-4 flex items-baseline justify-between">
              <h3 class="font-display text-xl font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
                {{ item.name }}
              </h3>
              <span class="shrink-0 whitespace-nowrap text-xs font-bold text-[#A87935]">{{ item.code }}</span>
            </div>
            <p class="mt-2 text-xs text-[#39251B]/75">{{ item.purity }} · {{ item.weight }}</p>
          </RouterLink>
        </div>
      </div>

      <!-- Matching Combos -->
      <div v-if="categoryCombos.length" class="mt-20 border-t border-[#C18A36]/25 pt-14">
        <h2 class="display-section text-[#39251B]">Matching Sets</h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink
            v-for="cmb in categoryCombos"
            :key="cmb.id"
            :to="`/combos/${cmb.id}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-[#F5EBDD]/60 p-4 hover:border-[#C18A36]"
          >
            <div class="aspect-[16/10] overflow-hidden rounded-xl bg-white">
              <img :src="cmb.fullSetImage" :alt="cmb.title" class="h-full w-full object-cover" />
            </div>
            <div class="mt-3 flex items-center justify-between">
              <h3 class="font-display text-lg font-extrabold text-[#39251B]">{{ cmb.title }}</h3>
              <ArrowRight class="h-4 w-4 text-[#8E2026]" />
            </div>
          </RouterLink>
        </div>
      </div>

      <!-- All 23 Categories Switcher -->
      <div class="mt-20 border-t border-[#C18A36]/25 pt-12">
        <p class="eyebrow-label text-[#8E2026] mb-5">All 23 Categories</p>
        <div class="flex flex-wrap gap-2.5">
          <RouterLink
            v-for="cat in categories"
            :key="cat.slug"
            :to="`/category/${cat.slug}`"
            class="rounded-full px-4 py-2 text-xs font-bold transition"
            :class="cat.slug === category.slug ? 'bg-[#39251B] text-[#FFF8ED]' : 'border border-[#C18A36]/30 bg-white text-[#39251B] hover:border-[#C18A36]'"
          >
            {{ cat.name }}
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
