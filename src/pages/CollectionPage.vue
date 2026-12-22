<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const {
  collections,
  getCollectionBySlug,
  getProductsByCollection,
  getCombosByCollection
} = useCatalogue()

const collection = computed(() => getCollectionBySlug(route.params.slug))
const collectionProducts = computed(() => getProductsByCollection(collection.value.slug))
const collectionCombos = computed(() => getCombosByCollection(collection.value.slug))
const otherCollections = computed(() =>
  collections.filter((c) => c.slug !== collection.value.slug).slice(0, 8)
)

const isDarkHero = computed(() =>
  ['espresso-gold', 'kumkum-emerald', 'kumkum-gold', 'bridal-kanjeevaram'].includes(
    collection.value.themeVariant
  )
)
</script>

<template>
  <div>
    <section
      class="pt-32 pb-20 md:pt-44 md:pb-28"
      :class="isDarkHero ? 'bg-[#39251B] text-[#FFF8ED]' : 'bg-[#F5EBDD] text-[#39251B]'"
    >
      <div class="luxury-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-6">
          <p class="eyebrow-label" :class="isDarkHero ? 'text-[#E7AC32]' : 'text-[#8E2026]'">
            Chapter {{ collection.chapter }} · {{ collection.subtitle }}
          </p>
          <h1 class="display-hero">{{ collection.title }}</h1>
          <p class="editorial-body opacity-85">{{ collection.description }}</p>
          <blockquote
            class="border-l-2 pl-5 font-editorial text-xl italic opacity-90"
            :class="isDarkHero ? 'border-[#E7AC32]' : 'border-[#8E2026]'"
          >
            “{{ collection.editorialQuote }}”
          </blockquote>
          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire ${collection.title}`"
              :message="`Namaste, I would like to explore the ${collection.title} collection.`"
            />
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="aspect-[4/4.2] overflow-hidden rounded-3xl border-2 border-[#C18A36]/40 shadow-2xl">
            <img :src="collection.heroImage" :alt="collection.title" class="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Matching Combos -->
    <section v-if="collectionCombos.length" class="py-16 bg-[#F5EBDD]/60">
      <div class="luxury-container">
        <p class="eyebrow-label text-[#8E2026]">Matching Sets</p>
        <h2 class="display-section mt-2 text-[#39251B]">Curated Combos</h2>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <RouterLink
            v-for="cmb in collectionCombos"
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
    </section>

    <!-- Curated Pieces -->
    <section class="py-20 bg-[#FFF8ED]">
      <div class="luxury-container">
        <h2 class="display-section text-[#39251B] mb-10">Creations in This Collection</h2>
        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <RouterLink
            v-for="item in collectionProducts"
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
            <p class="mt-1 text-xs text-[#39251B]/75">{{ item.purity }} · {{ item.weight }}</p>
          </RouterLink>
        </div>

        <div class="mt-16 border-t border-[#C18A36]/25 pt-12">
          <p class="eyebrow-label text-[#8E2026] mb-4">Related Collections</p>
          <div class="flex flex-wrap gap-3">
            <RouterLink
              v-for="other in otherCollections"
              :key="other.slug"
              :to="`/collections/${other.slug}`"
              class="btn-outline-gold px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
            >
              {{ other.title }}
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
