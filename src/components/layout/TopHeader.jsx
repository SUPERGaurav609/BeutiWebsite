import { Heart } from 'lucide-react'
import Link from 'next/link'

export default function TopHeader() {
  return (
    <div className="w-full bg-gradient-to-r from-[#58040d] via-[#740915] to-[#58040d] text-white">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-2.5 py-1.5 text-[10.5px] sm:px-6 sm:py-2 sm:text-[11.5px] lg:px-8">
        {/* Left spacer for centering on desktop */}
        <div className="hidden w-48 lg:block" />

        {/* Center Announcement */}
        <p className="flex flex-1 items-center justify-center gap-1.5 text-center font-medium tracking-wide text-white/95">
          <span className="shrink-0 text-[#f3c66c]" aria-hidden="true">
            &#9733;
          </span>
          <span className="truncate sm:hidden">
            Free Shipping Above ₹999 | 10% Off First Order
          </span>
          <span className="hidden sm:inline">
            Free Shipping on Orders Above ₹999 | Get 10% Off on Your First Order
          </span>
          <span className="shrink-0 text-[#f3c66c]" aria-hidden="true">
            &#9733;
          </span>
        </p>

        {/* Right Utility Links */}
        <div className="hidden items-center gap-3 whitespace-nowrap text-white/90 md:flex">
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
