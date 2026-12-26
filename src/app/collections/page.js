import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Collections | OutlineBelle',
  description: 'Shop curated luxury gift sets and beauty collections by OutlineBelle.',
}

export default function CollectionsPage() {
  return <CategoryCatalogView categorySlug="collections" />
}
