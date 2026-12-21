import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Haircare | Outline Belle',
  description: 'Shop shampoos, conditioners, serums, and oils by Outline Belle.',
}

export default function HaircarePage() {
  return <CategoryCatalogView categorySlug="haircare" />
}
