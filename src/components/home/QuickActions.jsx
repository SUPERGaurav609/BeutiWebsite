import { Heart, LayoutGrid, Package, Shapes } from 'lucide-react'
import Link from 'next/link'

const ACTIONS = [
  {
    label: 'All Products',
    href: '/products',
    icon: LayoutGrid,
  },
  {
    label: 'Categories',
    href: '/shop',
    icon: Shapes,
  },
  {
    label: 'Wishlist',
    href: '/wishlist',
    icon: Heart,
  },
  {
    label: 'My Orders',
    href: '/track-order',
    icon: Package,
  },
]

export default function QuickActions() {
  return (
    <section className="w-full bg-[#fdf6ef] pt-6 pb-2">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          {ACTIONS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-2 text-center"
              >
                <span className="flex h-13 w-13 items-center justify-center rounded-full border border-[#ead6c2] bg-white text-[#6e0914] shadow-[0_6px_16px_rgba(94,7,16,0.06)] transition group-hover:-translate-y-0.5 group-hover:border-[#d4af37] group-hover:bg-[#6e0914] group-hover:text-white sm:h-15 sm:w-15">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.9} />
                </span>
                <span className="text-[11.5px] font-semibold text-[#3f090e] sm:text-xs">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
