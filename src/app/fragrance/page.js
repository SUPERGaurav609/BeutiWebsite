import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Fragrance | Outline Belle',
  description: 'Shop signature Eau De Parfums and body mists by Outline Belle.',
}

export default function FragrancePage() {
  return <CategoryCatalogView categorySlug="fragrance" />
}
