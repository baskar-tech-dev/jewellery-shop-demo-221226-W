import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useScrollReveal(containerRef, setupFn) {
  let ctx = null

  onMounted(() => {
    if (!containerRef.value) return
    if (prefersReducedMotion()) return

    ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger)
    }, containerRef.value)
  })

  onUnmounted(() => {
    if (ctx) ctx.revert()
  })
}
