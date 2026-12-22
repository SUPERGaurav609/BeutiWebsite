'use client'

import { storeApi } from '@/lib/api'
import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function PromoBanners() {
  const [copied, setCopied] = useState(false)
  const [offer, setOffer] = useState(null)
  const [coupon, setCoupon] = useState(null)

  useEffect(() => {
    let active = true
    Promise.all([
      storeApi.getOffers().catch(() => ({ data: [] })),
      storeApi.getCoupons().catch(() => ({ data: [] })),
    ]).then(([offerRes, couponRes]) => {
      if (!active) return
      const offers = Array.isArray(offerRes?.data) ? offerRes.data : []
      const coupons = Array.isArray(couponRes?.data) ? couponRes.data : []
      setOffer(offers[0] || null)
      setCoupon(coupons[0] || null)
    })
    return () => {
      active = false
    }
  }, [])

  const headline = offer?.discount
    ? `Get ${offer.discount}`
    : coupon?.discount
      ? `Get ${coupon.discount}`
      : 'Exclusive Beauty Offer'
  const subtitle = offer?.title
    ? offer.title
    : 'on Your Luxury Skincare Order'
  const couponCode = coupon?.code || ''

  const handleCopyCode = () => {
    if (!couponCode) return
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(couponCode).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="w-full bg-[#fdf6ef] pt-1 pb-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Left Promo Banner: 10% OFF */}
          <div
            className="relative flex min-h-[144px] items-center overflow-hidden rounded-2xl bg-cover bg-center px-4 py-4 shadow-[0_8px_24px_rgba(70,10,16,0.14)] sm:min-h-[140px] sm:px-7"
            style={{ backgroundImage: "url('/images/banners/promo-offer.jpg')" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#4a040b]/60 to-[#3d0308]/90 sm:via-[#4a040b]/50 sm:to-[#3d0308]/85"
            />

            <div className="relative z-10 flex w-full flex-col items-start justify-center gap-2.5 pl-[37%] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pl-[40%]">
              <div className="min-w-0">
                <h3 className="font-serif text-[20px] font-medium leading-tight tracking-tight text-[#f7d894] sm:text-[28px]">
                  {headline}
                </h3>
                <p className="mt-0.5 font-serif text-[12px] font-normal tracking-wide text-[#f5e3c3] sm:text-[14px]">
                  {subtitle}
                </p>
              </div>

              {couponCode ? (
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f7d894] to-[#ecc16b] px-3 py-1.5 text-[11px] font-semibold text-[#3f090e] shadow-sm transition hover:brightness-105 active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <span>Use Code: {couponCode}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              ) : (
                <Link
                  href="/shop"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f7d894] to-[#ecc16b] px-3 py-1.5 text-[11px] font-semibold text-[#3f090e] shadow-sm transition hover:brightness-105 sm:px-4 sm:py-2.5 sm:text-xs"
                >
                  <span>Explore Offers</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Right Promo Banner: Luxury Beauty at Your Fingertips */}
          <div
            className="relative flex min-h-[144px] items-center overflow-hidden rounded-2xl border border-[#eadfd5] bg-cover bg-center px-4 py-4 shadow-[0_8px_24px_rgba(70,10,16,0.08)] sm:min-h-[140px] sm:px-7"
            style={{ backgroundImage: "url('/images/banners/promo-luxury.jpg')" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#f6e3cc]/70 to-[#f6e3cc]/85 sm:hidden"
            />
            <div className="relative z-10 flex w-full flex-col items-start justify-center gap-2.5 pl-[40%] sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pl-[35%]">
              <div className="min-w-0">
                <h3 className="font-serif text-[17px] font-medium leading-[1.2] tracking-tight text-[#3a070c] sm:text-[22px]">
                  Luxury Beauty
                  <br />
                  at Your Fingertips
                </h3>
              </div>

              <Link
                href="/shop"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#e3b966]/80 bg-[#4a050c]/95 px-3.5 py-1.5 text-[11px] font-medium text-white shadow-sm transition hover:bg-[#6e0914] sm:px-5 sm:py-2 sm:text-xs"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
