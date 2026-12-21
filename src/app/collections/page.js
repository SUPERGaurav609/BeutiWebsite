import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Collections | Outline Belle',
  description: 'Shop curated luxury gift sets and beauty collections by Outline Belle.',
}

export default function CollectionsPage() {
  return <CategoryCatalogView categorySlug="collections" />
}
