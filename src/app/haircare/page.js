import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Haircare | OutlineBelle',
  description: 'Shop shampoos, conditioners, serums, and oils by OutlineBelle.',
}

export default function HaircarePage() {
  return <CategoryCatalogView categorySlug="haircare" />
}
