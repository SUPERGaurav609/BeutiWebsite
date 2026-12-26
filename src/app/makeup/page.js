import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Makeup | OutlineBelle',
  description: 'Shop matte lipsticks, compacts, and luxury makeup by OutlineBelle.',
}

export default function MakeupPage() {
  return <CategoryCatalogView categorySlug="makeup" />
}
