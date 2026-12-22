<script setup>
import brand from '@/data/brand.json'
import WhatsAppCTA from '@/components/common/WhatsAppCTA.vue'
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'
</script>

<template>
  <div class="pt-36 pb-24 bg-[#F8F4ED]">
    <div class="luxury-container">
      <div class="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-6">
          <p class="eyebrow-label text-[#96703D]">Private Concierge</p>
          <h1 class="display-hero text-[#291B16]">
            Visit Our <span class="italic font-normal text-[#96703D]">Salon</span>
          </h1>
          <p class="editorial-body max-w-lg text-[#34261E]/80">
            Whether you are commissioning a Muhurtham suite or inspecting a specific creation from our archive, our specialists welcome you by appointment or walk-in.
          </p>
          <div class="pt-2">
            <WhatsAppCTA label="Message on WhatsApp" />
          </div>
        </div>

        <div class="lg:col-span-6 border border-[#B98B51]/30 bg-[#EFE3D2]/60 p-8 md:p-12 space-y-8">
          <div class="flex items-start gap-4">
            <MapPin class="h-5 w-5 text-[#96703D] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#96703D]">{{ brand.showroom.name }}</p>
              <p class="mt-2 font-display text-2xl text-[#291B16]">{{ brand.showroom.addressLine1 }}</p>
              <p class="text-sm text-[#34261E]/80">{{ brand.showroom.addressLine2 }}</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Clock class="h-5 w-5 text-[#96703D] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#96703D]">Hours</p>
              <p class="mt-1 text-sm text-[#34261E]/85">{{ brand.showroom.hours }}</p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Phone class="h-5 w-5 text-[#96703D] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#96703D]">Telephone</p>
              <a :href="`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`" class="mt-1 block text-sm text-[#291B16] hover:text-[#96703D]">
                {{ brand.phoneDisplay }}
              </a>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <Mail class="h-5 w-5 text-[#96703D] shrink-0 mt-1" />
            <div>
              <p class="eyebrow-label text-[#96703D]">Email</p>
              <a :href="`mailto:${brand.email}`" class="mt-1 block text-sm text-[#291B16] hover:text-[#96703D]">
                {{ brand.email }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
