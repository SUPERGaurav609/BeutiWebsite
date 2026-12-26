import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Skincare | OutlineBelle',
  description: 'Shop luxury serums, moisturizers, cleansers, and sunscreens by OutlineBelle.',
}

export default function SkincarePage() {
  return <CategoryCatalogView categorySlug="skincare" />
}
