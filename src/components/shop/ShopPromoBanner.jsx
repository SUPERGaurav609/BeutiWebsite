'use client'

import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'

export default function ShopPromoBanner() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('BELLE10')
    } catch {
      // Fallback ignored in non-HTTPS contexts
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="w-full bg-[#fdf6ef] pb-10 pt-2 sm:pb-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] border border-[#d69f66]/55 bg-[#4a040c] shadow-[0_14px_36px_rgba(94,7,16,0.16)]">
          {/* Flipped crimson silk + gold gift box artwork so gift sits on the right */}
          <img
            src="/images/banners/promo-offer.jpg"
            alt="Get 10% OFF on Your First Order"
            className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
          />

          {/* Subtle inner gold frame + left readability gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px] bg-gradient-to-r from-[#2e0207]/65 via-[#3d0309]/35 to-transparent ring-1 ring-inset ring-[#f2cc93]/40"
          />

          <div className="relative flex min-h-[155px] flex-col items-start justify-center gap-4 px-6 py-7 sm:min-h-[180px] sm:flex-row sm:items-center sm:justify-start sm:px-10 md:px-14 lg:min-h-[195px]">
            <div className="md:ml-[4%] lg:ml-[6%]">
              <h2 className="font-serif text-[32px] font-semibold leading-none tracking-tight text-[#f4cfa0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[42px] lg:text-[48px]">
                Get 10% OFF
              </h2>
              <p className="mt-1.5 font-serif text-[20px] font-normal leading-tight text-white/95 sm:text-[25px] lg:text-[28px]">
                on Your First Order
              </p>
            </div>

            <div className="sm:ml-8 sm:self-end sm:pb-1 lg:ml-14">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-5 py-2.5 text-[13.5px] font-semibold text-[#2d070b] shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition hover:brightness-105 sm:px-6"
              >
                <span>{copied ? 'Code Copied: BELLE10' : 'Use Code: BELLE10'}</span>
                {copied ? (
                  <Check className="h-4 w-4" strokeWidth={2.4} />
                ) : (
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
