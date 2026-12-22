<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import campaigns from '@/data/campaigns.json'
import { prefersReducedMotion } from '@/composables/useScrollReveal'
import HeroVideo from '@/components/hero/HeroVideo.vue'
import HeroContent from '@/components/hero/HeroContent.vue'
import HeroActions from '@/components/hero/HeroActions.vue'
import JewellerySpotlight from '@/components/hero/JewellerySpotlight.vue'

const heroRef = ref(null)
const reducedMotion = ref(prefersReducedMotion())
const isHeroVisible = ref(true)

const hero = campaigns.hero
const videoCfg = hero.videoConfig
const spotlight = hero.spotlight

let ctx = null
let motionQuery = null
let observer = null

const handleMotionChange = (e) => {
  reducedMotion.value = e.matches
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = motionQuery.matches
    motionQuery.addEventListener('change', handleMotionChange)
  }

  if (heroRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        isHeroVisible.value = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(heroRef.value)
  }

  if (!heroRef.value || reducedMotion.value) return
  ctx = gsap.context(() => {
    gsap.from('.hero-entrance', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform'
    })
  }, heroRef.value)
})

onUnmounted(() => {
  if (motionQuery) motionQuery.removeEventListener('change', handleMotionChange)
  if (observer) observer.disconnect()
  if (ctx) ctx.revert()
})
</script>

<template>
  <section
    ref="heroRef"
    aria-label="Cinematic South Indian Gold Jewellery Hero"
    class="relative w-full overflow-hidden bg-[#FFF8ED] pt-0 md:pt-[96px] lg:pt-[112px] lg:flex lg:min-h-[92vh] lg:flex-col lg:justify-center"
  >
    <!-- Mobile & Tablet (< 1024px): Unobstructed Video Stage + Connected Lower Content Panel -->
    <div
      class="relative h-[74svh] min-h-[480px] md:h-[62vh] w-full overflow-hidden lg:absolute lg:inset-x-0 lg:top-[112px] lg:bottom-0 lg:h-auto"
      style="background: linear-gradient(180deg, #EDE0CC 0%, #F5EBDD 45%, #FFF8ED 100%);"
    >
      <div
        class="absolute inset-x-0 top-[76px] bottom-0 md:top-[92px] lg:top-0 overflow-hidden"
        style="-webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 12%, black 100%); mask-image: linear-gradient(to bottom, transparent 0%, black 12%, black 100%);"
      >
        <HeroVideo
          :desktop-src="videoCfg.desktopMp4"
          :mobile-src="videoCfg.mobileMp4"
          :poster="videoCfg.poster"
          :desktop-object-position="videoCfg.desktopObjectPosition"
          :mobile-object-position="videoCfg.mobileObjectPosition"
          :playback-rate="videoCfg.playbackRate ?? 0.6"
          :reduced-motion="reducedMotion"
          :is-visible="isHeroVisible"
        />
      </div>

      <!-- Bottom feather into Ivory on Mobile/Tablet -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 bottom-0 h-28 lg:hidden"
        style="background: linear-gradient(to top, #FFF8ED 0%, rgba(255,248,237,0) 100%);"
      />

      <!-- Desktop (>= 1024px) Left Safe-Area Ivory Gradient -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 hidden lg:block"
        style="
          background: linear-gradient(
            95deg,
            rgba(255, 248, 237, 0.94) 0%,
            rgba(255, 248, 237, 0.72) 25%,
            rgba(255, 248, 237, 0.16) 43%,
            rgba(255, 248, 237, 0) 58%
          );
        "
      />

      <!-- Desktop (>= 1024px) Bottom Feather into Ivory -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 lg:block"
        style="background: linear-gradient(to top, #FFF8ED 0%, rgba(255, 248, 237, 0.78) 38%, rgba(255, 248, 237, 0) 100%);"
      />
    </div>

    <!-- Editorial Content & Supplementary Spotlight -->
    <div class="luxury-container relative z-10 -mt-8 pb-10 lg:mt-0 lg:flex lg:min-h-[74vh] lg:w-full lg:flex-row lg:items-end lg:justify-between lg:pt-12 lg:pb-10">
      <div class="max-w-[540px] space-y-5 lg:my-auto lg:space-y-6">
        <div class="hero-entrance">
          <HeroContent
            :eyebrow="hero.eyebrow"
            :headline-line1="hero.headlineLine1"
            :headline-line2="hero.headlineLine2"
            :subcopy="hero.subcopy"
          />
        </div>
        <div class="hero-entrance">
          <HeroActions
            :primary-label="hero.primaryCta"
            :secondary-label="hero.secondaryCta"
          />
        </div>
      </div>

      <!-- Supplementary Spotlight (Compact Strip below CTAs on Mobile/Tablet, Lower-Right on Desktop) -->
      <div class="hero-entrance mt-6 lg:mt-0 lg:ml-auto">
        <JewellerySpotlight
          :title="spotlight.title"
          :subtitle="spotlight.subtitle"
          :category="spotlight.category"
          :image="spotlight.image"
          :to="spotlight.to"
        />
      </div>
    </div>
  </section>
</template>
