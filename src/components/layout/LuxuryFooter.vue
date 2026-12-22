<script setup>
import { ref } from 'vue'
import brand from '@/data/brand.json'
import { MessageCircle, ArrowUpRight, ChevronDown } from 'lucide-vue-next'

const openGroup = ref('collections')
const toggleGroup = (key) => {
  openGroup.value = openGroup.value === key ? '' : key
}

const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
  'Namaste, I would like to connect with Sri Varalakshmi Gold & Diamonds.'
)}`
</script>

<template>
  <footer class="bg-[#39251B] text-[#FFF8ED] border-t-2 border-[#C18A36]/40">
    <div class="luxury-container py-14 md:py-20">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
        <!-- Brand Identity -->
        <div class="md:col-span-4 space-y-5">
          <RouterLink to="/" class="inline-block">
            <img
              src="/images/logo/logo_with_name.png"
              alt="Sri Varalakshmi Gold & Diamonds"
              class="h-16 md:h-20 lg:h-24 w-auto object-contain"
            />
          </RouterLink>
          <p class="font-tamil text-xs font-semibold text-[#E7AC32]">
            {{ brand.tamilTagline }}
          </p>
          <p class="editorial-body max-w-sm text-sm text-[#FFF8ED]/75">
            Celebrating South Indian goldsmithing heritage—Lakshmi Temple Nakshi, Kasu Malas, Bridal Couture, and everyday 22K gold.
          </p>
          <a
            :href="whatsappHref"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-temple-gold px-5 py-3 text-xs tracking-[0.06em]"
          >
            <MessageCircle class="h-4 w-4" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>

        <!-- Collections & Bridal (Collapsible on Mobile) -->
        <div class="md:col-span-2 border-t border-[#C18A36]/20 pt-4 md:border-t-0 md:pt-0">
          <button
            type="button"
            class="flex w-full items-center justify-between md:pointer-events-none"
            @click="toggleGroup('collections')"
          >
            <span class="eyebrow-label text-[#E7AC32]">Collections</span>
            <ChevronDown class="h-4 w-4 text-[#E7AC32] md:hidden" :class="openGroup === 'collections' ? 'rotate-180' : ''" />
          </button>
          <ul
            class="mt-4 space-y-2.5 text-sm font-medium text-[#FFF8ED]/80"
            :class="openGroup === 'collections' ? 'block' : 'hidden md:block'"
          >
            <li><RouterLink to="/collections/lakshmi-collection" class="hover:text-[#E7AC32]">Lakshmi Collection</RouterLink></li>
            <li><RouterLink to="/collections/temple-nakshi-collection" class="hover:text-[#E7AC32]">Temple Nakshi</RouterLink></li>
            <li><RouterLink to="/collections/kasu-mala-collection" class="hover:text-[#E7AC32]">Kasu Mala</RouterLink></li>
            <li><RouterLink to="/bridal" class="hover:text-[#E7AC32]">Bridal Couture</RouterLink></li>
            <li><RouterLink to="/combos" class="hover:text-[#E7AC32]">Matching Combos</RouterLink></li>
          </ul>
        </div>

        <!-- Festivals & Occasions (Collapsible on Mobile) -->
        <div class="md:col-span-3 border-t border-[#C18A36]/20 pt-4 md:border-t-0 md:pt-0">
          <button
            type="button"
            class="flex w-full items-center justify-between md:pointer-events-none"
            @click="toggleGroup('celebrations')"
          >
            <span class="eyebrow-label text-[#E7AC32]">Festivals &amp; Occasions</span>
            <ChevronDown class="h-4 w-4 text-[#E7AC32] md:hidden" :class="openGroup === 'celebrations' ? 'rotate-180' : ''" />
          </button>
          <ul
            class="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#FFF8ED]/80"
            :class="openGroup === 'celebrations' ? 'grid' : 'hidden md:grid'"
          >
            <li><RouterLink to="/occasions/wedding-muhurtham" class="hover:text-[#E7AC32]">Muhurtham</RouterLink></li>
            <li><RouterLink to="/occasions/seemantham" class="hover:text-[#E7AC32]">Seemantham</RouterLink></li>
            <li><RouterLink to="/festivals/akshaya-tritiya" class="hover:text-[#E7AC32]">Akshaya Tritiya</RouterLink></li>
            <li><RouterLink to="/festivals/deepavali" class="hover:text-[#E7AC32]">Diwali</RouterLink></li>
            <li><RouterLink to="/festivals/pongal" class="hover:text-[#E7AC32]">Pongal</RouterLink></li>
            <li><RouterLink to="/festivals/varalakshmi-vratham" class="hover:text-[#E7AC32]">Varalakshmi</RouterLink></li>
          </ul>
        </div>

        <!-- Showroom & Contact -->
        <div class="md:col-span-3 min-w-0 space-y-3 border-t border-[#C18A36]/20 pt-4 md:border-t-0 md:pt-0">
          <p class="eyebrow-label text-[#E7AC32]">{{ brand.showroom.name }}</p>
          <p class="text-sm text-[#FFF8ED]/80">
            {{ brand.showroom.addressLine1 }}, {{ brand.showroom.addressLine2 }}
          </p>
          <p class="text-xs text-[#E7AC32]">{{ brand.showroom.hours }}</p>
          <p class="text-sm font-semibold text-[#FFF8ED]">
            <a :href="`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`" class="hover:text-[#E7AC32]">
              {{ brand.phoneDisplay }}
            </a>
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-1">
            <a
              v-for="social in brand.social"
              :key="social.label"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 text-xs font-semibold text-[#E7AC32] hover:text-[#FFF8ED]"
            >
              <span>{{ social.label }}</span>
              <ArrowUpRight class="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C18A36]/25 pt-7 text-xs text-[#FFF8ED]/60 sm:flex-row sm:items-center">
        <p>© {{ new Date().getFullYear() }} {{ brand.name }}. All rights reserved.</p>
        <p class="font-semibold tracking-[0.18em] uppercase text-[#E7AC32]/85">
          South Indian Heritage × Contemporary Luxury
        </p>
      </div>
    </div>
  </footer>
</template>
