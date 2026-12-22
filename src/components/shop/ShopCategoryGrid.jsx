'use client'

import { resolveMediaUrl, storeApi } from '@/lib/api'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function ShopCategoryGrid() {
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
    <section className="w-full bg-[#fdf6ef] pb-12 pt-4 sm:pb-14 sm:pt-6">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#a5665a] sm:block md:w-32" />
            <span className="hidden h-2 w-2 rotate-45 bg-[#6a0812] sm:block" />
            <h2 className="font-serif text-[28px] font-bold tracking-tight text-[#4c0c12] sm:text-[34px]">
              Shop by Category
            </h2>
            <span className="hidden h-2 w-2 rotate-45 bg-[#6a0812] sm:block" />
            <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#a5665a] sm:block md:w-32" />
          </div>
          <p className="mt-1.5 text-[13.5px] font-medium text-[#5e3838] sm:text-[14.5px]">
            Discover our premium beauty range
          </p>
        </div>

        {/* Single-Row Smooth Auto-Scroll Category Strip */}
        {loading ? (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 5 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/3] w-[220px] shrink-0 animate-pulse rounded-[18px] border border-[#f2d6be] bg-[#fbe8d6] sm:w-[250px]"
              />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-[#f2d6be] bg-[#fbe8d6]/60 p-8 text-center text-sm text-[#5e3838]">
            No categories available yet.
          </div>
        ) : (
          <div className="category-marquee-wrap relative overflow-hidden py-1">
            <div
              className={
                categories.length > 1
                  ? 'animate-category-marquee gap-5'
                  : 'flex justify-center gap-5'
              }
            >
              {trackItems.map((category, idx) => (
                <Link
                  key={`${category._id || category.slug}-${idx}`}
                  href={`/category/${category.slug}`}
                  className="group flex w-[220px] shrink-0 flex-col overflow-hidden rounded-[18px] border border-[#f2d6be] bg-[#fbe8d6] shadow-[0_8px_24px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(94,7,16,0.12)] sm:w-[250px] lg:w-[260px]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f8e1ce]">
                    <img
                      src={resolveMediaUrl(category.image || '/images/products/cat1.png')}
                      alt={category.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-center gap-3 bg-[#f9e1cb] px-4 py-3.5">
                    <span className="truncate text-[15px] font-semibold text-[#3f1417] sm:text-[16px]">
                      {category.name}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.3} />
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
