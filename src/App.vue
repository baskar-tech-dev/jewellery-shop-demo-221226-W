<script setup>
import LuxuryNavbar from '@/components/layout/LuxuryNavbar.vue'
import LuxuryFooter from '@/components/layout/LuxuryFooter.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#F8F4ED] text-[#34261E]">
    <LuxuryNavbar />
    <main class="flex-1">
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </RouterView>
    </main>
    <LuxuryFooter />
  </div>
</template>
