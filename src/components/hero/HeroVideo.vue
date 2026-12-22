<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const props = defineProps({
  desktopSrc: { type: String, required: true },
  mobileSrc: { type: String, required: true },
  poster: { type: String, required: true },
  desktopObjectPosition: { type: String, default: '64% 22%' },
  mobileObjectPosition: { type: String, default: '50% 15%' },
  playbackRate: { type: Number, default: 0.6 },
  reducedMotion: { type: Boolean, default: false },
  isVisible: { type: Boolean, default: true }
})

const videoRef = ref(null)
const isMobile = ref(false)
let mq = null

const applyPlaybackRate = () => {
  const el = videoRef.value
  if (!el) return
  el.defaultPlaybackRate = props.playbackRate
  el.playbackRate = props.playbackRate
}

const updateViewport = () => {
  if (typeof window === 'undefined') return
  isMobile.value = window.innerWidth < 768
  nextTick(applyPlaybackRate)
}

watch(
  () => [props.isVisible, props.reducedMotion, props.playbackRate],
  ([visible, reduced]) => {
    const el = videoRef.value
    if (!el) return
    applyPlaybackRate()
    if (reduced || !visible) {
      el.pause()
    } else {
      el.play().catch(() => {})
    }
  }
)

onMounted(() => {
  updateViewport()
  mq = window.matchMedia('(max-width: 767px)')
  mq.addEventListener('change', updateViewport)
  nextTick(applyPlaybackRate)
})

onUnmounted(() => {
  if (mq) mq.removeEventListener('change', updateViewport)
})
</script>

<template>
  <div class="absolute inset-0 overflow-hidden bg-[#F5EBDD]">
    <img
      v-if="reducedMotion"
      :src="poster"
      alt="Sri Varalakshmi Gold & Diamonds South Indian Bridal Campaign"
      fetchpriority="high"
      class="h-full w-full object-cover"
      :style="{ objectPosition: isMobile ? mobileObjectPosition : desktopObjectPosition }"
    />
    <video
      v-else
      ref="videoRef"
      :key="isMobile ? 'mob' : 'desk'"
      autoplay
      loop
      muted
      playsinline
      preload="metadata"
      :poster="poster"
      aria-label="Sri Varalakshmi Gold & Diamonds Cinematic Campaign"
      class="h-full w-full object-cover"
      :style="{ objectPosition: isMobile ? mobileObjectPosition : desktopObjectPosition }"
      @loadedmetadata="applyPlaybackRate"
      @play="applyPlaybackRate"
    >
      <source :src="isMobile ? mobileSrc : desktopSrc" type="video/mp4" />
    </video>
  </div>
</template>
