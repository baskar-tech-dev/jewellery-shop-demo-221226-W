<script setup>
const categories13 = [
  { slug: 'necklaces', name: 'Necklaces', tamil: 'நெக்லஸ்', image: '/images/cat-necklaces.jpg', cols: 'md:col-span-4' },
  { slug: 'harams', name: 'Haram', tamil: 'ஹாரம்', image: '/images/cat-haram.jpg', cols: 'md:col-span-4' },
  { slug: 'earrings', name: 'Earrings', tamil: 'காதணி', image: '/images/cat-earrings.jpg', cols: 'md:col-span-2' },
  { slug: 'jhumkas', name: 'Jhumka', tamil: 'ஜிமிக்கி', image: '/images/antique-flatlay.jpg', cols: 'md:col-span-2' },

  { slug: 'bangles', name: 'Bangles', tamil: 'வளையல்', image: '/images/cat-bangles.jpg', cols: 'md:col-span-2' },
  { slug: 'bracelets', name: 'Bracelets', tamil: 'பிரேஸ்லெட்', image: '/images/col-diamond.jpg', cols: 'md:col-span-2' },
  { slug: 'rings', name: 'Rings', tamil: 'மோதிரம்', image: '/images/cat-rings.jpg', cols: 'md:col-span-2' },
  { slug: 'chains', name: 'Chains', tamil: 'சங்கிலி', image: '/images/cat-chains.jpg', cols: 'md:col-span-4' },
  { slug: 'pendants', name: 'Pendants', tamil: 'பதக்கம்', image: '/images/col-pendant.jpg', cols: 'md:col-span-2' },

  { slug: 'temple-jewellery', name: 'Temple Jewellery', tamil: 'கோவில் நகைகள்', image: '/images/col-temple.jpg', cols: 'md:col-span-3' },
  { slug: 'vanki', name: 'Bridal Ornaments', tamil: 'மணப்பெண் நகைகள்', image: '/images/cat-vanki.jpg', cols: 'md:col-span-3' },
  { slug: 'childrens-jewellery', name: 'Kids Jewellery', tamil: 'குழந்தைகள் நகைகள்', image: '/images/everyday-gold.jpg', cols: 'md:col-span-3' },
  { slug: 'mens-jewellery', name: "Men's Jewellery", tamil: 'ஆண்கள் நகைகள்', image: '/images/cat-chains.jpg', cols: 'md:col-span-3' }
]
</script>

<template>
  <section aria-label="Jewellery Category Discovery" class="bg-[#F5EBDD]/65 pt-14 pb-20 md:pt-16 md:pb-28">
    <div class="luxury-container">
      <div class="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p class="eyebrow-label text-[#8E2026]">13 Ornament Categories · நகை வகைகள்</p>
          <h2 class="display-section mt-2 text-[#39251B]">
            Explore <span class="font-editorial italic font-normal text-[#A87935]">Jewellery</span>
          </h2>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <RouterLink
            to="/combos"
            class="text-xs font-bold tracking-[0.16em] uppercase text-[#8E2026] underline decoration-[#C18A36] underline-offset-8"
          >
            Complete Jewellery Sets (16)
          </RouterLink>
          <RouterLink
            to="/jewellery"
            class="btn-outline-gold px-5 py-2.5 text-xs uppercase tracking-[0.12em]"
          >
            Full Directory (A–K)
          </RouterLink>
        </div>
      </div>

      <!-- Balanced 12-Column Editorial Bento Grid (Desktop) + Touch Swipe Strip (Mobile) -->
      <div class="no-scrollbar flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-12 md:auto-rows-[260px] lg:auto-rows-[290px] md:gap-5 md:overflow-visible md:pb-0">
        <RouterLink
          v-for="cat in categories13"
          :key="cat.slug"
          :to="`/category/${cat.slug}`"
          class="group relative flex h-[240px] w-[220px] min-w-[220px] shrink-0 flex-col overflow-hidden rounded-3xl border border-[#C18A36]/25 bg-[#FFF8ED] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#C18A36] hover:shadow-xl md:h-full md:w-auto md:min-w-0"
          :class="cat.cols"
        >
          <div class="min-h-0 flex-1 w-full overflow-hidden rounded-2xl bg-[#F5EBDD]">
            <img
              :src="cat.image"
              :alt="cat.name"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
            />
          </div>
          <div class="mt-3 flex shrink-0 items-baseline justify-between gap-2 px-1">
            <h3 class="font-display text-sm lg:text-base font-extrabold text-[#39251B] group-hover:text-[#8E2026] truncate">
              {{ cat.name }}
            </h3>
            <span class="font-tamil shrink-0 text-[10.5px] font-semibold text-[#A87935]">
              {{ cat.tamil }}
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
