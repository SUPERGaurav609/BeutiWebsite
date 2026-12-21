import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const CATEGORY_CARDS = [
  {
    title: 'Skincare',
    href: '/skincare',
    image: '/images/categories/skincare.jpg?v=2',
  },
  {
    title: 'Haircare',
    href: '/haircare',
    image: '/images/categories/haircare.jpg?v=2',
  },
  {
    title: 'Makeup',
    href: '/makeup',
    image: '/images/categories/makeup.jpg?v=2',
  },
  {
    title: 'Beauty Tools',
    href: '/beauty',
    image: '/images/categories/beauty-tools.svg?v=2',
  },
  {
    title: 'Combos',
    href: '/shop',
    image: '/images/categories/combos.svg?v=2',
  },
  {
    title: 'New Launches',
    href: '/collections',
    image: '/images/categories/new-launches.svg?v=2',
  },
]

export default function CategoryStrip() {
  return (
    <section className="w-full bg-[#fdf6ef] py-6 sm:py-7">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#efe2d4] bg-[#fffaf4] px-4 py-4 shadow-[0_8px_28px_rgba(94,7,16,0.05)] sm:px-7 sm:py-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-[#fdf3e9]"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#ead6c3] bg-[#f8e9dc] shadow-2xs transition group-hover:scale-105 group-hover:border-[#d6ae65] sm:h-16 sm:w-16">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-xs font-bold text-[#2b1d1b] sm:text-[13.5px]">
                    {cat.title}
                  </h2>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap text-[#7c0a16] transition group-hover:translate-x-0.5">
                    <span>Discover More</span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
