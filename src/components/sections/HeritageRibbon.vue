<script setup>
const hallmarks = [
  { text: '916 BIS Hallmarked', accent: '22K Pure Gold' },
  { text: 'Handcrafted Temple Nakshi', accent: 'Master Karigars' },
  { text: 'கலைநயம் · பாரம்பரியம்', accent: 'South Indian Heritage', isTamil: true },
  { text: '100% Zero-Deduction Exchange', accent: 'Lifetime Purity Guarantee' },
  { text: 'Insured Heritage Delivery', accent: 'Tamper-Proof Packaging' }
]
</script>

<template>
  <div
    aria-label="Heritage and Purity Hallmarks"
    class="relative overflow-hidden border-y border-[#C18A36]/25 bg-gradient-to-r from-[#FFF8ED] via-[#F6EBD8] to-[#FFF8ED] py-4"
  >
    <!-- Subtle top & bottom inner champagne sheen -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D7B56D]/70 to-transparent"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D7B56D]/50 to-transparent"
    />

    <!-- Edge fade masks -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FFF8ED] to-transparent md:w-24"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FFF8ED] to-transparent md:w-24"
    />

    <!-- Marquee Track -->
    <div class="heritage-marquee-track flex w-max items-center">
      <div
        v-for="pass in 2"
        :key="pass"
        :aria-hidden="pass === 2 ? 'true' : undefined"
        class="flex shrink-0 items-center"
      >
        <div
          v-for="(item, idx) in hallmarks"
          :key="`${pass}-${idx}`"
          class="flex items-center gap-6 px-6 md:gap-8 md:px-8"
        >
          <div class="flex items-center gap-3">
            <span
              class="font-display text-[11px] font-bold tracking-[0.2em] uppercase text-[#39251B]"
              :class="item.isTamil ? 'font-tamil tracking-[0.08em]' : ''"
            >
              {{ item.text }}
            </span>
            <span class="h-1 w-1 rounded-full bg-[#C18A36]" />
            <span class="font-editorial italic text-sm text-[#8E2026]">
              {{ item.accent }}
            </span>
          </div>

          <!-- Temple Gold Diamond Motif -->
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            class="h-3.5 w-3.5 shrink-0 text-[#C18A36]"
            fill="currentColor"
          >
            <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes heritageScroll {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.heritage-marquee-track {
  animation: heritageScroll 36s linear infinite;
}

.heritage-marquee-track:hover {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .heritage-marquee-track {
    animation: none;
    flex-wrap: wrap;
    width: 100%;
    justify-content: center;
  }
}
</style>
