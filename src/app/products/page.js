import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'All Products | OutlineBelle',
  description:
    'Browse all OutlineBelle luxury skincare, haircare, body care, fragrance, and beauty products.',
}

export default function AllProductsPage() {
  return <CategoryCatalogView categorySlug="all" />
}
