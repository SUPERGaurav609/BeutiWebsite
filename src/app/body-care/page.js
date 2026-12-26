import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Body Care | OutlineBelle',
  description: 'Shop luxury body lotions, body butters, and shower gels by OutlineBelle.',
}

export default function BodyCarePage() {
  return <CategoryCatalogView categorySlug="body-care" />
}
