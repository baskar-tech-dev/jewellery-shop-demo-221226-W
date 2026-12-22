import products from '@/data/products.json'
import categoriesData from '@/data/categories.json'
import combos from '@/data/combos.json'
import collections from '@/data/collections.json'
import occasions from '@/data/occasions.json'
import festivals from '@/data/festivals.json'

export function useCatalogue() {
  const getCategoryBySlug = (slug) =>
    categoriesData.individualCategories.find((c) => c.slug === slug) ||
    categoriesData.individualCategories[0]

  const getProductsByCategory = (slug) =>
    products.filter(
      (p) => p.categoryId === slug || (p.categoryIds && p.categoryIds.includes(slug))
    )

  const getProductsByCollection = (slug) =>
    products.filter(
      (p) =>
        p.collectionSlug === slug ||
        (p.collectionSlugs && p.collectionSlugs.includes(slug))
    )

  const getProductsByOccasion = (slug) =>
    products.filter((p) => p.occasionSlugs && p.occasionSlugs.includes(slug))

  const getProductsByFestival = (slug) =>
    products.filter((p) => p.festivalSlugs && p.festivalSlugs.includes(slug))

  const getComboById = (id) =>
    combos.find((c) => c.id === id || c.slug === id) || combos[0]

  const getComboComponents = (combo) =>
    (combo?.includedProductCodes || [])
      .map((code) => products.find((p) => p.code === code))
      .filter(Boolean)

  const getCombosByCategory = (slug) => {
    const catProducts = getProductsByCategory(slug).map((p) => p.code)
    return combos.filter((c) =>
      c.includedProductCodes.some((code) => catProducts.includes(code))
    )
  }

  const getCombosByCollection = (slug) =>
    combos.filter((c) => c.collectionSlugs && c.collectionSlugs.includes(slug))

  const getCombosByOccasion = (slug) =>
    combos.filter((c) => c.occasionSlugs && c.occasionSlugs.includes(slug))

  const getCombosByFestival = (slug) =>
    combos.filter((c) => c.festivalSlugs && c.festivalSlugs.includes(slug))

  const getCombosForProduct = (code) =>
    combos.filter((c) => c.includedProductCodes.includes(code))

  const getOccasionBySlug = (slug) =>
    occasions.find((o) => o.slug === slug) || occasions[0]

  const getFestivalBySlug = (slug) =>
    festivals.find((f) => f.slug === slug) || festivals[0]

  const getCollectionBySlug = (slug) =>
    collections.find((c) => c.slug === slug) || collections[0]

  return {
    products,
    categories: categoriesData.individualCategories,
    exploreTiles: categoriesData.exploreTiles,
    catalogGroups: categoriesData.catalogGroups,
    combos,
    collections,
    occasions,
    festivals,
    getCategoryBySlug,
    getProductsByCategory,
    getProductsByCollection,
    getProductsByOccasion,
    getProductsByFestival,
    getComboById,
    getComboComponents,
    getCombosByCategory,
    getCombosByCollection,
    getCombosByOccasion,
    getCombosByFestival,
    getCombosForProduct,
    getOccasionBySlug,
    getFestivalBySlug,
    getCollectionBySlug
  }
}
