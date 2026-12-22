'use client'

import { storeApi } from '@/lib/api'
import { normalizeStoreProduct } from '@/lib/productMapper'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ProductDetailView from './ProductDetailView'

export default function ProductDetailLoader({ id }) {
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    let active = true
    storeApi
      .getProductById(id)
      .then((res) => {
        if (!active) return
        const normalized = normalizeStoreProduct(res?.data?.product)
        if (!normalized) {
          setNotFound(true)
          return
        }
        const rel = Array.isArray(res?.data?.related)
          ? res.data.related.map(normalizeStoreProduct).filter(Boolean)
          : []
        setProduct(normalized)
        setRelated(rel)
      })
      .catch(() => {
        if (active) setNotFound(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fdf6ef] py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="h-[520px] animate-pulse rounded-[26px] border border-[#e7cbb0] bg-[#fffaf4]" />
        </div>
      </main>
    )
  }

  if (notFound || !product) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fdf6ef] px-4 py-16">
        <div className="max-w-md rounded-2xl border border-[#e7cbb0] bg-[#fffaf4] p-8 text-center shadow-sm">
          <h1 className="font-serif text-2xl font-bold text-[#4c0c12]">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-[#5c3c3e]">
            This product may have been removed or is currently unavailable.
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-full bg-[#680912] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4e060c]"
          >
            Browse All Products
          </Link>
        </div>
      </main>
    )
  }

  return <ProductDetailView product={product} relatedProducts={related} />
}
