<script setup>
import { watch, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  open: { type: Boolean, default: false },
  images: { type: Array, default: () => [] },
  activeIndex: { type: Number, default: 0 },
  caption: { type: String, default: '' }
})

const emit = defineEmits(['close', 'update:activeIndex'])

const prev = () => {
  if (!props.images.length) return
  emit('update:activeIndex', (props.activeIndex - 1 + props.images.length) % props.images.length)
}

const next = () => {
  if (!props.images.length) return
  emit('update:activeIndex', (props.activeIndex + 1) % props.images.length)
}

const onKeyDown = (e) => {
  if (!props.open) return
  if (e.key === 'Escape') emit('close')
  if (e.key === 'ArrowLeft') prev()
  if (e.key === 'ArrowRight') next()
}

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
)

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="page-fade">
      <div
        v-if="open"
        role="dialog"
        aria-modal="true"
        aria-label="Jewellery image lightbox"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#291B16]/95 p-4 md:p-10 backdrop-blur-md"
        @click.self="emit('close')"
      >
        <button
          type="button"
          aria-label="Close gallery"
          class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#D3AD78]/35 text-[#F8F4ED] transition hover:border-[#D3AD78] hover:text-[#D3AD78]"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>

        <button
          v-if="images.length > 1"
          type="button"
          aria-label="Previous image"
          class="absolute left-4 md:left-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#D3AD78]/35 text-[#F8F4ED] transition hover:border-[#D3AD78] hover:text-[#D3AD78]"
          @click="prev"
        >
          <ChevronLeft class="h-5 w-5" />
        </button>

        <div class="max-h-[84vh] max-w-4xl flex flex-col items-center">
          <img
            :src="images[activeIndex]"
            :alt="caption || 'Jewellery gallery view'"
            class="max-h-[76vh] w-auto object-contain border border-[#D3AD78]/20"
          />
          <div class="mt-4 flex items-center gap-4 text-xs tracking-[0.2em] uppercase text-[#D3AD78]">
            <span v-if="caption">{{ caption }}</span>
            <span v-if="images.length > 1">{{ activeIndex + 1 }} / {{ images.length }}</span>
          </div>
        </div>

        <button
          v-if="images.length > 1"
          type="button"
          aria-label="Next image"
          class="absolute right-4 md:right-8 flex h-11 w-11 items-center justify-center rounded-full border border-[#D3AD78]/35 text-[#F8F4ED] transition hover:border-[#D3AD78] hover:text-[#D3AD78]"
          @click="next"
        >
          <ChevronRight class="h-5 w-5" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
