<script setup>
import collections from '@/data/collections.json'
import { ArrowUpRight, ArrowRight } from 'lucide-vue-next'

const sig = collections.filter((c) => c.kind === 'signature')
</script>

<template>
  <section aria-label="Signature Collections" class="bg-[#FFF8ED] py-24 md:py-32">
    <div class="luxury-container">
      <div class="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="eyebrow-label text-[#8E2026]">Ten Signature Chapters</p>
          <h2 class="display-section mt-2 text-[#39251B]">
            Signature <span class="font-editorial italic font-normal text-[#C18A36]">Collections</span>
          </h2>
        </div>
        <p class="editorial-body max-w-md text-[#39251B]/75">
          Lakshmi, Temple Nakshi, Kasu Mala, Mango, Peacock, Kemp, Palakka, Antique, Emerald, and Ruby—each presented with its own editorial rhythm.
        </p>
      </div>

      <!-- Row 1: Asymmetric 3-piece campaign (01 Tall Maroon, 02 Wide Espresso, 03 Ivory Frame) -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-12">
        <!-- 01. Lakshmi Collection -->
        <RouterLink
          :to="`/collections/${sig[0].slug}`"
          class="group relative overflow-hidden rounded-3xl bg-[#681E27] md:col-span-5 md:row-span-2"
        >
          <img :src="sig[0].heroImage" :alt="sig[0].title" loading="lazy" class="h-full w-full min-h-[380px] object-cover transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#39251B]/95 via-[#681E27]/30 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 p-7 text-[#FFF8ED]">
            <span class="eyebrow-label text-[#E7AC32]">{{ sig[0].chapter }} · {{ sig[0].subtitle }}</span>
            <div class="mt-1 flex items-center justify-between">
              <h3 class="font-display text-3xl font-extrabold">{{ sig[0].title }}</h3>
              <ArrowUpRight class="h-5 w-5 text-[#E7AC32]" />
            </div>
            <p class="mt-2 text-sm text-[#FFF8ED]/80">{{ sig[0].description }}</p>
          </div>
        </RouterLink>

        <!-- 02. Temple Nakshi Collection -->
        <RouterLink
          :to="`/collections/${sig[1].slug}`"
          class="group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl bg-[#39251B] p-6 text-[#FFF8ED] sm:grid-cols-12 md:col-span-7"
        >
          <div class="sm:col-span-6 space-y-3">
            <span class="eyebrow-label text-[#E7AC32]">{{ sig[1].chapter }} · {{ sig[1].subtitle }}</span>
            <h3 class="font-display text-2xl font-extrabold">{{ sig[1].title }}</h3>
            <p class="text-xs leading-relaxed text-[#FFF8ED]/80">{{ sig[1].description }}</p>
            <span class="inline-flex items-center gap-1.5 text-xs font-bold text-[#E7AC32]">
              <span>Explore Collection</span>
              <ArrowRight class="h-3.5 w-3.5" />
            </span>
          </div>
          <div class="sm:col-span-6 aspect-[4/3.4] overflow-hidden rounded-2xl">
            <img :src="sig[1].heroImage" :alt="sig[1].title" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </RouterLink>

        <!-- 03. Kasu Mala & 04. Mango -->
        <RouterLink
          :to="`/collections/${sig[2].slug}`"
          class="group relative overflow-hidden rounded-3xl border border-[#C18A36]/30 bg-[#F5EBDD] p-5 md:col-span-3 flex flex-col justify-between"
        >
          <div class="aspect-square overflow-hidden rounded-2xl bg-white">
            <img :src="sig[2].heroImage" :alt="sig[2].title" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div class="mt-4">
            <span class="eyebrow-label text-[#8E2026]">{{ sig[2].chapter }}</span>
            <h3 class="mt-1 font-display text-xl font-extrabold text-[#39251B]">{{ sig[2].title }}</h3>
          </div>
        </RouterLink>

        <RouterLink
          :to="`/collections/${sig[3].slug}`"
          class="group relative overflow-hidden rounded-3xl border-2 border-[#C18A36]/30 bg-white p-5 md:col-span-4 flex flex-col justify-between"
        >
          <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-[#FFF8ED]">
            <img :src="sig[3].heroImage" :alt="sig[3].title" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div class="mt-4">
            <span class="eyebrow-label text-[#A87935]">{{ sig[3].chapter }} · {{ sig[3].subtitle }}</span>
            <div class="mt-1 flex items-center justify-between">
              <h3 class="font-display text-xl font-extrabold text-[#39251B]">{{ sig[3].title }}</h3>
              <ArrowUpRight class="h-4 w-4 text-[#C18A36]" />
            </div>
          </div>
        </RouterLink>
      </div>

      <!-- Row 2: Varied Emerald, Kemp, Palakka, Antique, Emerald, Ruby Strip -->
      <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
        <!-- 05. Peacock Collection (Emerald Accent Banner) -->
        <RouterLink
          :to="`/collections/${sig[4].slug}`"
          class="group relative overflow-hidden rounded-3xl bg-[#174D3A] p-6 text-[#FFF8ED] md:col-span-6 flex items-center gap-6"
        >
          <div class="w-32 sm:w-40 shrink-0 aspect-square overflow-hidden rounded-2xl border border-[#D7B56D]/40 bg-white">
            <img :src="sig[4].heroImage" :alt="sig[4].title" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div class="min-w-0 space-y-2">
            <span class="eyebrow-label text-[#E7AC32]">{{ sig[4].chapter }} · {{ sig[4].subtitle }}</span>
            <h3 class="font-display text-xl lg:text-2xl font-extrabold">{{ sig[4].title }}</h3>
            <p class="text-xs text-[#FFF8ED]/80 line-clamp-2">{{ sig[4].description }}</p>
          </div>
        </RouterLink>

        <!-- 06. Kemp Collection (Kumkum Banner) -->
        <RouterLink
          :to="`/collections/${sig[5].slug}`"
          class="group relative overflow-hidden rounded-3xl bg-[#8E2026] p-6 text-[#FFF8ED] md:col-span-6 flex items-center gap-6"
        >
          <div class="w-32 sm:w-40 shrink-0 aspect-square overflow-hidden rounded-2xl border border-[#D7B56D]/40 bg-white">
            <img :src="sig[5].heroImage" :alt="sig[5].title" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div class="min-w-0 space-y-2">
            <span class="eyebrow-label text-[#E7AC32]">{{ sig[5].chapter }} · {{ sig[5].subtitle }}</span>
            <h3 class="font-display text-xl lg:text-2xl font-extrabold">{{ sig[5].title }}</h3>
            <p class="text-xs text-[#FFF8ED]/80 line-clamp-2">{{ sig[5].description }}</p>
          </div>
        </RouterLink>
      </div>

      <!-- Row 3: Horizontal Swipeable Editorial Strip for Collections 07-10 (Palakka, Antique, Emerald, Ruby) -->
      <div class="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
        <RouterLink
          v-for="col in sig.slice(6)"
          :key="col.slug"
          :to="`/collections/${col.slug}`"
          class="group w-[260px] shrink-0 rounded-2xl border border-[#C18A36]/25 bg-[#F5EBDD]/60 p-4 transition hover:border-[#C18A36] hover:bg-white md:w-auto"
        >
          <div class="aspect-[16/10] overflow-hidden rounded-xl bg-[#39251B]">
            <img :src="col.heroImage" :alt="col.title" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div class="mt-3 flex items-baseline justify-between">
            <div>
              <span class="eyebrow-label text-[#A87935]">{{ col.chapter }}</span>
              <h3 class="font-display text-lg font-extrabold text-[#39251B] group-hover:text-[#8E2026]">
                {{ col.title }}
              </h3>
            </div>
            <ArrowUpRight class="h-4 w-4 text-[#8E2026]" />
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
