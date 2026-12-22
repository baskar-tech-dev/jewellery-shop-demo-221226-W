<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/composables/useScrollReveal'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  aspectClass: { type: String, default: 'aspect-[4/5]' },
  imgClass: { type: String, default: '' },
  delay: { type: Number, default: 0 },
  curtainColor: { type: String, default: '#EFE3D2' }
})

const wrapRef = ref(null)
const curtainRef = ref(null)
const imgRef = ref(null)
let ctx = null

onMounted(() => {
  if (!wrapRef.value || prefersReducedMotion()) {
    if (curtainRef.value) curtainRef.value.style.display = 'none'
    return
  }

  ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapRef.value,
        start: 'top 86%',
        once: true
      }
    })

    tl.to(curtainRef.value, {
      scaleY: 0,
      duration: 1.05,
      delay: props.delay,
      ease: 'power3.inOut'
    }).fromTo(
      imgRef.value,
      { scale: 1.1 },
      { scale: 1, duration: 1.2, ease: 'power3.out' },
      '<0.1'
    )
  }, wrapRef.value)
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <div ref="wrapRef" class="mask-reveal-wrap" :class="aspectClass">
    <div
      ref="curtainRef"
      class="mask-reveal-curtain"
      :style="{ backgroundColor: curtainColor }"
    />
    <img
      ref="imgRef"
      :src="src"
      :alt="alt"
      loading="lazy"
      class="h-full w-full object-cover transition-transform duration-700 ease-out"
      :class="imgClass"
    />
    <slot />
  </div>
</template>
