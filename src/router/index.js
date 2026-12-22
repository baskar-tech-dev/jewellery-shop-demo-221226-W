import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: 'Sri Varalakshmi Gold & Diamonds — South Indian Heritage & Temple Gold Flagship' }
  },
  {
    path: '/category/:slug',
    name: 'category',
    component: () => import('@/pages/CategoryLandingPage.vue'),
    meta: { title: 'Jewellery Category — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/combos',
    name: 'combos',
    component: () => import('@/pages/CombosIndexPage.vue'),
    meta: { title: 'Complete Jewellery Sets & Combos — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/combos/:id',
    name: 'combo-profile',
    component: () => import('@/pages/ComboProfilePage.vue'),
    meta: { title: 'Jewellery Set Profile — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/occasions',
    name: 'occasions',
    component: () => import('@/pages/OccasionsIndexPage.vue'),
    meta: { title: 'Discover by Occasion — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/occasions/:slug',
    name: 'occasion',
    component: () => import('@/pages/OccasionPage.vue'),
    meta: { title: 'Occasion Collection — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/festivals',
    name: 'festivals',
    component: () => import('@/pages/FestivalsIndexPage.vue'),
    meta: { title: 'Festival Collections — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/festivals/:slug',
    name: 'festival',
    component: () => import('@/pages/FestivalPage.vue'),
    meta: { title: 'Festival Collection — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/collections/:slug',
    name: 'collection',
    component: () => import('@/pages/CollectionPage.vue'),
    meta: { title: 'Collections — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/jewellery',
    name: 'jewellery',
    component: () => import('@/pages/JewelleryIndexPage.vue'),
    meta: { title: 'Jewellery Catalogue — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/jewellery/:code',
    name: 'product',
    component: () => import('@/pages/ProductProfilePage.vue'),
    meta: { title: 'Ornament Profile — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/bridal',
    name: 'bridal',
    component: () => import('@/pages/BridalPage.vue'),
    meta: { title: 'South Indian Bridal Couture — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/AboutPage.vue'),
    meta: { title: 'Our Story — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/showroom',
    name: 'showroom',
    component: () => import('@/pages/ShowroomPage.vue'),
    meta: { title: 'Flagship Showroom — Sri Varalakshmi Gold & Diamonds' }
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: { title: 'Private Concierge — Sri Varalakshmi Gold & Diamonds' }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
