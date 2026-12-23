'use client'

import { storeApi } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { normalizeStoreProduct } from '@/lib/productMapper'
import { toggleWishlistProduct } from '@/lib/wishlist'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import HomeProductCard from './HomeProductCard'

export default function TrendingProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState({})
  const [addedId, setAddedId] = useState(null)

  useEffect(() => {
    let active = true
    Promise.all([
      storeApi.getProducts().catch(() => ({ data: [] })),
      storeApi.getCategories().catch(() => ({ data: [] })),
    ])
      .then(([prodRes, catRes]) => {
        if (!active) return
        const prodList = Array.isArray(prodRes?.data) ? prodRes.data : []
        const catList = Array.isArray(catRes?.data) ? catRes.data : []
        setProducts(prodList.map(normalizeStoreProduct).filter(Boolean))
        setCategories(catList.map((c) => c.name).filter(Boolean))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products.slice(0, 12)
    return products
      .filter(
        (p) =>
          p.category?.toLowerCase() === selectedCategory.toLowerCase()
      )
      .slice(0, 12)
  }, [products, selectedCategory])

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

  const chips = ['All', ...categories]

  return (
    <section className="w-full bg-[#fdf6ef] pt-2 pb-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4a060d] sm:text-3xl">
                {selectedCategory === 'All'
                  ? 'Trending Products'
                  : selectedCategory}
              </h2>
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            </div>
            <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
              Explore live category-wise luxury skincare &amp; beauty picks
            </p>
          </div>

          {selectedCategory !== 'All' ? (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#52050d] sm:absolute sm:right-0"
            >
              <span>Show All</span>
            </button>
          ) : (
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#52050d] sm:absolute sm:right-0"
            >
              <span>View All</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Dynamic Category Filter Chips */}
        {chips.length > 1 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {chips.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-[#6e0914] bg-[#6e0914] text-white shadow-xs'
                      : 'border-[#e6d2bf] bg-white text-[#4a060d] hover:border-[#6e0914]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        )}

        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-[#efe2d4] bg-white/70 p-3.5"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#efe2d4] bg-white p-8 text-center">
            <p className="font-serif text-lg font-semibold text-[#4a060d]">
              No products in {selectedCategory} yet
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {filteredProducts.map((product) => (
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
