'use client'

import { storeApi } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { normalizeStoreProduct } from '@/lib/productMapper'
import { toggleWishlistProduct } from '@/lib/wishlist'
import { ArrowRight, Check, Heart, ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function BestSellers() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState({})
  const [addedId, setAddedId] = useState(null)

  useEffect(() => {
    let active = true
    storeApi
      .getProducts({ bestSeller: true })
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        setProducts(list.map(normalizeStoreProduct).filter(Boolean))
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

  const toggleWishlist = async (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }))
    const prod = products.find((p) => p.id === id)
    if (prod) {
      await toggleWishlistProduct(prod)
    }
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

  return (
    <section className="w-full bg-[#fdf6ef] pt-2 pb-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading Row */}
        <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4a060d] sm:text-3xl">
                Our Best Sellers
              </h2>
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            </div>
            <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
              Loved by thousands of beauty enthusiasts
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#52050d] sm:absolute sm:right-0"
          >
            <span>View All Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Product Cards */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-2xl border border-[#efe2d4] bg-white/70 p-3.5"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#efe2d4] bg-white p-8 text-center">
            <p className="font-serif text-lg font-semibold text-[#4a060d]">
              No products available yet
            </p>
            <p className="mt-1 text-xs text-[#6f5a52]">
              Products added in the Admin Panel will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {products.map((product) => {
              const isWishlisted = Boolean(wishlist[product.id])
              const isAdded = addedId === product.id
              const outOfStock = product.stock <= 0
              const discountPct =
                product.originalPrice > product.price
                  ? Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )
                  : 0

              return (
                <div
                  key={product.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#efe2d4] bg-white p-3.5 shadow-[0_6px_20px_rgba(94,7,16,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(94,7,16,0.09)]"
                >
                  {/* Top Discount / Stock Badge + Wishlist Heart */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-white ${
                        outOfStock ? 'bg-rose-700' : 'bg-[#6e0914]'
                      }`}
                    >
                      {outOfStock
                        ? 'Out of Stock'
                        : discountPct > 0
                          ? `-${discountPct}%`
                          : product.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Add ${product.name} to wishlist`}
                      className="cursor-pointer rounded-full p-1 text-[#6e0914] transition hover:bg-[#fdf6ef]"
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-[#6e0914]' : ''}`}
                        strokeWidth={1.85}
                      />
                    </button>
                  </div>

                  {/* Product Image */}
                  <Link
                    href={`/product/${product.id}`}
                    className="my-2 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </Link>

                  {/* Rating, Title, Price & Add to Cart */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs">
                      <Star className="h-3.5 w-3.5 fill-[#eab308] text-[#eab308]" />
                      <span className="font-bold text-[#2b1d1b]">{product.rating}</span>
                      <span className="text-[#7c6f68]">({product.reviews})</span>
                    </div>

                    <Link
                      href={`/product/${product.id}`}
                      title={product.name}
                      className="mt-1 block truncate text-[13px] font-bold text-[#2b1d1b] transition hover:text-[#6e0914]"
                    >
                      {product.name}
                    </Link>

                    <div className="mt-1 flex items-center justify-center gap-2">
                      <span className="text-sm font-bold text-[#2b1d1b] tabular-nums">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-[#8c7b74] line-through tabular-nums">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => handleAddToCart(product)}
                      className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold shadow-2xs transition ${
                        outOfStock
                          ? 'cursor-not-allowed bg-[#e5d5c6] text-[#7a5456]'
                          : 'cursor-pointer bg-[#6e0914] text-white hover:bg-[#52050d] active:scale-[0.99]'
                      }`}
                    >
                      {outOfStock ? (
                        <span>Out of Stock</span>
                      ) : isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
