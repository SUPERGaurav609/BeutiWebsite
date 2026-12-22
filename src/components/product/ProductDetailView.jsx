'use client'

import { customerAuthApi } from '@/lib/api'
import { addToCart } from '@/lib/cart'
import { getCustomerToken, updateStoredCustomer } from '@/lib/customerAuth'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function ProductDetailView({ product, relatedProducts }) {
  const [selectedImage, setSelectedImage] = useState(product.gallery[0])
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0)
  const [qty, setQty] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [activeTab, setActiveTab] = useState('benefits')
  const [pincode, setPincode] = useState('')
  const [deliveryMessage, setDeliveryMessage] = useState('')
  const [stockWarning, setStockWarning] = useState('')

  const maxStock = typeof product.stock === 'number' ? product.stock : 10
  const outOfStock = maxStock <= 0
  const lowStock = maxStock > 0 && maxStock <= 5

  const variant = product.variants[selectedVariantIdx] || product.variants[0]
  const currentPrice = Math.round(product.price * variant.multiplier)
  const currentOriginalPrice = Math.round(
    product.originalPrice * variant.multiplier
  )
  const discountPct =
    currentOriginalPrice > currentPrice
      ? Math.round(
          ((currentOriginalPrice - currentPrice) / currentOriginalPrice) * 100
        )
      : 0

  const handleToggleWishlist = async () => {
    const nextState = !wishlisted
    setWishlisted(nextState)
    const token = getCustomerToken()
    if (!token) return
    try {
      const res = nextState
        ? await customerAuthApi.addWishlistItem(
            {
              productId: product.id,
              name: product.name,
              size: product.size,
              price: currentPrice,
              originalPrice: currentOriginalPrice,
              image: product.image,
            },
            token
          )
        : await customerAuthApi.removeWishlistItem(product.id, token)
      if (res?.data?.customer) {
        updateStoredCustomer(res.data.customer)
      }
    } catch {
      // Keep optimistic toggle if request fails
    }
  }

  const handleAddToCart = () => {
    if (outOfStock) {
      setStockWarning('This product is currently out of stock.')
      return
    }
    if (qty > maxStock) {
      setQty(maxStock)
      setStockWarning(`Only ${maxStock} units available in stock.`)
      return
    }
    const result = addToCart(
      {
        ...product,
        size: variant?.label || product.netQuantity || 'Standard',
        price: currentPrice,
        originalPrice: currentOriginalPrice,
        image: product.gallery?.[0] || product.image,
        stock: maxStock,
      },
      qty
    )
    if (!result.ok) {
      setStockWarning(result.message || 'Unable to add product to cart.')
      return
    }
    setStockWarning('')
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 1600)
  }

  const handleIncreaseQty = () => {
    if (outOfStock) return
    if (qty >= maxStock) {
      setStockWarning(`Maximum available stock (${maxStock} units) reached.`)
      return
    }
    setStockWarning('')
    setQty((q) => q + 1)
  }

  const handleCheckPincode = (e) => {
    e.preventDefault()
    if (pincode.trim().length < 6) {
      setDeliveryMessage('Please enter a valid 6-digit PIN code.')
      return
    }
    setDeliveryMessage(
      `Express Delivery available to ${pincode} in 2–4 business days (FREE above ₹999).`
    )
  }

  return (
    <main className="bg-[#fdf6ef]">
      {/* Breadcrumb Strip */}
      <div className="border-b border-[#efe0d0] bg-[#fbf1e6]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-1.5 px-4 py-3 text-[12.5px] font-medium text-[#6f4b4d] sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#680912] hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-70" />
          <Link href="/shop" className="hover:text-[#680912] hover:underline">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-70" />
          <Link
            href={`/category/${product.categorySlug}`}
            className="hover:text-[#680912] hover:underline"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-70" />
          <span className="font-semibold text-[#4c0c12]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Showcase over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 rounded-[26px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-5 shadow-[0_16px_40px_rgba(94,7,16,0.08)] backdrop-blur-xs sm:p-8 lg:grid-cols-12">
            {/* Left: Interactive Gallery */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border border-[#ebd4be] bg-[#fbe8d6]">
                {product.badge && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-[#680912] px-3.5 py-1 text-[11.5px] font-semibold tracking-wide text-white shadow-sm">
                    {product.badge}
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  aria-label="Toggle wishlist"
                  className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#680912] shadow-sm transition hover:scale-105"
                >
                  <Heart
                    className={`h-5 w-5 ${wishlisted ? 'fill-[#680912]' : ''}`}
                    strokeWidth={1.9}
                  />
                </button>
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Thumbnails (All 5+ Base64 Images) */}
              <div className="mt-3.5 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
                {product.gallery.map((imgSrc, idx) => {
                  const active = selectedImage === imgSrc
                  return (
                    <button
                      key={`${idx}-${imgSrc.slice(0, 24)}`}
                      type="button"
                      onClick={() => setSelectedImage(imgSrc)}
                      className={`aspect-square cursor-pointer overflow-hidden rounded-xl border bg-[#fbe8d6] transition ${
                        active
                          ? 'border-[#680912] ring-2 ring-[#680912]'
                          : 'border-[#ebd4be] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.name} view ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right: Product Info & Purchase Controls */}
            <div className="lg:col-span-6 lg:pl-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#fbe8d6] px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-[#680912]">
                  {product.categoryName}
                </span>
                {product.subCategory && (
                  <span className="rounded-full border border-[#e3cbb4] bg-white px-3 py-1 text-[11.5px] font-semibold text-[#5c3c3e]">
                    {product.subCategory}
                  </span>
                )}
                {outOfStock ? (
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-[11.5px] font-semibold text-rose-800">
                    Out of Stock
                  </span>
                ) : lowStock ? (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-[11.5px] font-semibold text-amber-800">
                    Low Stock • Only {maxStock} left
                  </span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11.5px] font-semibold text-emerald-800">
                    In Stock ({maxStock} available)
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-serif text-[30px] font-bold leading-tight text-[#4c0c12] sm:text-[36px]">
                {product.name}
              </h1>

              {/* Rating Row */}
              <div className="mt-2 flex items-center gap-2 text-[13.5px] text-[#5c3c3e]">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#eab308] text-[#eab308]"
                    />
                  ))}
                </div>
                <span className="font-bold text-[#3f1417]">
                  {product.rating}
                </span>
                <span>({product.reviews})</span>
              </div>

              {/* Price Row */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-[28px] font-bold text-[#4c0c12]">
                  ₹{currentPrice.toLocaleString('en-IN')}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <span className="text-[17px] text-[#9b7a7b] line-through">
                    ₹{currentOriginalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {discountPct > 0 && (
                  <span className="rounded-full bg-[#680912] px-3 py-0.5 text-[12px] font-semibold text-white">
                    {discountPct}% OFF
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-[12px] text-[#7a5456]">
                Inclusive of all taxes • {product.highlight}
              </p>

              <p className="mt-4 text-[14px] leading-relaxed text-[#4f2628]">
                {product.description}
              </p>

              {product.concerns?.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#7a5456]">
                    Targets:
                  </span>
                  {product.concerns.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[#e3cbb4] bg-[#fdf6ef] px-2.5 py-0.5 text-[11.5px] font-medium text-[#5c3c3e]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {/* Size / Variant Selector */}
              <div className="mt-5">
                <p className="text-[13px] font-bold text-[#4c0c12]">
                  Select Pack / Size:
                </p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {product.variants.map((v, idx) => {
                    const active = selectedVariantIdx === idx
                    return (
                      <button
                        key={v.label}
                        type="button"
                        onClick={() => setSelectedVariantIdx(idx)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-[13px] font-semibold transition ${
                          active
                            ? 'border-[#680912] bg-[#680912] text-white shadow-xs'
                            : 'border-[#e3cbb4] bg-white text-[#4c0c12] hover:bg-[#fbe8d6]'
                        }`}
                      >
                        {v.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Quantity + Add to Cart + Buy Now */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-full border border-[#e3cbb4] bg-white p-1">
                  <button
                    type="button"
                    disabled={outOfStock || qty <= 1}
                    onClick={() => {
                      setStockWarning('')
                      setQty((q) => Math.max(1, q - 1))
                    }}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#680912] hover:bg-[#fbe8d6] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[34px] text-center text-[14px] font-bold text-[#3f1417]">
                    {outOfStock ? 0 : qty}
                  </span>
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={handleIncreaseQty}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#680912] hover:bg-[#fbe8d6] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold shadow-md transition ${
                    outOfStock
                      ? 'cursor-not-allowed bg-[#e5d5c6] text-[#7a5456]'
                      : 'cursor-pointer bg-[#680912] text-white hover:bg-[#4e060c]'
                  }`}
                >
                  {outOfStock ? (
                    <span>Currently Out of Stock</span>
                  ) : addedToCart ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <Link
                  href="/checkout"
                  aria-disabled={outOfStock}
                  onClick={(e) => {
                    if (outOfStock) {
                      e.preventDefault()
                      return
                    }
                    addToCart(
                      {
                        ...product,
                        size: variant?.label || product.netQuantity || 'Standard',
                        price: currentPrice,
                        originalPrice: currentOriginalPrice,
                        image: product.gallery?.[0] || product.image,
                        stock: maxStock,
                      },
                      qty
                    )
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-6 py-3 text-[14px] font-semibold text-[#33080c] shadow-sm transition ${
                    outOfStock
                      ? 'cursor-not-allowed opacity-50'
                      : 'hover:brightness-105'
                  }`}
                >
                  <span>Buy Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              {stockWarning && (
                <p className="mt-2 text-[12.5px] font-semibold text-amber-800">
                  {stockWarning}
                </p>
              )}

              {/* Delivery PIN Code Check */}
              <form
                onSubmit={handleCheckPincode}
                className="mt-5 rounded-2xl border border-[#efe0d0] bg-[#fdf6ef] p-3.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Truck className="h-4 w-4 text-[#680912]" />
                  <span className="text-[12.5px] font-semibold text-[#4c0c12]">
                    Check Delivery Availability:
                  </span>
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter PIN code"
                    className="w-32 rounded-full border border-[#e3cbb4] bg-white px-3 py-1 text-[12.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-[#680912] px-3.5 py-1 text-[12px] font-semibold text-white hover:bg-[#4e060c]"
                  >
                    Check
                  </button>
                </div>
                {deliveryMessage && (
                  <p className="mt-1.5 text-[12px] font-medium text-emerald-700">
                    {deliveryMessage}
                  </p>
                )}
              </form>

              {/* Trust & Safety Badges (Dynamic from Product) */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 text-[12px] font-medium text-[#4c2b2d] sm:grid-cols-4">
                {product.isDermatologicallyTested && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-[#fbe8d6]/65 px-2.5 py-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#680912]" />
                    <span>Derm Tested</span>
                  </div>
                )}
                {product.isCrueltyFree && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-[#fbe8d6]/65 px-2.5 py-2">
                    <Leaf className="h-4 w-4 shrink-0 text-[#680912]" />
                    <span>Cruelty-Free</span>
                  </div>
                )}
                {product.isParabenFree && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-[#fbe8d6]/65 px-2.5 py-2">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#680912]" />
                    <span>Paraben-Free</span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 rounded-xl bg-[#fbe8d6]/65 px-2.5 py-2">
                  <Truck className="h-4 w-4 shrink-0 text-[#680912]" />
                  <span>100% Original</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Detail Tabs */}
          <div className="mt-10 rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-6 shadow-[0_12px_30px_rgba(94,7,16,0.06)] sm:p-8">
            <div className="flex flex-wrap gap-2 border-b border-[#efe0d0] pb-4">
              {[
                { id: 'benefits', label: 'Benefits' },
                { id: 'ingredients', label: 'Key Ingredients' },
                { id: 'howto', label: 'How to Use' },
                { id: 'specs', label: 'Specifications' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-[13px] font-semibold transition ${
                    activeTab === t.id
                      ? 'bg-[#680912] text-white'
                      : 'bg-[#fbe8d6]/70 text-[#4c0c12] hover:bg-[#fbe8d6]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pt-5 text-[14px] text-[#4f2628]">
              {activeTab === 'benefits' && (
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbe8d6] text-[#680912]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'ingredients' && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {product.ingredients.map((ing) => (
                    <div
                      key={ing}
                      className="rounded-2xl border border-[#ebd4be] bg-[#fdf6ef] p-4 font-serif text-[15.5px] font-bold text-[#4c0c12]"
                    >
                      {ing}
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'howto' && (
                <ol className="space-y-3">
                  {product.howToUse.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#680912] text-[12px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-[#ebd4be] bg-[#fdf6ef] p-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#7a5456]">
                      Brand
                    </p>
                    <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12]">
                      {product.brand || 'Outline Belle'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#ebd4be] bg-[#fdf6ef] p-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#7a5456]">
                      Product SKU
                    </p>
                    <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12]">
                      {product.sku || product.id}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#ebd4be] bg-[#fdf6ef] p-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#7a5456]">
                      Skin Type
                    </p>
                    <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12]">
                      {product.skinType || 'All Skin Types'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#ebd4be] bg-[#fdf6ef] p-4">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-[#7a5456]">
                      Shelf Life &amp; Net Qty
                    </p>
                    <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12]">
                      {product.shelfLife || '24 Months'} • {product.size}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-14">
            <h2 className="mb-6 font-serif text-[26px] font-bold text-[#4c0c12] sm:text-[30px]">
              You May Also Love
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/product/${rel.id}`}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#ebd4be] bg-[#fffaf4]/95 p-3.5 shadow-[0_8px_22px_rgba(94,7,16,0.06)] transition hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#fbe8d6]">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                      {rel.categoryName}
                    </span>
                    <h3 className="mt-0.5 text-[15.5px] font-semibold text-[#3f1417]">
                      {rel.name}
                    </h3>
                    <p className="mt-1 text-[15.5px] font-bold text-[#4c0c12]">
                      ₹{rel.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
