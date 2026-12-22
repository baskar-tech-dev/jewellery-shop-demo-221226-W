<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const { festivals, getFestivalBySlug, getProductsByFestival, getCombosByFestival } = useCatalogue()

const festival = computed(() => getFestivalBySlug(route.params.slug))
const isDark = computed(() => ['#39251B', '#8E2026', '#174D3A'].includes(festival.value.themeBg))
const festivalProducts = computed(() => getProductsByFestival(festival.value.slug))
const festivalCombos = computed(() => getCombosByFestival(festival.value.slug))
</script>

<template>
  <div>
    <!-- Distinct Festival Theme Hero -->
    <section
      class="pt-32 pb-20 md:pt-40 md:pb-24 transition-colors duration-500"
      :style="{ backgroundColor: festival.themeBg, color: isDark ? '#FFF8ED' : '#39251B' }"
    >
      <div class="luxury-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-6">
          <span class="font-tamil text-sm font-bold" :style="{ color: festival.accent }">
            {{ festival.tamilTitle }}
          </span>
          <h1 class="display-hero">{{ festival.title }}</h1>
          <p class="editorial-body opacity-85">{{ festival.intro }}</p>
          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire ${festival.title}`"
              :message="`Namaste, I would like to explore ${festival.title} gold collections at Sri Varalakshmi Gold & Diamonds.`"
            />
          </div>
        </div>
        <div class="lg:col-span-6">
          <div class="aspect-[16/10] overflow-hidden rounded-3xl border-2 border-[#E7AC32]/45 shadow-2xl">
            <img :src="festival.heroImage" :alt="festival.title" class="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Curated Gallery & Matching Combos -->
    <section class="py-20 bg-[#FFF8ED]">
      <div class="luxury-container">
        <div v-if="festivalCombos.length" class="mb-20">
          <p class="eyebrow-label text-[#8E2026]">Festival Sets</p>
          <h2 class="display-section mt-2 text-[#39251B]">Matching Combos</h2>
          <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <RouterLink
              v-for="cmb in festivalCombos"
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
        </div>

        <div v-if="festivalProducts.length">
          <p class="eyebrow-label text-[#8E2026]">Festival Ornaments</p>
          <h2 class="display-section mt-2 text-[#39251B]">Curated Designs</h2>
          <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <RouterLink
              v-for="item in festivalProducts"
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

        <!-- All 12 Festivals Switcher -->
        <div class="mt-20 border-t border-[#C18A36]/25 pt-12">
          <p class="eyebrow-label text-[#8E2026] mb-4">Explore Other Festivals</p>
          <div class="flex flex-wrap gap-2.5">
            <RouterLink
              v-for="f in festivals"
              :key="f.slug"
              :to="`/festivals/${f.slug}`"
              class="rounded-full px-4 py-2 text-xs font-bold transition"
              :class="f.slug === festival.slug ? 'bg-[#39251B] text-[#FFF8ED]' : 'border border-[#C18A36]/30 bg-white text-[#39251B] hover:border-[#C18A36]'"
            >
              {{ f.title }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
