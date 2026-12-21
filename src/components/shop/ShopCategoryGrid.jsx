import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const SHOP_CATEGORIES = [
  {
    title: 'Skincare',
    href: '/skincare',
    image: '/images/products/cat1.png',
  },
  {
    title: 'Haircare',
    href: '/haircare',
    image: '/images/products/cat2.png',
  },
  {
    title: 'Body Care',
    href: '/body-care',
    image: '/images/products/cat3.png',
  },
  {
    title: 'Fragrance',
    href: '/fragrance',
    image: '/images/products/cat4.png',
  },
  {
    title: 'Beauty Essentials',
    href: '/beauty',
    image: '/images/products/cat5.png',
  },
]

export default function ShopCategoryGrid() {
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

        {/* 5 Category Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SHOP_CATEGORIES.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-[#f2d6be] bg-[#fbe8d6] shadow-[0_8px_24px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(94,7,16,0.12)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f8e1ce]">
                <img
                  src={category.image}
                  alt={category.title}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-center gap-3 bg-[#f9e1cb] px-4 py-3.5">
                <span className="text-[15.5px] font-semibold text-[#3f1417] sm:text-[16px]">
                  {category.title}
                </span>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#680912] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.3} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
