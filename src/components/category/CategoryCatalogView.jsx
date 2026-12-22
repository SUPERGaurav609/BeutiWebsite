'use client'

import { CATEGORIES as STATIC_CATEGORIES } from '@/data/catalog'
import { storeApi } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { normalizeStoreProduct } from '@/lib/productMapper'
import { toggleWishlistProduct } from '@/lib/wishlist'
import { ChevronRight, Heart, Search, ShoppingCart, SlidersHorizontal, Star, X } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useMemo, useState } from 'react'

function CategoryCatalogContent({ categorySlug, initialQuery }) {
  const [liveCategories, setLiveCategories] = useState([])
  const [rawProducts, setRawProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const [searchTerm, setSearchTerm] = useState(initialQuery)
  const [selectedCategory, setSelectedCategory] = useState(
    categorySlug && categorySlug !== 'all' ? categorySlug : 'all'
  )
  const [selectedSubCategory, setSelectedSubCategory] = useState('All')
  const [priceRange, setPriceRange] = useState('all')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [bestSellerOnly, setBestSellerOnly] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [wishlist, setWishlist] = useState({})
  const [addedIds, setAddedIds] = useState({})

  useEffect(() => {
    let active = true
    Promise.all([
      storeApi.getCategories().catch(() => ({ data: [] })),
      storeApi.getProducts(selectedCategory).catch(() => ({ data: [] })),
    ])
      .then(([catRes, prodRes]) => {
        if (!active) return
        const cats = Array.isArray(catRes?.data) ? catRes.data : []
        const prods = Array.isArray(prodRes?.data) ? prodRes.data : []
        setLiveCategories(cats)
        setRawProducts(prods.map(normalizeStoreProduct).filter(Boolean))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [selectedCategory])

  const categoriesForNav = useMemo(() => {
    if (liveCategories.length > 0) {
      return liveCategories.map((c) => ({
        slug: c.slug,
        name: c.name,
        subCategories: c.subCategories || [],
      }))
    }
    return STATIC_CATEGORIES
  }, [liveCategories])

  const staticMeta =
    STATIC_CATEGORIES.find((c) => c.slug === selectedCategory) || null
  const activeCategory =
    categoriesForNav.find((c) => c.slug === selectedCategory) || staticMeta

  const subCategoryOptions = useMemo(() => {
    if (activeCategory?.subCategories?.length > 0) {
      return ['All', ...activeCategory.subCategories]
    }
    const allSubs = Array.from(
      new Set(rawProducts.map((p) => p.subCategory).filter(Boolean))
    )
    return ['All', ...allSubs]
  }, [activeCategory, rawProducts])

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    const list = rawProducts.filter((item) => {
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        (item.subCategory || '').toLowerCase().includes(q)

      const matchesSub =
        selectedSubCategory === 'All' || item.subCategory === selectedSubCategory

      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'under-800' && item.price < 800) ||
        (priceRange === '800-1200' && item.price >= 800 && item.price <= 1200) ||
        (priceRange === 'above-1200' && item.price > 1200)

      const matchesStock = !inStockOnly || item.stock > 0
      const matchesBestSeller = !bestSellerOnly || item.isBestSeller

      return (
        matchesSearch &&
        matchesSub &&
        matchesPrice &&
        matchesStock &&
        matchesBestSeller
      )
    })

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
  }, [rawProducts, searchTerm, selectedSubCategory, priceRange, inStockOnly, bestSellerOnly, sortBy])

  const handleToggleWishlist = async (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }))
    const prod = rawProducts.find((p) => p.id === id)
    if (prod) {
      await toggleWishlistProduct(prod)
    }
  }

  const handleAddToCart = (product) => {
    if (product.stock <= 0) return
    const result = addToCart(product, 1)
    if (!result.ok) return
    setAddedIds((prev) => ({ ...prev, [product.id]: true }))
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }))
    }, 1400)
  }

  const resetFilters = () => {
    setSearchTerm('')
    setSelectedCategory(
      categorySlug && categorySlug !== 'all' ? categorySlug : 'all'
    )
    setSelectedSubCategory('All')
    setPriceRange('all')
    setInStockOnly(false)
    setBestSellerOnly(false)
    setSortBy('featured')
  }

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    (categorySlug === 'all' && selectedCategory !== 'all') ||
    selectedSubCategory !== 'All' ||
    priceRange !== 'all' ||
    inStockOnly ||
    bestSellerOnly ||
    sortBy !== 'featured'

  const title =
    selectedCategory && selectedCategory !== 'all'
      ? activeCategory?.name ||
        selectedCategory.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())
      : 'All Products'
  const tagline =
    staticMeta?.tagline || 'Luxury Skincare, Haircare & Beauty Essentials'
  const description =
    staticMeta?.description ||
    'Discover our complete range of clean, dermatologically tested Outline Belle beauty formulas.'
  const bannerImg = staticMeta?.banner || '/images/banners/shop-banner.jpg'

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

        <div className="relative mx-auto flex max-w-[1400px] flex-col justify-center px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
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
              <h1 className="mt-1.5 font-serif text-[32px] font-bold leading-tight text-white sm:text-[44px]">
                {title}
              </h1>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/85 sm:text-[15px]">
                {description}
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8c591]/40 bg-[#5c0811]/85 px-4 py-2 text-[13px] font-medium text-[#f7dfb8]">
              <span>
                {loading
                  ? 'Loading products...'
                  : `${filteredProducts.length} Products Available`}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher Pills + Sub-Categories + Search & Filters */}
      <section className="mx-auto max-w-[1400px] px-4 pt-7 sm:px-6 sm:pt-8 lg:px-8">
        {/* Main Categories Filter */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#ead9c7] pb-4">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all')
              setSelectedSubCategory('All')
            }}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              selectedCategory === 'all'
                ? 'bg-[#680912] text-white shadow-xs'
                : 'border border-[#e5d0bc] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
            }`}
          >
            All Products
          </button>
          {categoriesForNav.map((cat) => {
            const active = cat.slug === selectedCategory
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug)
                  setSelectedSubCategory('All')
                }}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? 'bg-[#680912] text-white shadow-xs'
                    : 'border border-[#e5d0bc] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
                }`}
              >
                {cat.name}
              </button>
            )
          })}
        </div>

        {/* Sub-Categories Filter Row */}
        {subCategoryOptions.length > 1 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12px] font-bold uppercase tracking-wider text-[#6f4b4d]">
              Sub-Category:
            </span>
            {subCategoryOptions.map((sub) => {
              const active = selectedSubCategory === sub
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubCategory(sub)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold transition ${
                    active
                      ? 'bg-[#4c0c12] text-[#f7d894] shadow-2xs'
                      : 'border border-[#e5d0bc] bg-[#fffaf4] text-[#5c3c3e] hover:border-[#680912] hover:text-[#680912]'
                  }`}
                >
                  {sub}
                </button>
              )
            })}
          </div>
        )}

        {/* Search, Price Range, In-Stock Toggle & Sort Bar */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#ead9c7] bg-[#fffaf4] p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c0a16]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search in ${title}...`}
              className="w-full rounded-full border border-[#e5d0bc] bg-white py-2 pl-10 pr-9 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#8c6b6d] hover:text-[#680912]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="rounded-full border border-[#e5d0bc] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#3f1417] focus:border-[#680912] focus:outline-none"
            >
              <option value="all">All Prices</option>
              <option value="under-800">Under ₹800</option>
              <option value="800-1200">₹800 – ₹1,200</option>
              <option value="above-1200">Above ₹1,200</option>
            </select>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e5d0bc] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#3f1417]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#680912]"
              />
              <span>In Stock Only</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#e5d0bc] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#3f1417]">
              <input
                type="checkbox"
                checked={bestSellerOnly}
                onChange={(e) => setBestSellerOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#680912]"
              />
              <span>Best Sellers</span>
            </label>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#680912]" />
              <select
                id="category-sort"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-[#e5d0bc] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#3f1417] focus:border-[#680912] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer rounded-full border border-[#680912]/30 bg-[#fbe8d6] px-3.5 py-2 text-[12px] font-semibold text-[#680912] transition hover:bg-[#680912] hover:text-white"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-[22px] border border-[#efdac6] bg-[#fffaf4]"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#efe2d4] bg-[#fffaf4] p-12 text-center">
            <p className="font-serif text-xl font-semibold text-[#4c0c12]">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-[#6f4b4d]">
              Try clearing your search or filters, or add products from the Admin Panel.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 cursor-pointer rounded-full bg-[#680912] px-5 py-2 text-[13px] font-semibold text-white transition hover:bg-[#4e060c]"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {filteredProducts.map((product) => {
              const isAdded = Boolean(addedIds[product.id])
              const isWishlisted = Boolean(wishlist[product.id])
              const outOfStock = product.stock <= 0
              const lowStock = product.stock > 0 && product.stock <= 5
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
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#efdac6] bg-[#fffaf4] p-3.5 shadow-[0_10px_28px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(94,7,16,0.11)]"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#fbe8d6]">
                    {outOfStock ? (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-700 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                        Out of Stock
                      </span>
                    ) : discountPct > 0 ? (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                        -{discountPct}%
                      </span>
                    ) : (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                        {product.badge}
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
                        className={`h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                          outOfStock ? 'opacity-65 grayscale-[30%]' : ''
                        }`}
                      />
                    </Link>
                  </div>

                  {/* Product Details */}
                  <div className="flex flex-1 flex-col items-center px-3 pb-2 pt-4 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                      {product.subCategory} • {product.size}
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

                    <div className="mt-2 flex items-baseline justify-center gap-2">
                      <span className="text-[17px] font-bold text-[#4c0c12]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-[13.5px] text-[#9b7a7b] line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    {lowStock && (
                      <p className="mt-1 text-[11px] font-semibold text-amber-700">
                        Only {product.stock} left in stock
                      </p>
                    )}

                    <div className="mt-auto w-full px-1 pt-4">
                      <button
                        type="button"
                        disabled={outOfStock}
                        onClick={() => handleAddToCart(product)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold shadow-sm transition ${
                          outOfStock
                            ? 'cursor-not-allowed bg-[#e5d5c6] text-[#7a5456]'
                            : 'cursor-pointer bg-[#680912] text-white hover:bg-[#4e060c]'
                        }`}
                      >
                        <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                        <span>
                          {outOfStock
                            ? 'Out of Stock'
                            : isAdded
                              ? 'Added to Cart'
                              : 'Add to Cart'}
                        </span>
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

function CategoryCatalogInner({ categorySlug }) {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  return (
    <CategoryCatalogContent
      key={`${categorySlug}-${initialQuery}`}
      categorySlug={categorySlug}
      initialQuery={initialQuery}
    />
  )
}

export default function CategoryCatalogView({ categorySlug }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fdf6ef]" />}>
      <CategoryCatalogInner categorySlug={categorySlug} />
    </Suspense>
  )
}
