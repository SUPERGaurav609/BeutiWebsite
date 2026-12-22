'use client'

import { resolveMediaUrl, storeApi } from '@/lib/api'
import { useCart } from '@/lib/cart'
import { normalizeStoreProduct } from '@/lib/productMapper'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

function computeCouponDiscount(coupon, subtotal) {
  if (!coupon || subtotal <= 0) return 0
  const text = String(coupon.discountText || '').trim()
  const match = text.match(/(\d+(?:\.\d+)?)/)
  if (!match) return Math.min(subtotal, Number(coupon.discountAmount) || 0)
  const val = Number(match[1])
  if (!Number.isFinite(val) || val <= 0) return 0
  if (text.includes('%')) return Math.min(subtotal, Math.round((subtotal * val) / 100))
  return Math.min(subtotal, Math.round(val))
}

export default function CartView() {
  const {
    items,
    hydrated,
    subtotal,
    mrpTotal,
    shippingTotal,
    totalCount,
    appliedCoupon,
    addItem,
    updateQty: updateCartItemQty,
    removeItem: removeCartItem,
    setCoupon,
  } = useCart()

  const [recommended, setRecommended] = useState([])
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [checkoutNote, setCheckoutNote] = useState('')
  const [stockWarning, setStockWarning] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([
      storeApi.getProducts({ bestSeller: true, limit: 4 }).catch(() => ({ data: [] })),
      storeApi.getCoupons().catch(() => ({ data: [] })),
    ]).then(([prodRes, couponRes]) => {
      if (!active) return
      const list = Array.isArray(prodRes?.data) ? prodRes.data : []
      setRecommended(list.map(normalizeStoreProduct).filter(Boolean).slice(0, 4))
      setAvailableCoupons(Array.isArray(couponRes?.data) ? couponRes.data : [])
    })
    return () => {
      active = false
    }
  }, [])

  const updateQty = (id, delta) => {
    const target = items.find((item) => item.id === id)
    if (!target) return
    const maxStock = typeof target.stock === 'number' ? target.stock : 99
    const nextQty = target.qty + delta
    if (nextQty > maxStock) {
      setStockWarning(
        `Only ${maxStock} units of "${target.name}" are available in stock.`
      )
      updateCartItemQty(id, maxStock)
      return
    }
    setStockWarning('')
    updateCartItemQty(id, Math.max(1, nextQty))
    setCheckoutNote('')
  }

  const removeItem = (id) => {
    removeCartItem(id)
    setCheckoutNote('')
    setStockWarning('')
  }

  const addRecommended = (product) => {
    const result = addItem(product, 1)
    if (!result.ok) {
      setStockWarning(result.message || `"${product.name}" is currently out of stock.`)
      return
    }
    if (result.capped) {
      setStockWarning(
        `Only ${result.maxStock} units of "${product.name}" are available in stock.`
      )
    } else {
      setStockWarning('')
    }
    setCheckoutNote('')
  }

  const applyCouponByCode = async (rawCode) => {
    const code = String(rawCode || '').trim().toUpperCase()
    if (!code) return
    setCouponError('')
    setCouponLoading(true)
    try {
      const res = await storeApi.validateCoupon(code, subtotal)
      setCoupon(res?.data || { code, discountText: '', discountAmount: 0 })
      setCouponInput('')
    } catch (err) {
      setCouponError(err.message || 'Invalid or expired coupon code.')
    } finally {
      setCouponLoading(false)
    }
  }

  const handleApplyCoupon = async (e) => {
    e.preventDefault()
    await applyCouponByCode(couponInput)
  }

  const summary = useMemo(() => {
    const productSavings = Math.max(0, mrpTotal - subtotal)
    const couponDiscount = computeCouponDiscount(appliedCoupon, subtotal)
    const afterDiscount = Math.max(0, subtotal - couponDiscount)
    const shipping = items.length === 0 ? 0 : shippingTotal
    const total = afterDiscount + shipping

    return {
      subtotal,
      productSavings,
      couponDiscount,
      shipping,
      total,
      totalCount,
    }
  }, [items.length, subtotal, mrpTotal, shippingTotal, totalCount, appliedCoupon])

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Cart Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="Shopping Cart - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[180px] max-w-[1400px] flex-col items-center justify-center px-4 py-7 text-center sm:min-h-[250px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <div className="w-full max-w-[540px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/88 px-4 py-4 shadow-[0_10px_26px_rgba(94,7,16,0.1)] backdrop-blur-sm sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
            <nav className="mb-1.5 flex items-center justify-center gap-1.5 text-[12px] font-medium text-[#680912] sm:mb-2 sm:text-[12.5px]">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-75" />
              <Link href="/shop" className="hover:underline">
                Shop
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-75" />
              <span className="font-semibold">Cart</span>
            </nav>

            <h1
              className="text-[38px] font-normal leading-none text-[#5e0710] sm:text-[54px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Your Beauty Bag
            </h1>

            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#8d524c] sm:block md:w-28" />
              <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
              <p className="font-serif text-[15px] font-bold text-[#4c0c12] sm:text-[18px]">
                {summary.totalCount}{' '}
                {summary.totalCount === 1 ? 'Item' : 'Items'} Selected
              </p>
              <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
              <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#8d524c] sm:block md:w-28" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Cart Workspace over map.png luxury silk background */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-6 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* Dynamic Shipping Status Strip */}
          {items.length > 0 && (
            <div className="mb-6 rounded-2xl border border-[#e7cbb0] bg-[#fffaf4]/92 px-5 py-3.5 shadow-xs backdrop-blur-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] font-medium text-[#4c0c12]">
                <span className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#680912]" />
                  {summary.shipping === 0 ? (
                    <span>
                      You&apos;ve unlocked{' '}
                      <strong className="text-[#680912]">
                        FREE Shipping on your bag!
                      </strong>
                    </span>
                  ) : (
                    <span>
                      Standard Shipping Charge:{' '}
                      <strong className="text-[#680912]">
                        ₹{summary.shipping.toLocaleString('en-IN')}
                      </strong>
                    </span>
                  )}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    summary.shipping === 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#fbe8d6] text-[#680912]'
                  }`}
                >
                  {summary.shipping === 0 ? 'FREE' : `₹${summary.shipping}`}
                </span>
              </div>
            </div>
          )}

          {!hydrated ? (
            <div className="mx-auto max-w-xl rounded-[24px] border border-[#ebd4be] bg-[#fffaf4]/92 p-10 text-center shadow-[0_14px_34px_rgba(94,7,16,0.08)]">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#680912]" />
              <p className="mt-3 text-sm font-medium text-[#5c3c3e]">
                Loading your shopping bag...
              </p>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart State */
            <div className="mx-auto max-w-[540px] rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 px-5 py-10 text-center shadow-[0_14px_36px_rgba(94,7,16,0.08)] sm:px-8 sm:py-14">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fbe8d6] text-[#680912]">
                <ShoppingBag className="h-8 w-8" strokeWidth={1.75} />
              </div>
              <h2
                className="mt-4 text-[40px] font-normal leading-none text-[#5e0710]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                Your Bag is Empty
              </h2>
              <p className="mt-2 text-[14px] text-[#5c3c3e]">
                Looks like you haven&apos;t added any luxury skincare or beauty
                essentials yet.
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
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Left: Cart Items List */}
              <div className="space-y-4 lg:col-span-8">
                {stockWarning && (
                  <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-[12.5px] font-semibold text-amber-800">
                    {stockWarning}
                  </div>
                )}
                {items.map((item) => {
                  const savings = (item.originalPrice - item.price) * item.qty
                  return (
                    <div
                      key={item.id}
                      className="flex flex-row items-start gap-3.5 rounded-[20px] border border-[#ebd4be] bg-[#fffaf4]/92 p-3.5 shadow-[0_10px_26px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:items-center sm:gap-4 sm:p-5"
                    >
                      <Link
                        href={`/product/${item.id}`}
                        className="h-22 w-22 shrink-0 overflow-hidden rounded-2xl bg-[#fbe8d6] sm:h-28 sm:w-28"
                      >
                        <img
                          src={resolveMediaUrl(item.image)}
                          alt={item.name}
                          className="h-full w-full object-cover object-center"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                        <div className="min-w-0">
                          <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#8e4b50] sm:text-[11px]">
                            {item.category} • {item.size}
                          </span>
                          <Link
                            href={`/product/${item.id}`}
                            className="mt-0.5 block truncate font-serif text-[16px] font-bold text-[#4c0c12] hover:underline sm:text-[18px]"
                          >
                            {item.name}
                          </Link>

                          <div className="mt-1 flex flex-wrap items-baseline gap-1.5 sm:mt-1.5 sm:gap-2">
                            <span className="text-[15px] font-bold text-[#4c0c12] sm:text-[16px]">
                              ₹{item.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[12px] text-[#9b7a7b] line-through sm:text-[13px]">
                              ₹{item.originalPrice.toLocaleString('en-IN')}
                            </span>
                            <span className="rounded-full bg-[#fbe8d6] px-2 py-0.5 text-[10.5px] font-semibold text-[#680912] sm:px-2.5 sm:text-[11px]">
                              Save ₹{savings.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        {/* Qty Stepper + Line Total + Remove */}
                        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-4">
                          <div className="flex items-center rounded-full border border-[#e3cbb4] bg-white p-1">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#680912] transition hover:bg-[#fbe8d6]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[28px] text-center text-[13.5px] font-bold text-[#3f1417]">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#680912] transition hover:bg-[#fbe8d6]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[15.5px] font-bold text-[#4c0c12]">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="cursor-pointer rounded-full p-1.5 text-[#8c5a5d] transition hover:bg-[#fbe8d6] hover:text-[#680912]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Right: Order Summary Card */}
              <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-5 shadow-[0_14px_34px_rgba(94,7,16,0.08)] backdrop-blur-xs sm:p-6 lg:col-span-4">
                <h2
                  className="text-[38px] font-normal leading-none text-[#5e0710]"
                  style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
                >
                  Order Summary
                </h2>

                {/* Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="mt-5">
                  <label
                    htmlFor="cart-coupon"
                    className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#4c0c12]"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#680912]" />
                    <span>Promo / Coupon Code</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="cart-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value)
                        if (couponError) setCouponError('')
                      }}
                      placeholder="Enter promo code"
                      className="min-w-0 flex-1 rounded-full border border-[#e3cbb4] bg-white px-4 py-2 text-[13px] uppercase text-[#3a1216] placeholder:normal-case placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={couponLoading}
                      className="shrink-0 cursor-pointer rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c] disabled:opacity-60"
                    >
                      {couponLoading ? 'Checking...' : 'Apply'}
                    </button>
                  </div>
                  {appliedCoupon && (
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[12px] font-semibold text-emerald-700">
                      <span className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" />
                        Code {appliedCoupon.code} applied ({appliedCoupon.discountText || 'Discount'})
                      </span>
                      <button
                        type="button"
                        onClick={() => setCoupon(null)}
                        aria-label="Remove coupon"
                        className="cursor-pointer rounded p-0.5 text-emerald-800 hover:bg-emerald-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                  {couponError && (
                    <p className="mt-1.5 text-[12px] font-medium text-[#9f1239]">
                      {couponError}
                    </p>
                  )}
                  {availableCoupons.length > 0 && !appliedCoupon && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-medium text-[#7a5456]">
                        Available:
                      </span>
                      {availableCoupons.map((cp) => (
                        <button
                          key={cp._id || cp.code}
                          type="button"
                          onClick={() => applyCouponByCode(cp.code)}
                          className="cursor-pointer rounded-full border border-dashed border-[#cfa98a] bg-[#fdf6ef] px-2.5 py-0.5 text-[11px] font-semibold text-[#680912] transition hover:border-[#680912] hover:bg-[#fbe8d6]"
                        >
                          {cp.code} ({cp.discount})
                        </button>
                      ))}
                    </div>
                  )}
                </form>

                {/* Price Breakdown */}
                <div className="mt-5 space-y-2.5 border-t border-[#efe0d0] pt-4 text-[13.5px] text-[#4c2b2d]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal ({summary.totalCount} items)</span>
                    <span className="font-semibold text-[#3f1417]">
                      ₹{summary.subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Product Savings</span>
                    <span className="font-semibold">
                      -₹{summary.productSavings.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {summary.couponDiscount > 0 && appliedCoupon && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span className="font-semibold">
                        -₹{summary.couponDiscount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-[#3f1417]">
                      {summary.shipping === 0 ? 'FREE' : `₹${summary.shipping}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#efe0d0] pt-3 text-[16px] font-bold text-[#4c0c12]">
                    <span>Estimated Total</span>
                    <span>₹{summary.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>

                {checkoutNote && (
                  <p className="mt-2.5 text-center text-[12px] font-medium text-[#680912]">
                    {checkoutNote}
                  </p>
                )}

                <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#efe0d0] pt-4 text-[12px] text-[#6f4b4d]">
                  <ShieldCheck className="h-4 w-4 text-[#680912]" />
                  <span>100% Authentic • 7-Day Easy Returns</span>
                </div>
              </div>
            </div>
          )}

          {/* Complete Your Routine Add-ons */}
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#680912]" />
                <h2 className="font-serif text-[24px] font-bold text-[#4c0c12] sm:text-[28px]">
                  Complete Your Routine
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-[13px] font-semibold text-[#680912] hover:underline"
              >
                View All →
              </Link>
            </div>

            {recommended.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {recommended.map((product) => {
                  const outOfStock = product.stock <= 0
                  return (
                    <div
                      key={product.id}
                      className="flex flex-col overflow-hidden rounded-[20px] border border-[#ebd4be] bg-[#fffaf4]/92 p-3.5 shadow-[0_8px_22px_rgba(94,7,16,0.06)]"
                    >
                      <Link
                        href={`/product/${product.id}`}
                        className="block aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#fbe8d6]"
                      >
                        <img
                          src={resolveMediaUrl(product.image)}
                          alt={product.name}
                          className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
                        />
                      </Link>
                      <div className="mt-3 flex flex-1 flex-col items-center text-center">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                          {product.categoryName || 'Skincare'} • {product.size}
                        </span>
                        <Link
                          href={`/product/${product.id}`}
                          className="mt-0.5 text-[15px] font-semibold text-[#3f1417] transition hover:text-[#680912]"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="text-[15.5px] font-bold text-[#4c0c12]">
                            ₹{product.price.toLocaleString('en-IN')}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="text-[12.5px] text-[#9b7a7b] line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={outOfStock}
                          onClick={() => addRecommended(product)}
                          className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold transition ${
                            outOfStock
                              ? 'cursor-not-allowed bg-[#e5d5c6] text-[#7a5456]'
                              : 'cursor-pointer bg-[#680912] text-white hover:bg-[#4e060c]'
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{outOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
