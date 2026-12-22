<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import LightboxModal from '@/components/common/LightboxModal.vue'
import { ZoomIn, ArrowLeft, ArrowRight } from 'lucide-vue-next'

const route = useRoute()
const {
  products,
  collections,
  occasions,
  getCombosForProduct
} = useCatalogue()

const product = computed(() => {
  return products.find((p) => p.code === route.params.code) || products[0]
})

const productCollections = computed(() => {
  const slugs = product.value.collectionSlugs || (product.value.collectionSlug ? [product.value.collectionSlug] : [])
  return slugs.map((s) => collections.find((c) => c.slug === s)).filter(Boolean)
})

const productOccasions = computed(() => {
  return (product.value.occasionSlugs || [])
    .map((s) => occasions.find((o) => o.slug === s))
    .filter(Boolean)
})

const productCombos = computed(() => getCombosForProduct(product.value.code))

const gallery = computed(() => {
  return [product.value.mainImage, product.value.altImage, product.value.craftImage].filter(Boolean)
})

const activeIdx = ref(0)
const zoomActive = ref(false)
const zoomOrigin = ref('50% 50%')
const lightboxOpen = ref(false)

watch(
  () => route.params.code,
  () => {
    activeIdx.value = 0
    zoomActive.value = false
  }
)

const handleMouseMove = (e) => {
  if (!zoomActive.value) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  zoomOrigin.value = `${x}% ${y}%`
}

const similarProducts = computed(() => {
  return products
    .filter((p) => p.code !== product.value.code && p.categoryId === product.value.categoryId)
    .slice(0, 3)
})
</script>

