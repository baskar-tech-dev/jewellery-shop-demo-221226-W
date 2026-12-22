<script setup>
import campaigns from '@/data/campaigns.json'
import brand from '@/data/brand.json'
import { MessageCircle, ArrowRight } from 'lucide-vue-next'

const finalData = campaigns.finalEnquiry
const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
  'Namaste, I would like to enquire about Sri Varalakshmi Gold & Diamonds jewellery.'
)}`
</script>

<template>
  <section aria-label="Final Enquiry" class="bg-[#F5EBDD] py-24 md:py-32 border-t border-[#C18A36]/25">
    <div class="luxury-container">
      <div class="grid grid-cols-1 items-center gap-12 rounded-[2.5rem] bg-[#FFF8ED] p-8 border-2 border-[#C18A36]/35 shadow-xl md:p-14 lg:grid-cols-12">
        <div class="lg:col-span-7 space-y-6">
          <p class="eyebrow-label text-[#8E2026]">{{ finalData.eyebrow }}</p>
          <h2 class="display-section text-[#39251B]">
            {{ finalData.heading }}
          </h2>
          <p class="editorial-body max-w-xl text-[#39251B]/80">
            {{ finalData.description }}
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-temple-gold px-7 py-4 text-xs uppercase tracking-[0.14em]"
            >
              <MessageCircle class="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
            <RouterLink
              to="/contact"
              class="btn-outline-gold px-7 py-4 text-xs uppercase tracking-[0.14em]"
            >
              <span>Book Showroom Visit</span>
              <ArrowRight class="h-4 w-4" />
            </RouterLink>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="aspect-[4/3.6] overflow-hidden rounded-3xl border border-[#C18A36]/35 bg-[#F5EBDD]">
            <img
              :src="finalData.image"
              alt="Sri Varalakshmi Gold & Diamonds Bridal Jewellery Set"
              loading="lazy"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
