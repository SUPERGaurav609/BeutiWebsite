'use client'

import { customerAuthApi, resolveMediaUrl } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { getCustomerToken, getParsedCustomer, updateStoredCustomer } from '@/lib/customerAuth'
import { getGuestWishlist, normalizeWishlistItem, saveGuestWishlist } from '@/lib/wishlist'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Loader2,
  ShoppingCart,
  Star,
  Trash2,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

export default function WishlistView() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')
  const [addedIds, setAddedIds] = useState({})
  const [movedAll, setMovedAll] = useState(false)

  useEffect(() => {
    let active = true
    const token = getCustomerToken()

    if (token) {
      const cached = getParsedCustomer()
      if (Array.isArray(cached?.wishlist)) {
        Promise.resolve().then(() => {
          if (active) {
            setItems(cached.wishlist.map(normalizeWishlistItem).filter(Boolean))
          }
        })
      }

      customerAuthApi
        .getProfile(token)
        .then((res) => {
          if (!active) return
          const cust = res?.data?.customer
          if (cust) {
            updateStoredCustomer(cust)
            const list = Array.isArray(cust.wishlist) ? cust.wishlist : []
            setItems(list.map(normalizeWishlistItem).filter(Boolean))
          }
        })
        .catch(() => {
          if (active) {
            setItems(getGuestWishlist().map(normalizeWishlistItem).filter(Boolean))
          }
        })
        .finally(() => {
          if (active) setLoading(false)
        })
    } else {
      Promise.resolve().then(() => {
        if (!active) return
        setItems(getGuestWishlist().map(normalizeWishlistItem).filter(Boolean))
        setLoading(false)
      })
    }

    return () => {
      active = false
    }
  }, [])

  const filterCategories = useMemo(() => {
    const cats = Array.from(
      new Set(items.map((item) => item.category).filter(Boolean))
    )
    return ['All', ...cats]
  }, [items])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items
    return items.filter((item) => item.category === activeCategory)
  }, [items, activeCategory])

  const handleRemove = async (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
    const token = getCustomerToken()
    if (token) {
      try {
        const res = await customerAuthApi.removeWishlistItem(id, token)
        if (res?.data?.customer) {
          updateStoredCustomer(res.data.customer)
        }
      } catch {
        // ignore network error after optimistic update
      }
    } else {
      saveGuestWishlist(getGuestWishlist().filter((item) => String(item.id || item.productId) !== String(id)))
    }
  }

  const handleMoveToCart = (id) => {
    const product = items.find((item) => item.id === id)
    if (product) addToCart(product, 1)
    setAddedIds((prev) => ({ ...prev, [id]: true }))
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }))
    }, 1500)
  }

  const handleMoveAllToCart = () => {
    const next = {}
    items.forEach((i) => {
      addToCart(i, 1)
      next[i.id] = true
    })
    setAddedIds(next)
    setMovedAll(true)
    setTimeout(() => {
      setAddedIds({})
      setMovedAll(false)
    }, 1800)
  }

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="Your Beauty Wishlist - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[210px] max-w-[1400px] flex-col items-center justify-center px-4 pb-14 pt-8 text-center sm:min-h-[245px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <nav className="mb-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#680912]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <Link href="/shop" className="hover:underline">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <span className="font-semibold">Wishlist</span>
          </nav>

          <h1
            className="text-[44px] font-normal leading-none text-[#5e0710] sm:text-[54px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            Your Beauty Wishlist
          </h1>

          <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#8d524c] sm:block md:w-28" />
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <p className="font-serif text-[16px] font-bold text-[#4c0c12] sm:text-[18px]">
              {items.length} Saved {items.length === 1 ? 'Essential' : 'Essentials'}
            </p>
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#8d524c] sm:block md:w-28" />
          </div>
        </div>
      </section>

      {/* Main Wishlist Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {items.length > 0 && (
            <div className="mb-7 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#e7cbb0] bg-[#fffaf4]/92 px-5 py-3.5 shadow-xs backdrop-blur-xs sm:flex-row sm:items-center">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {filterCategories.map((cat) => {
                  const active = activeCategory === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition ${
                        active
                          ? 'bg-[#680912] text-white shadow-xs'
                          : 'border border-[#e5d0bc] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={handleMoveAllToCart}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] px-5 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                {movedAll ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>All Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    <span>Move All to Cart</span>
                  </>
                )}
              </button>
            </div>
          )}

          {loading ? (
            <div className="mx-auto max-w-[540px] rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 px-8 py-14 text-center shadow-[0_14px_36px_rgba(94,7,16,0.08)]">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#680912]" />
              <p className="mt-3 text-sm font-medium text-[#5c3c3e]">
                Loading your wishlist...
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            /* Empty Wishlist State */
            <div className="mx-auto max-w-[540px] rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 px-8 py-14 text-center shadow-[0_14px_36px_rgba(94,7,16,0.08)]">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fbe8d6] text-[#680912]">
                <Heart className="h-8 w-8" strokeWidth={1.75} />
              </div>
              <h2
                className="mt-4 text-[40px] font-normal leading-none text-[#5e0710]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                Your Wishlist is Empty
              </h2>
              <p className="mt-2 text-[14px] text-[#5c3c3e]">
                Save your favorite skincare, haircare, and fragrance picks here
                for quick access anytime.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#680912] px-7 py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
              {filteredItems.map((product) => {
                const isAdded = Boolean(addedIds[product.id])
                const savings = product.originalPrice - product.price
                return (
                  <div
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-[22px] border border-[#efdac6] bg-[#fffaf4]/95 p-3.5 shadow-[0_10px_28px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(94,7,16,0.11)]"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#fbe8d6]">
                      {product.badge && (
                        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                          {product.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRemove(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        title="Remove from Wishlist"
                        className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#680912] shadow-xs transition hover:bg-[#fbe8d6]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>

                      <Link href={`/product/${product.id}`} className="block h-full w-full">
                        <img
                          src={resolveMediaUrl(product.image)}
                          alt={product.name}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col items-center px-3 pb-2 pt-4 text-center">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                        {product.category} • {product.size}
                      </span>

                      <Link
                        href={`/product/${product.id}`}
                        className="mt-1 text-[16px] font-semibold text-[#3f1417] transition hover:text-[#680912] sm:text-[17px]"
                      >
                        {product.name}
                      </Link>

                      <div className="mt-1.5 flex items-center justify-center gap-1 text-[13px] text-[#5c3c3e]">
                        <Star className="h-4 w-4 fill-[#eab308] text-[#eab308]" />
                        <span className="font-bold text-[#3f1417]">
                          {product.rating}
                        </span>
                        <span>({product.reviews})</span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-baseline justify-center gap-2">
                        <span className="text-[17px] font-bold text-[#4c0c12]">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[13.5px] text-[#9b7a7b] line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="rounded-full bg-[#fbe8d6] px-2 py-0.5 text-[11px] font-semibold text-[#680912]">
                          Save ₹{savings.toLocaleString('en-IN')}
                        </span>
                      </div>

                      <div className="mt-auto w-full px-1 pt-4">
                        <button
                          type="button"
                          onClick={() => handleMoveToCart(product.id)}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#680912] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c]"
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>Added to Cart</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                              <span>Move to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
