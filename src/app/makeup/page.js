import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Makeup | Outline Belle',
  description: 'Shop matte lipsticks, compacts, and luxury makeup by Outline Belle.',
}

export default function MakeupPage() {
  return <CategoryCatalogView categorySlug="makeup" />
}
