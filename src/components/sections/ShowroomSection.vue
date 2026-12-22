<script setup>
import brand from '@/data/brand.json'
import { MapPin, Clock, Phone, ArrowUpRight } from 'lucide-vue-next'
</script>

<template>
  <section aria-label="Showroom" class="bg-[#FFF8ED] py-24 md:py-32">
    <div class="luxury-container">
      <div class="mb-14 max-w-3xl space-y-4">
        <p class="eyebrow-label text-[#8E2026]">{{ brand.showroom.name }}</p>
        <h2 class="display-section text-[#39251B]">
          EXPERIENCE THE GRANDEUR IN PERSON.
        </h2>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div class="overflow-hidden rounded-3xl border border-[#C18A36]/30 shadow-lg sm:col-span-2">
            <div class="aspect-[16/9]">
              <img
                src="/images/showroom-exterior.jpg"
                alt="Sri Varalakshmi Gold & Diamonds Flagship Exterior"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>
          </div>
          <div class="overflow-hidden rounded-2xl border border-[#C18A36]/30 shadow-md sm:col-span-2">
            <div class="aspect-[16/7]">
              <img
                src="/images/showroom-interior.jpg"
                alt="Sri Varalakshmi Gold & Diamonds Showroom Interior"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 rounded-3xl border-2 border-[#C18A36]/35 bg-[#F5EBDD] p-8 md:p-10 space-y-6">
          <div class="flex items-start gap-4">
            <MapPin class="h-5 w-5 text-[#8E2026] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#A87935]">Address</p>
              <p class="mt-1 font-display text-xl font-extrabold text-[#39251B]">
                {{ brand.showroom.addressLine1 }}
              </p>
              <p class="text-sm text-[#39251B]/80">{{ brand.showroom.addressLine2 }}</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Clock class="h-5 w-5 text-[#8E2026] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#A87935]">Opening Hours</p>
              <p class="mt-1 text-sm font-medium text-[#39251B]">{{ brand.showroom.hours }}</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Phone class="h-5 w-5 text-[#8E2026] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#A87935]">Showroom Desk</p>
              <a
                :href="`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`"
                class="mt-1 block text-base font-bold text-[#39251B] hover:text-[#8E2026]"
              >
                {{ brand.phoneDisplay }}
              </a>
            </div>
          </div>

          <div class="pt-2">
            <a
              :href="brand.showroom.directionsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-temple-gold px-7 py-3.5 text-xs uppercase tracking-[0.12em]"
            >
              <span>Get Directions</span>
              <ArrowUpRight class="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
