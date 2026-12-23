'use client'

import { storeApi } from '@/lib/api'
import { ArrowRight, Check, Copy, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ExclusiveOffersSection() {
  const [offers, setOffers] = useState([])
  const [coupons, setCoupons] = useState([])
  const [copiedCode, setCopiedCode] = useState('')

  useEffect(() => {
    let active = true
    Promise.all([
      storeApi.getOffers().catch(() => ({ data: [] })),
      storeApi.getCoupons().catch(() => ({ data: [] })),
    ]).then(([offerRes, couponRes]) => {
      if (!active) return
      setOffers(Array.isArray(offerRes?.data) ? offerRes.data : [])
      setCoupons(Array.isArray(couponRes?.data) ? couponRes.data : [])
    })
    return () => {
      active = false
    }
  }, [])

  if (offers.length === 0 && coupons.length === 0) return null

  const handleCopy = (code) => {
    if (!code) return
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {})
    }
    setCopiedCode(code)
    setTimeout(() => {
      setCopiedCode((curr) => (curr === code ? '' : curr))
    }, 2000)
  }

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
                Exclusive Offers
              </h2>
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            </div>
            <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
              Handpicked beauty deals &amp; live promo codes
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d9b88a] bg-white px-4 py-2 text-xs font-semibold text-[#6e0914] shadow-2xs transition hover:bg-[#6e0914] hover:text-white sm:absolute sm:right-0"
          >
            <span>Shop Deals</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer, idx) => {
            const matchedCoupon =
              offer.couponCode || coupons[idx]?.code || ''
            const isCopied = Boolean(matchedCoupon) && copiedCode === matchedCoupon

            return (
              <div
                key={offer._id || offer.id || idx}
                className="relative overflow-hidden rounded-2xl border border-[#d4af37]/60 bg-cover bg-center p-5 shadow-[0_8px_24px_rgba(70,10,16,0.14)]"
                style={{ backgroundImage: "url('/images/foot.png')" }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3a0308]/92 via-[#650002]/75 to-[#650002]/45"
                />
                <div className="relative z-10 flex h-full flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f7d894] px-3 py-0.5 text-[11px] font-extrabold text-[#650002]">
                      <Sparkles className="h-3 w-3" />
                      {offer.discount || 'Special Offer'}
                    </span>
                    <span className="text-[11px] font-medium text-[#f5e3c3]">
                      Valid till {offer.validTill || 'Limited Time'}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white">
                    {offer.title}
                  </h3>

                  <div className="flex items-center justify-between pt-1">
                    {matchedCoupon ? (
                      <button
                        type="button"
                        onClick={() => handleCopy(matchedCoupon)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#f7d894]/70 bg-white/15 px-3 py-1.5 text-xs font-bold tracking-wider text-[#f7d894] backdrop-blur-xs transition hover:bg-white/25"
                      >
                        <span>CODE: {matchedCoupon}</span>
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    ) : (
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#f7d894]/70 bg-white/15 px-3 py-1.5 text-xs font-bold text-[#f7d894] transition hover:bg-white/25"
                      >
                        <span>Shop Offer</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
