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
    title: 'Makeup',
    href: '/makeup',
    image: '/images/products/cat4.png',
  },
  {
    title: 'Beauty Essentials',
    href: '/beauty',
    image: '/images/products/cat5.png',
  },
]

export default function ShopByCategory() {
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

        {/* 4 Category Image Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHOP_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#eadfd5] bg-[#f8e9dc] shadow-[0_10px_28px_rgba(70,10,16,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(70,10,16,0.14)]"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              {/* Crimson Silk Bottom Gradient Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3b0308]/95 via-[#58050d]/35 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                <h3 className="font-serif text-xl font-semibold tracking-tight text-white">
                  {cat.title}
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
    </section>
  )
}