<template>
  <div class="pt-28 pb-20 md:pt-36 md:pb-28 bg-[#FFF8ED]">
    <div class="luxury-container">
      <!-- Breadcrumb -->
      <div class="mb-8 flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-[#A87935]">
        <RouterLink to="/jewellery" class="inline-flex items-center gap-1.5 hover:text-[#39251B]">
          <ArrowLeft class="h-3.5 w-3.5" />
          <span>Jewellery Catalogue</span>
        </RouterLink>
        <span>/</span>
        <RouterLink :to="`/category/${product.categoryId}`" class="hover:text-[#39251B]">
          {{ product.category }}
        </RouterLink>
        <span>/</span>
        <span>{{ product.code }}</span>
      </div>

      <!-- Image-First Editorial Grid -->
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-7 space-y-4">
          <!-- Mobile Touch-Swipeable Full-Width Gallery -->
          <div class="md:hidden">
            <div class="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-2xl">
              <div
                v-for="(img, idx) in gallery"
                :key="'mob-' + img + idx"
                class="w-full shrink-0 snap-center aspect-[4/4.3] overflow-hidden rounded-2xl border border-[#C18A36]/30 bg-[#F5EBDD]"
                @click="activeIdx = idx; lightboxOpen = true"
              >
                <img :src="img" :alt="`${product.name} angle ${idx + 1}`" class="h-full w-full object-cover" />
              </div>
            </div>
            <p class="mt-2 text-center text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A87935]">
              Swipe for angles · Tap to zoom
            </p>
          </div>

          <!-- Desktop Interactive Zoom Gallery -->
          <div
            class="hidden md:block relative aspect-[4/4.5] overflow-hidden rounded-3xl border border-[#C18A36]/30 bg-[#F5EBDD] cursor-zoom-in"
            @mouseenter="zoomActive = true"
            @mouseleave="zoomActive = false"
            @mousemove="handleMouseMove"
            @click="lightboxOpen = true"
          >
            <img
              :src="gallery[activeIdx]"
              :alt="product.name"
              class="h-full w-full object-cover transition-transform duration-300 ease-out"
              :style="{
                transform: zoomActive ? 'scale(1.65)' : 'scale(1)',
                transformOrigin: zoomOrigin
              }"
            />
            <button
              type="button"
              aria-label="Open fullscreen gallery"
              class="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-[#39251B]/85 px-4 py-2 text-[10px] font-bold tracking-[0.18em] uppercase text-[#FFF8ED]"
              @click.stop="lightboxOpen = true"
            >
              <ZoomIn class="h-3.5 w-3.5 text-[#E7AC32]" />
              <span>Inspect Zoom</span>
            </button>
          </div>

          <div class="hidden md:grid grid-cols-3 gap-4">
            <button
              v-for="(img, idx) in gallery"
              :key="img + idx"
              type="button"
              class="aspect-[4/3] overflow-hidden rounded-xl border-2 transition-all"
              :class="idx === activeIdx ? 'border-[#8E2026] opacity-100' : 'border-transparent opacity-65 hover:opacity-100'"
              @click="activeIdx = idx"
            >
              <img :src="img" :alt="`${product.name} angle ${idx + 1}`" class="h-full w-full object-cover" />
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 space-y-7">
          <div class="flex items-center justify-between border-b border-[#C18A36]/25 pb-4">
            <span class="eyebrow-label text-[#8E2026]">{{ product.category }}</span>
            <span class="text-xs font-extrabold tracking-[0.18em] text-[#A87935]">{{ product.code }}</span>
          </div>

          <h1 class="display-section text-[#39251B]">{{ product.name }}</h1>

          <p v-if="product.designStyle" class="text-xs font-bold tracking-[0.16em] uppercase text-[#174D3A]">
            Style: {{ product.designStyle }}
          </p>

          <p class="editorial-body text-[#39251B]/85">{{ product.description }}</p>

          <!-- Purity & Weight -->
          <div class="grid grid-cols-2 gap-6 border-y border-[#C18A36]/25 py-5">
            <div>
              <p class="eyebrow-label text-[#A87935]">Purity</p>
              <p class="mt-1 font-display text-xl font-extrabold text-[#39251B]">{{ product.purity }}</p>
            </div>
            <div>
              <p class="eyebrow-label text-[#A87935]">Approx. Weight</p>
              <p class="mt-1 font-display text-xl font-extrabold text-[#39251B]">{{ product.weight }}</p>
            </div>
          </div>

          <!-- Collections -->
          <div v-if="productCollections.length" class="space-y-2">
            <p class="eyebrow-label text-[#A87935]">Related Collections</p>
            <div class="flex flex-wrap gap-2">
              <RouterLink
                v-for="col in productCollections"
                :key="col.slug"
                :to="`/collections/${col.slug}`"
                class="rounded-full border border-[#C18A36]/40 bg-[#F5EBDD] px-3.5 py-1.5 text-xs font-bold text-[#39251B] hover:border-[#8E2026]"
              >
                {{ col.title }}
              </RouterLink>
            </div>
          </div>

          <!-- Occasion Suitability -->
          <div v-if="productOccasions.length" class="space-y-2">
            <p class="eyebrow-label text-[#A87935]">Occasion Suitability</p>
            <div class="flex flex-wrap gap-2">
              <RouterLink
                v-for="occ in productOccasions"
                :key="occ.slug"
                :to="`/occasions/${occ.slug}`"
                class="rounded-full border border-[#174D3A]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#174D3A] hover:bg-[#174D3A] hover:text-white"
              >
                {{ occ.title }}
              </RouterLink>
            </div>
          </div>

          <!-- Combo Associations -->
          <div v-if="productCombos.length" class="space-y-2">
            <p class="eyebrow-label text-[#A87935]">Featured in Matching Sets</p>
            <div class="flex flex-wrap gap-2">
              <RouterLink
                v-for="cmb in productCombos"
                :key="cmb.id"
                :to="`/combos/${cmb.id}`"
                class="inline-flex items-center gap-1.5 rounded-full bg-[#39251B] px-4 py-1.5 text-xs font-bold text-[#E7AC32] hover:bg-[#8E2026]"
              >
                <span>{{ cmb.title }}</span>
                <ArrowRight class="h-3 w-3" />
              </RouterLink>
            </div>
          </div>

          <div class="pt-2">
            <WhatsAppCTA
              :label="`Enquire About ${product.code}`"
              :message="`Namaste, I would like to enquire about ${product.name} (${product.code}) at Sri Varalakshmi Gold & Diamonds.`"
            />
          </div>
        </div>
      </div>

      <!-- Related Jewellery -->
      <div v-if="similarProducts.length" class="mt-24 border-t border-[#C18A36]/25 pt-16">
        <div class="mb-10 flex items-end justify-between">
          <div>
            <p class="eyebrow-label text-[#8E2026]">More in {{ product.category }}</p>
            <h2 class="display-section mt-2 text-[#39251B]">Related Jewellery</h2>
          </div>
          <RouterLink :to="`/category/${product.categoryId}`" class="text-xs font-bold tracking-[0.18em] uppercase text-[#8E2026]">
            View Category
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <RouterLink
            v-for="item in similarProducts"
            :key="item.code"
            :to="`/jewellery/${item.code}`"
            class="group rounded-2xl border border-[#C18A36]/25 bg-white p-4"
          >
            <div class="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#F5EBDD]">
              <img :src="item.mainImage" :alt="item.name" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div class="mt-3 flex items-baseline justify-between">
              <h3 class="font-display text-lg font-extrabold text-[#39251B] group-hover:text-[#8E2026]">{{ item.name }}</h3>
              <span class="shrink-0 whitespace-nowrap text-xs font-bold text-[#A87935]">{{ item.code }}</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <LightboxModal
      :open="lightboxOpen"
      :images="gallery"
      v-model:activeIndex="activeIdx"
      :caption="`${product.name} · ${product.code}`"
      @close="lightboxOpen = false"
    />
  </div>
</template>
