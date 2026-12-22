<script setup>
import { computed } from 'vue'
import { MessageCircle } from 'lucide-vue-next'
import brand from '@/data/brand.json'

const props = defineProps({
  label: { type: String, default: 'Enquire via WhatsApp' },
  message: {
    type: String,
    default: 'Namaste, I would like to enquire about Sri Varalakshmi Gold & Diamonds collections.'
  },
  variant: { type: String, default: 'gold' } // 'gold' | 'outline' | 'dark'
})

const href = computed(() => {
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(props.message)}`
})

const variantClasses = computed(() => {
  if (props.variant === 'outline') {
    return 'border border-[#B98B51] text-[#34261E] hover:bg-[#B98B51] hover:text-[#F8F4ED]'
  }
  if (props.variant === 'dark') {
    return 'border border-[#D3AD78]/60 bg-[#291B16] text-[#F8F4ED] hover:border-[#D3AD78] hover:bg-[#34261E]'
  }
  return 'bg-[#B98B51] text-[#F8F4ED] hover:bg-[#96703D]'
})
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300"
    :class="variantClasses"
  >
    <MessageCircle class="h-4 w-4 shrink-0" />
    <span>{{ label }}</span>
  </a>
</template>
