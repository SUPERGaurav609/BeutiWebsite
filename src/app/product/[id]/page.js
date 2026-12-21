import ProductDetailView from '@/components/product/ProductDetailView'
import {
  PRODUCTS,
  getProductById,
  getRelatedProducts,
} from '@/data/catalog'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = getProductById(id)
  return {
    title: `${product.name} | Outline Belle`,
    description: product.description,
  }
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params
  const product = getProductById(id)
  const related = getRelatedProducts(product)
  return <ProductDetailView product={product} relatedProducts={related} />
}
