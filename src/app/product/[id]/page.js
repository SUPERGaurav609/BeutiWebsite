import ProductDetailLoader from '@/components/product/ProductDetailLoader'
import { PRODUCTS } from '@/data/catalog'
import { Suspense } from 'react'

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }))
}

export const metadata = {
  title: 'Product Details | Outline Belle',
  description:
    'Explore luxury skincare, haircare, and beauty products crafted by Outline Belle.',
}

async function ProductContent({ params }) {
  const { id } = await params
  return <ProductDetailLoader id={id} />
}

export default function ProductDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#fdf6ef] py-16">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <div className="h-[520px] animate-pulse rounded-[26px] border border-[#e7cbb0] bg-[#fffaf4]" />
          </div>
        </main>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  )
}
