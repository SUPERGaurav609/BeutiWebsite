import { resolveMediaUrl } from './api'

export function normalizeStoreProduct(raw) {
  if (!raw) return null

  const rawImages = Array.isArray(raw.images) ? raw.images.filter(Boolean) : []
  const gallery =
    rawImages.length > 0
      ? rawImages.map((img) => resolveMediaUrl(img))
      : [resolveMediaUrl(raw.image)]

  const price = Number(raw.price || 0)
  const originalPrice = Number(raw.mrp || raw.originalPrice || price)
  const categoryName = raw.category?.name || raw.categoryName || 'Skincare'
  const categorySlug =
    raw.category?.slug ||
    raw.categorySlug ||
    categoryName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')

  const keyIngredients = Array.isArray(raw.keyIngredients)
    ? raw.keyIngredients
    : []
  const benefits = Array.isArray(raw.benefits) ? raw.benefits : []
  const concerns = Array.isArray(raw.concerns) ? raw.concerns : []

  const highlight =
    raw.highlight ||
    (keyIngredients.length > 0
      ? keyIngredients.slice(0, 2).join(' + ')
      : raw.skinType || 'Dermatologically Tested')

  const howToUseLines =
    typeof raw.howToUse === 'string' && raw.howToUse.trim()
      ? raw.howToUse
          .split(/\r?\n|\.\s+/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [
          'Cleanse gently and pat dry with a soft towel.',
          `Apply ${raw.name} evenly as part of your daily ritual.`,
        ]

  return {
    id: String(raw._id || raw.id || raw.sku),
    sku: raw.sku || '',
    name: raw.name || 'Outline Belle Product',
    brand: raw.brand || 'Outline Belle',
    categorySlug,
    categoryName,
    subCategory: raw.subCategoryName || raw.skinType || 'Skincare',
    skinType: raw.skinType || 'All Skin Types',
    shelfLife: raw.shelfLife || '24 Months',
    isDermatologicallyTested: raw.isDermatologicallyTested ?? true,
    isParabenFree: raw.isParabenFree ?? true,
    isCrueltyFree: raw.isCrueltyFree ?? true,
    soldCount: Number(raw.soldCount || 0),
    stock: typeof raw.stock === 'number' ? raw.stock : 0,
    isBestSeller: Boolean(raw.isBestSeller),
    shippingType: raw.shippingType === 'paid' ? 'paid' : 'free',
    shippingCharge:
      raw.shippingType === 'paid'
        ? Math.max(0, Number(raw.shippingCharge) || 0)
        : 0,
    badge:
      raw.isBestSeller || raw.soldCount > 20
        ? 'Best Seller'
        : raw.stock > 0 && raw.stock <= 5
          ? 'Limited Stock'
          : 'New',
    rating: Number(raw.rating || 4.8),
    reviews: raw.reviews || 'Verified Formula',
    price,
    originalPrice: originalPrice >= price ? originalPrice : price,
    size: raw.netQuantity || raw.size || '30 ml',
    highlight,
    image: gallery[0],
    gallery,
    variants: [
      { label: raw.netQuantity || raw.size || 'Standard', multiplier: 1 },
    ],
    description:
      raw.description ||
      `${raw.name} is crafted with clean, dermatologically tested botanicals for visible radiance and daily care.`,
    benefits:
      benefits.length > 0
        ? benefits
        : [
            `Enriched with ${highlight}`,
            'Dermatologically tested, paraben-free & cruelty-free',
            `Suitable for ${raw.skinType || 'All Skin Types'}`,
          ],
    ingredients:
      keyIngredients.length > 0
        ? keyIngredients
        : ['Botanical Actives', 'Vitamin E', 'Plant Squalane'],
    concerns,
    howToUse: howToUseLines,
    reviewsList: [
      {
        author: 'Verified Customer',
        city: 'India',
        rating: 5,
        text: `Love ${raw.name}! Gentle, effective, and feels luxurious on skin.`,
      },
    ],
  }
}
