import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Fragrance | OutlineBelle',
  description: 'Shop signature Eau De Parfums and body mists by OutlineBelle.',
}

export default function FragrancePage() {
  return <CategoryCatalogView categorySlug="fragrance" />
}
