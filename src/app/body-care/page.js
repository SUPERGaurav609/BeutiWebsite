import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Body Care | Outline Belle',
  description: 'Shop luxury body lotions, body butters, and shower gels by Outline Belle.',
}

export default function BodyCarePage() {
  return <CategoryCatalogView categorySlug="body-care" />
}
