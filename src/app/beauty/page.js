import CategoryCatalogView from '@/components/category/CategoryCatalogView'

export const metadata = {
  title: 'Beauty Essentials | OutlineBelle',
  description: 'Shop pro brushes, compacts, and beauty essentials by OutlineBelle.',
}

export default function BeautyPage() {
  return <CategoryCatalogView categorySlug="beauty" />
}
