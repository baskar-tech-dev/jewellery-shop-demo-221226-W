<script setup>
defineProps({
  sizeClass: { type: String, default: 'h-7 w-10' }
})
</script>

<template>
  <svg
    viewBox="0 0 64 38"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :class="sizeClass"
    aria-hidden="true"
  >
    <path
      d="M32 4C27.5 11.5 26 19.5 32 28C38 19.5 36.5 11.5 32 4Z"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linejoin="round"
    />
    <path
      d="M32 28C22.5 24 18 16 18 9C23.5 12 27.5 19 32 28Z"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
    <path
      d="M32 28C41.5 24 46 16 46 9C40.5 12 36.5 19 32 28Z"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
    <path
      d="M32 28C18.5 28 10 23 6 16C13.5 17 22 21 32 28Z"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linejoin="round"
    />
    <path
      d="M32 28C45.5 28 54 23 58 16C50.5 17 42 21 32 28Z"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linejoin="round"
    />
    <path d="M16 33H48" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
  </svg>
</template>
