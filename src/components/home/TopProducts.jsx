'use client'

import { storeApi } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { normalizeStoreProduct } from '@/lib/productMapper'
import { toggleWishlistProduct } from '@/lib/wishlist'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import HomeProductCard from './HomeProductCard'

export default function TopProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState({})
  const [addedId, setAddedId] = useState(null)

  useEffect(() => {
    let active = true
    storeApi
      .getProducts()
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        const normalized = list.map(normalizeStoreProduct).filter(Boolean)
        normalized.sort((a, b) => {
          const soldDiff = (b.soldCount || 0) - (a.soldCount || 0)
          if (soldDiff !== 0) return soldDiff
          return (b.originalPrice - b.price) - (a.originalPrice - a.price)
        })
        setProducts(normalized.slice(0, 6))
      })
      .catch(() => {
        if (active) setProducts([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const handleToggleWishlist = async (product) => {
    setWishlist((prev) => ({ ...prev, [product.id]: !prev[product.id] }))
    await toggleWishlistProduct(product)
  }

  const handleAddToCart = (product) => {
    if (product.stock <= 0) return
    const result = addToCart(product, 1)
    if (!result.ok) return
    setAddedId(product.id)
    setTimeout(() => {
      setAddedId((curr) => (curr === product.id ? null : curr))
    }, 1500)
  }

  if (!loading && products.length === 0) return null

  return (
    <section className="w-full bg-[#fdf6ef] pt-2 pb-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4a060d] sm:text-3xl">
                Top Products
              </h2>
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            </div>
            <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
              Most-purchased beauty icons &amp; signature rituals
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#52050d] sm:absolute sm:right-0"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-[#efe2d4] bg-white/70 p-3.5"
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {products.map((product) => (
              <HomeProductCard
                key={product.id}
                product={product}
                isWishlisted={Boolean(wishlist[product.id])}
                isAdded={addedId === product.id}
                onToggleWishlist={handleToggleWishlist}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
