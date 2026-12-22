'use client'

import { storeApi } from '@/lib/api'
import { Heart } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const FALLBACK_OFFERS = [
  {
    title: 'Explore Outline Belle Luxury Skincare & Clean Beauty',
    discount: '100% Authentic',
  },
]

export default function TopHeader() {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    let active = true
    storeApi
      .getOffers()
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        setOffers(list)
      })
      .catch(() => {
        if (active) setOffers([])
      })
    return () => {
      active = false
    }
  }, [])

  const activeOffers = offers.length > 0 ? offers : FALLBACK_OFFERS
  // Repeat enough times so even 1 offer scrolls smoothly and seamlessly
  const baseTrack =
    activeOffers.length === 1
      ? [activeOffers[0], activeOffers[0], activeOffers[0]]
      : activeOffers
  const marqueeItems = [...baseTrack, ...baseTrack]

  return (
    <div className="w-full bg-gradient-to-r from-[#58040d] via-[#740915] to-[#58040d] text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-2.5 py-1.5 text-[10.5px] sm:px-6 sm:py-2 sm:text-[11.5px] lg:px-8">
        {/* Continuous Scrolling Offer Marquee */}
        <div className="offer-marquee-wrap relative min-w-0 flex-1 overflow-hidden">
          <div className="animate-offer-marquee items-center gap-8 font-medium tracking-wide text-white/95">
            {marqueeItems.map((offer, idx) => (
              <Link
                key={`${offer._id || offer.title}-${idx}`}
                href="/shop"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap transition hover:text-[#f3c66c]"
              >
                <span className="text-[#f3c66c]" aria-hidden="true">
                  &#9733;
                </span>
                <span>{offer.title}</span>
                {offer.discount && (
                  <span className="rounded-full bg-[#f3c66c]/20 px-2 py-0.5 text-[10px] font-bold text-[#f3c66c]">
                    {offer.discount}
                  </span>
                )}
                {offer.validTill && (
                  <span className="hidden text-white/75 sm:inline">
                    (Valid till {offer.validTill})
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Utility Links */}
        <div className="hidden shrink-0 items-center gap-3 whitespace-nowrap text-white/90 md:flex">
          <Link href="/help" className="transition hover:text-[#f3c66c]">
            Help
          </Link>
          <span className="text-white/35">|</span>
          <Link
            href="/wishlist"
            className="inline-flex items-center gap-1 transition hover:text-[#f3c66c]"
          >
            <span>Wishlist</span>
            <Heart className="h-3.5 w-3.5" strokeWidth={1.85} />
          </Link>
        </div>
      </div>
    </div>
  )
}
