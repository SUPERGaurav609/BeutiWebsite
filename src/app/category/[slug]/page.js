import CategoryCatalogView from '@/components/category/CategoryCatalogView'
import { CATEGORIES, getCategoryBySlug } from '@/data/catalog'

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const cat = getCategoryBySlug(slug)
  return {
    title: `${cat ? cat.name : 'Category'} | Outline Belle`,
    description: cat?.description || 'Explore luxury beauty products by Outline Belle.',
  }
}

export default async function DynamicCategoryPage({ params }) {
  const { slug } = await params
  return <CategoryCatalogView categorySlug={slug} />
}
