import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Skincare | Outline Belle',
  description: 'Shop luxury serums, moisturizers, cleansers, and sunscreens by Outline Belle.',
}

export default function SkincarePage() {
  return <CategoryCatalogView categorySlug="skincare" />
}
