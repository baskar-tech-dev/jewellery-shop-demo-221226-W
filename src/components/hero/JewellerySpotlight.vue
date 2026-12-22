<script setup>
import { ArrowUpRight } from 'lucide-vue-next'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  to: { type: String, required: true }
})
</script>

<template>
  <RouterLink
    :to="to"
    class="group flex items-center gap-3.5 rounded-2xl border border-[#A87935]/45 bg-[#FFF8ED]/92 p-2.5 pr-4 shadow-[0_12px_32px_rgba(57,37,27,0.12)] backdrop-blur-md transition duration-300 hover:border-[#8E2026] hover:bg-[#FFF8ED] max-w-full sm:max-w-[320px]"
  >
    <img
      :src="image"
      :alt="title"
      class="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-xl object-cover border border-[#C18A36]/30"
    />
    <div class="min-w-0 flex-1">
      <p class="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#A87935] truncate">
        {{ category }}
      </p>
      <p class="mt-0.5 font-display text-sm font-extrabold text-[#39251B] group-hover:text-[#8E2026] truncate">
        {{ title }}
      </p>
      <p class="text-[11px] text-[#39251B]/75 truncate">{{ subtitle }}</p>
    </div>
    <ArrowUpRight class="h-4 w-4 shrink-0 text-[#8E2026] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
  </RouterLink>
</template>
