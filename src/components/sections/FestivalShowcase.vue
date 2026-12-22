<script setup>
import { ref, computed } from 'vue'
import homepage from '@/data/homepage.json'
import { useCatalogue } from '@/composables/useCatalogue'
import { ArrowRight } from 'lucide-vue-next'

const { festivals, getFestivalBySlug, getProductsByFestival, getCombosByFestival } = useCatalogue()
const activeSlug = ref(homepage.featuredFestivalSlug)

const festival = computed(() => getFestivalBySlug(activeSlug.value))
const festivalProducts = computed(() => getProductsByFestival(activeSlug.value).slice(0, 3))
const festivalCombos = computed(() => getCombosByFestival(activeSlug.value).slice(0, 2))
</script>

<template>
  <section
    aria-label="Shop by Festival"
    class="py-24 transition-colors duration-500 md:py-32"
    :style="{ backgroundColor: festival.themeBg }"
  >
    <div class="luxury-container">
      <div class="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p
            class="eyebrow-label"
            :style="{ color: festival.themeBg === '#39251B' || festival.themeBg === '#8E2026' || festival.themeBg === '#174D3A' ? '#E7AC32' : '#8E2026' }"
          >
            Configurable Festival Showcase · பண்டிகை தொகுப்பு
          </p>
          <h2
            class="display-section mt-2"
            :style="{ color: festival.themeBg === '#39251B' || festival.themeBg === '#8E2026' || festival.themeBg === '#174D3A' ? '#FFF8ED' : '#39251B' }"
          >
            Shop by <span class="font-editorial italic font-normal">Festival</span>
          </h2>
        </div>

        <RouterLink
          to="/festivals"
          class="inline-flex items-center gap-2 rounded-full border border-[#C18A36] bg-[#FFF8ED] px-6 py-3 font-display text-xs font-bold tracking-[0.12em] uppercase text-[#39251B] transition hover:bg-[#C18A36] hover:text-white"
        >
          <span>All 12 Festivals</span>
          <ArrowRight class="h-4 w-4" />
        </RouterLink>
      </div>

      <!-- Festival Switcher Pills -->
      <div class="no-scrollbar mb-12 flex items-center gap-2.5 overflow-x-auto pb-2">
        <button
          v-for="fest in festivals"
          :key="fest.slug"
          type="button"
          class="shrink-0 rounded-full px-4 py-2 font-display text-xs font-bold transition"
          :class="
            activeSlug === fest.slug
              ? 'bg-[#E7AC32] text-[#39251B]'
              : 'bg-[#FFF8ED]/90 text-[#39251B] hover:bg-[#FFF8ED]'
          "
          @click="activeSlug = fest.slug"
        >
          {{ fest.title }}
        </button>
      </div>

      <!-- Active Festival Campaign Card -->
      <div class="grid grid-cols-1 items-center gap-10 rounded-[2rem] bg-[#FFF8ED] p-6 border-2 border-[#C18A36]/35 shadow-2xl md:p-10 lg:grid-cols-12">
        <div class="lg:col-span-5 space-y-5">
          <span class="font-tamil text-sm font-bold text-[#8E2026]">{{ festival.tamilTitle }}</span>
          <h3 class="display-section text-[#39251B]">{{ festival.title }}</h3>
          <p class="editorial-body text-[#39251B]/80">{{ festival.intro }}</p>

          <div v-if="festivalCombos.length" class="space-y-2 pt-2">
            <p class="eyebrow-label text-[#A87935]">Curated Festival Sets</p>
            <div class="flex flex-wrap gap-2">
              <RouterLink
                v-for="cmb in festivalCombos"
                :key="cmb.id"
                :to="`/combos/${cmb.id}`"
                class="rounded-full border border-[#C18A36]/40 bg-[#F5EBDD] px-4 py-1.5 text-xs font-bold text-[#39251B] hover:border-[#8E2026]"
              >
                {{ cmb.title }}
              </RouterLink>
            </div>
          </div>

          <div class="pt-3">
            <RouterLink
              :to="`/festivals/${festival.slug}`"
              class="btn-temple-gold px-7 py-3.5 text-xs uppercase tracking-[0.14em]"
            >
              <span>Explore {{ festival.title }}</span>
              <ArrowRight class="h-4 w-4" />
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <RouterLink
            v-for="item in festivalProducts"
            :key="item.code"
            :to="`/jewellery/${item.code}`"
            class="group overflow-hidden rounded-2xl border border-[#C18A36]/25 bg-[#F5EBDD]/50 p-3 transition hover:border-[#C18A36]"
          >
            <div class="aspect-[4/4.3] overflow-hidden rounded-xl bg-white">
              <img
                :src="item.mainImage"
                :alt="item.name"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p class="mt-3 font-display text-sm font-extrabold text-[#39251B] line-clamp-1">
              {{ item.name }}
            </p>
            <p class="text-[11px] font-bold text-[#8E2026]">{{ item.code }}</p>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>
