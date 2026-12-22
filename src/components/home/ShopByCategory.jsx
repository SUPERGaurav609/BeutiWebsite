'use client'

import { resolveMediaUrl, storeApi } from '@/lib/api'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ShopByCategory() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    storeApi
      .getCategories()
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data) ? res.data : []
        setCategories(list)
      })
      .catch(() => {
        if (active) setCategories([])
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const trackItems =
    categories.length > 1 ? [...categories, ...categories] : categories

  return (
    <section className="w-full bg-[#fdf6ef] pt-2 pb-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
              &#9670;
            </span>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4a060d] sm:text-3xl">
              Shop by Category
            </h2>
            <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
              &#9670;
            </span>
            <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
          </div>
          <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
            Explore our premium beauty collections
          </p>
        </div>

        {/* Single-Row Smooth Auto-Scroll Category Cards */}
        {loading ? (
          <div className="mt-6 flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[16/10] w-[260px] shrink-0 animate-pulse rounded-2xl border border-[#eadfd5] bg-[#f8e9dc] sm:w-[310px]"
              />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#eadfd5] bg-white p-8 text-center text-sm text-[#6f5a52]">
            No categories available yet.
          </div>
        ) : (
          <div className="category-marquee-wrap relative mt-6 overflow-hidden py-1">
            <div
              className={
                categories.length > 1
                  ? 'animate-category-marquee gap-5'
                  : 'flex justify-center gap-5'
              }
            >
              {trackItems.map((cat, idx) => (
                <Link
                  key={`${cat._id || cat.slug}-${idx}`}
                  href={`/category/${cat.slug}`}
                  className="group relative aspect-[16/10] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[#eadfd5] bg-[#f8e9dc] shadow-[0_10px_28px_rgba(70,10,16,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(70,10,16,0.14)] sm:w-[300px] lg:w-[320px]"
                >
                  <img
                    src={resolveMediaUrl(cat.image || '/images/products/cat1.png')}
                    alt={cat.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* Crimson Silk Bottom Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3b0308]/95 via-[#58050d]/35 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                    <h3 className="font-serif text-xl font-semibold tracking-tight text-white">
                      {cat.name}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#f9e5b8] transition group-hover:translate-x-1">
                      <span>Shop Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
