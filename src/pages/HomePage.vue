<script setup>
import HeroSection from '@/components/sections/HeroSection.vue'
import HeritageRibbon from '@/components/sections/HeritageRibbon.vue'
import ExploreCategories from '@/components/sections/ExploreCategories.vue'
import CollectionGallery from '@/components/sections/CollectionGallery.vue'
import BridalCampaign from '@/components/sections/BridalCampaign.vue'
import OccasionDiscovery from '@/components/sections/OccasionDiscovery.vue'
import FestivalShowcase from '@/components/sections/FestivalShowcase.vue'
import JewelleryShowcase from '@/components/sections/JewelleryShowcase.vue'
import BrandHeritage from '@/components/sections/BrandHeritage.vue'
import ShowroomSection from '@/components/sections/ShowroomSection.vue'
import FinalEnquiry from '@/components/sections/FinalEnquiry.vue'
</script>

<template>
  <div>
    <!-- Section 02: Cinematic Hero (Navbar is Section 01, Footer is Section 12) -->
    <HeroSection />
    <!-- Heritage & Purity Hallmark Ribbon -->
    <HeritageRibbon />
    <!-- Section 03: Jewellery Category Discovery (13 Categories) -->
    <ExploreCategories />
    <!-- Section 04: Signature Collections (10 Collections) -->
    <CollectionGallery />
    <!-- Section 05: Bridal Couture -->
    <BridalCampaign />
    <!-- Section 06: Discover by Occasion -->
    <OccasionDiscovery />
    <!-- Section 07: Discover by Festival -->
    <FestivalShowcase />
    <!-- Section 08: Product Highlights -->
    <JewelleryShowcase />
    <!-- Section 09: Heritage & Craftsmanship -->
    <BrandHeritage />
    <!-- Section 10: Showroom Experience -->
    <ShowroomSection />
    <!-- Section 11: Customer Enquiry -->
    <FinalEnquiry />
  </div>
</template>
