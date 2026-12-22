<script setup>
import heritageData from '@/data/heritage.json'
import campaigns from '@/data/campaigns.json'

const heritage = heritageData.heritage
const craft = campaigns.craftsmanship
</script>

<template>
  <section aria-label="Heritage and Craftsmanship" class="bg-[#39251B] py-24 text-[#FFF8ED] md:py-32">
    <div class="luxury-container">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <!-- Left Overlapping Craftsmanship + Brass Lamp Heritage Visuals -->
        <div class="relative lg:col-span-6">
          <div class="overflow-hidden rounded-3xl border border-[#D7B56D]/40 shadow-2xl">
            <div class="aspect-[4/3.4]">
              <img
                :src="craft.image"
                alt="Traditional South Indian Nakshi goldsmithing craftsmanship"
                loading="lazy"
                class="h-full w-full object-cover"
              />
            </div>
          </div>
          <div class="mt-5 w-52 overflow-hidden rounded-2xl border-2 border-[#E7AC32] bg-[#39251B] p-1.5 shadow-2xl sm:absolute sm:-bottom-8 sm:-right-4 sm:mt-0">
            <div class="aspect-[4/3]">
              <img
                :src="heritage.image"
                alt="Brass Kuthuvilakku oil lamp and Kanjeevaram silk heritage"
                loading="lazy"
                class="h-full w-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        <!-- Right Editorial Narrative (Zero Invented History) -->
        <div class="lg:col-span-6 space-y-6 lg:pl-6">
          <p class="eyebrow-label text-[#E7AC32]">Heritage &amp; Craftsmanship</p>
          <h2 class="display-section text-[#FFF8ED]">
            {{ heritage.heading }}
          </h2>
          <p class="font-editorial text-2xl italic leading-snug text-[#D7B56D]">
            “South Indian gold is not merely worn—it is blessed, gifted, and carried forward.”
          </p>
          <p class="editorial-body text-[#FFF8ED]/80">
            {{ heritage.description }}
          </p>

          <div class="grid grid-cols-1 gap-4 border-t border-[#C18A36]/30 pt-6 sm:grid-cols-3">
            <div v-for="pillar in heritageData.whyChooseUs.slice(0, 3)" :key="pillar.label">
              <span class="eyebrow-label text-[#E7AC32]">{{ pillar.label }}</span>
              <p class="mt-1 font-display text-base font-bold text-[#FFF8ED]">{{ pillar.title }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
