import CategoryCatalogView from '@/components/category/CategoryCatalogView'
import { CATEGORIES } from '@/data/catalog'
import { Suspense } from 'react'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }))
}

export const metadata = {
  title: 'Category | OutlineBelle',
  description: 'Explore luxury skincare, haircare, and beauty products by OutlineBelle.',
}

async function CategoryContent({ params }) {
  const { slug } = await params
  return <CategoryCatalogView categorySlug={slug} />
}

export default function DynamicCategoryPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fdf6ef]" />}>
      <CategoryContent params={params} />
    </Suspense>
  )
}
