'use client'

import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from '@/data/catalog'
import { ChevronRight, Heart, Search, ShoppingCart, SlidersHorizontal, Star } from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

export default function CategoryCatalogView({ categorySlug }) {
  const category = getCategoryBySlug(categorySlug)
  const rawProducts = getProductsByCategory(categorySlug)

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('featured')
  const [wishlist, setWishlist] = useState({})
  const [addedIds, setAddedIds] = useState({})

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    const list = rawProducts.filter(
      (item) =>
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q)
    )

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price)
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating)
    }
    return list
  }, [rawProducts, searchTerm, sortBy])

  const handleToggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleAddToCart = (id) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }))
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }))
    }, 1400)
  }

  const title = category ? category.name : 'All Products'
  const tagline = category
    ? category.tagline
    : 'Luxury Skincare, Haircare & Beauty Essentials'
  const description = category
    ? category.description
    : 'Discover our complete range of clean, dermatologically tested Outline Belle beauty formulas.'
  const bannerImg = category?.banner || '/images/banners/shop-banner.jpg'

  return (
    <main className="min-h-screen bg-[#fdf6ef] pb-16">
      {/* Category Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#4a040c]">
        <img
          src={bannerImg}
          alt={title}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2c0207]/90 via-[#46040b]/75 to-[#2c0207]/60"
        />

        <div className="relative mx-auto flex max-w-[1400px] flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-1.5 text-[12.5px] text-[#e8c591]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <Link href="/shop" className="hover:underline">
              Shop
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <span className="font-semibold text-white">{title}</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[640px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#f2cc93]">
                {tagline}
              </p>
              <h1 className="mt-1.5 font-serif text-[34px] font-bold leading-tight text-white sm:text-[44px]">
                {title}
              </h1>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
                {description}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8c591]/40 bg-[#5c0811]/85 px-4 py-2 text-[13px] font-medium text-[#f7dfb8]">
              <span>{filteredProducts.length} Products Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher Pills + Search & Sort */}
      <section className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ead9c7] pb-5">
          <Link
            href="/shop"
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              !category
                ? 'bg-[#680912] text-white'
                : 'border border-[#e5d0bc] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
            }`}
          >
            All Shop
          </Link>
          {CATEGORIES.map((cat) => {
            const active = cat.slug === categorySlug
            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? 'bg-[#680912] text-white shadow-xs'
                    : 'border border-[#e5d0bc] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
                }`}
              >
                {cat.name}
              </Link>
            )
          })}
        </div>

        {/* Search & Sort Bar */}
        <div className="mt-5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c0a16]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search in ${title}...`}
              className="w-full rounded-full border border-[#e5d0bc] bg-white py-2 pl-10 pr-4 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-[#680912]" />
            <label htmlFor="category-sort" className="text-[13px] font-medium text-[#5c3c3e]">
              Sort by:
            </label>
            <select
              id="category-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#e5d0bc] bg-white px-4 py-2 text-[13px] font-medium text-[#3f1417] focus:border-[#680912] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#efe2d4] bg-[#fffaf4] p-12 text-center">
            <p className="font-serif text-xl font-semibold text-[#4c0c12]">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-[#6f4b4d]">
              Try clearing your search filter or exploring another category.
            </p>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {filteredProducts.map((product) => {
              const isAdded = Boolean(addedIds[product.id])
              const isWishlisted = Boolean(wishlist[product.id])
              const discountPct = Math.round(
                ((product.originalPrice - product.price) / product.originalPrice) * 100
              )

              return (
                <div
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#efdac6] bg-[#fffaf4] p-3.5 shadow-[0_10px_28px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(94,7,16,0.11)]"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#fbe8d6]">
                    {product.badge ? (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                        {product.badge}
                      </span>
                    ) : (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                        -{discountPct}%
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleToggleWishlist(product.id)}
                      aria-label={`Save ${product.name} to wishlist`}
                      className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#680912] shadow-xs transition hover:scale-105"
                    >
                      <Heart
                        className={`h-4 w-4 ${isWishlisted ? 'fill-[#680912]' : ''}`}
                        strokeWidth={1.9}
                      />
                    </button>

                    <Link href={`/product/${product.id}`} className="block h-full w-full">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col items-center px-3 pb-2 pt-4 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                      {product.size} • {product.highlight}
                    </span>

                    <Link
                      href={`/product/${product.id}`}
                      className="mt-1 text-[16px] font-semibold text-[#3f1417] transition hover:text-[#680912] sm:text-[17px]"
                    >
                      {product.name}
                    </Link>

                    <div className="mt-1.5 flex items-center justify-center gap-1 text-[13px] text-[#5c3c3e]">
                      <Star className="h-4 w-4 fill-[#eab308] text-[#eab308]" />
                      <span className="font-bold text-[#3f1417]">{product.rating}</span>
                      <span>({product.reviews})</span>
                    </div>

                    <div className="mt-2.5 flex items-baseline justify-center gap-2">
                      <span className="text-[17px] font-bold text-[#4c0c12]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[13.5px] text-[#9b7a7b] line-through">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="mt-auto w-full px-1 pt-4">
                      <button
                        type="button"
                        onClick={() => handleAddToCart(product.id)}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#680912] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c]"
                      >
                        <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                        <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
