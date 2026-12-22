<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, X, MessageCircle, ChevronDown } from 'lucide-vue-next'
import brand from '@/data/brand.json'
import collections from '@/data/collections.json'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)
const dropdownOpen = ref(false)

const previewCollections = computed(() =>
  collections.filter((c) => c.kind === 'signature').slice(0, 4)
)

const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
  'Namaste, I would like to enquire about Sri Varalakshmi Gold & Diamonds collections.'
)}`

const onScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-out"
    :class="scrolled ? 'px-3 pt-2.5 lg:px-8 lg:pt-4' : 'px-3 pt-2.5 lg:px-0 lg:pt-0'"
  >
    <div
      class="relative mx-auto flex items-center justify-between transition-all duration-500"
      :class="[
        scrolled
          ? 'max-w-[1440px] rounded-full bg-[#FFF8ED]/95 backdrop-blur-xl border border-[#C18A36]/35 px-4 py-2 shadow-[0_14px_38px_rgba(57,37,27,0.10)] lg:px-8'
          : 'max-w-[1440px] rounded-full bg-[#FFF8ED]/95 backdrop-blur-xl border border-[#C18A36]/35 px-4 py-2 shadow-[0_14px_38px_rgba(57,37,27,0.10)] lg:rounded-none lg:bg-transparent lg:backdrop-blur-none lg:border-transparent lg:shadow-none lg:px-10 lg:py-5'
      ]"
    >
      <!-- Left: Brand Logo -->
      <RouterLink
        to="/"
        class="group flex items-center shrink-0 focus-visible:outline-1 focus-visible:outline-[#C18A36]"
      >
        <img
          src="/images/logo/logo_with_name.png"
          alt="Sri Varalakshmi Gold & Diamonds"
          class="h-12 sm:h-14 md:h-16 lg:h-[72px] w-auto object-contain drop-shadow-[0_1px_2px_rgba(57,37,27,0.16)]"
        />
      </RouterLink>

      <!-- Centre: Desktop Navigation with Collections Visual Preview Dropdown -->
      <nav
        aria-label="Primary navigation"
        class="hidden lg:flex items-center gap-4 xl:gap-6 rounded-full px-4 xl:px-5 py-2"
        :class="scrolled ? '' : 'bg-[#FFF8ED]/80 backdrop-blur-md'"
      >
        <template v-for="item in brand.navigation" :key="item.to">
          <div
            v-if="item.label === 'Collections'"
            class="relative"
            @mouseenter="dropdownOpen = true"
            @mouseleave="dropdownOpen = false"
          >
            <button
              type="button"
              class="inline-flex items-center gap-1 text-[13px] font-semibold tracking-[0.02em] text-[#39251B] transition-colors hover:text-[#8E2026]"
              @click="dropdownOpen = !dropdownOpen"
            >
              <span>Collections</span>
              <ChevronDown class="h-3.5 w-3.5 transition-transform" :class="dropdownOpen ? 'rotate-180' : ''" />
            </button>

            <div
              v-if="dropdownOpen"
              class="absolute left-1/2 top-full pt-4 -translate-x-1/2 w-[560px]"
            >
              <div class="rounded-3xl border border-[#C18A36]/35 bg-[#FFF8ED] p-5 shadow-2xl">
                <div class="mb-3 flex items-center justify-between border-b border-[#C18A36]/20 pb-2">
                  <span class="eyebrow-label text-[#8E2026]">Signature Collections</span>
                  <RouterLink
                    to="/collections/lakshmi-collection"
                    class="text-xs font-bold text-[#A87935] hover:text-[#39251B]"
                    @click="dropdownOpen = false"
                  >
                    Explore All →
                  </RouterLink>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <RouterLink
                    v-for="col in previewCollections"
                    :key="col.slug"
                    :to="`/collections/${col.slug}`"
                    class="group flex items-center gap-3 rounded-2xl p-2 transition hover:bg-[#F5EBDD]"
                    @click="dropdownOpen = false"
                  >
                    <img
                      :src="col.heroImage"
                      :alt="col.title"
                      class="h-14 w-14 shrink-0 rounded-xl object-cover border border-[#C18A36]/25"
                    />
                    <div>
                      <p class="font-display text-sm font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
                        {{ col.title }}
                      </p>
                      <p class="text-[11px] text-[#39251B]/70 line-clamp-1">{{ col.subtitle }}</p>
                    </div>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>

          <RouterLink
            v-else
            :to="item.to"
            class="relative whitespace-nowrap text-[12.5px] xl:text-[13px] font-semibold tracking-[0.02em] text-[#39251B] transition-colors duration-300 hover:text-[#8E2026] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#C18A36] after:transition-all after:duration-300 hover:after:w-full"
            :class="route.path === item.to ? 'after:!w-full text-[#8E2026]' : ''"
          >
            {{ item.label }}
          </RouterLink>
        </template>
      </nav>

      <!-- Right: Desktop WhatsApp CTA + Mobile WhatsApp Shortcut & Menu -->
      <div class="flex items-center gap-2.5">
        <a
          :href="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Enquiry"
          class="flex h-10 w-10 items-center justify-center rounded-full bg-[#C18A36] text-white shadow-md transition hover:bg-[#A87935] sm:hidden"
        >
          <MessageCircle class="h-4 w-4" />
        </a>

        <a
          :href="whatsappHref"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden sm:inline-flex whitespace-nowrap shrink-0 btn-temple-gold px-4 xl:px-5 py-2.5 text-xs tracking-[0.04em]"
        >
          <MessageCircle class="h-3.5 w-3.5" />
          <span>WhatsApp Enquiry</span>
        </a>

        <button
          type="button"
          :aria-label="mobileOpen ? 'Close navigation menu' : 'Open navigation menu'"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-[#C18A36]/45 bg-[#FFF8ED]/95 text-[#39251B] lg:hidden"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" class="h-5 w-5" />
          <Menu v-else class="h-5 w-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Full-Screen Navigation -->
    <Transition name="page-fade">
      <div
        v-if="mobileOpen"
        class="fixed inset-0 top-[84px] z-30 flex flex-col justify-between bg-[#FFF8ED] px-6 py-8 lg:hidden overflow-y-auto"
      >
        <div class="space-y-3.5">
          <RouterLink
            v-for="item in brand.navigation"
            :key="item.to"
            :to="item.to"
            class="block border-b border-[#C18A36]/20 pb-3.5 font-display text-2xl font-extrabold text-[#39251B] transition hover:text-[#8E2026]"
            @click="mobileOpen = false"
          >
            {{ item.label }}
          </RouterLink>
          <RouterLink
            to="/combos"
            class="block border-b border-[#C18A36]/20 pb-3.5 font-display text-2xl font-extrabold text-[#8E2026]"
            @click="mobileOpen = false"
          >
            Jewellery Combos
          </RouterLink>
        </div>

        <div class="mt-8 space-y-4 border-t border-[#C18A36]/25 pt-6">
          <p class="font-tamil text-sm font-bold text-[#A87935]">{{ brand.tamilTagline }}</p>
          <p class="text-sm text-[#39251B]/80">
            {{ brand.showroom.addressLine1 }}, {{ brand.showroom.addressLine2 }}
          </p>
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-temple-gold w-full justify-center py-4 text-xs uppercase tracking-[0.14em]"
          >
            <MessageCircle class="h-4 w-4" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
