import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Beauty Essentials | Outline Belle',
  description: 'Shop pro brushes, compacts, and beauty essentials by Outline Belle.',
}

export default function BeautyPage() {
  return <CategoryCatalogView categorySlug="beauty" />
}
