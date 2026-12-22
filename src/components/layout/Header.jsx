'use client'

import { ArrowRight, ChevronDown, Menu, Search, ShoppingCart, User, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import TopHeader from './TopHeader'

const CATEGORY_CARDS = [
  {
    title: 'Skincare',
    subtitle: 'Serums, Creams & Sunscreens',
    href: '/skincare',
    image: '/images/products/cat1.png',
  },
  {
    title: 'Haircare',
    subtitle: 'Shampoos, Conditioners & Oils',
    href: '/haircare',
    image: '/images/products/cat2.png',
  },
  {
    title: 'Body Care',
    subtitle: 'Lotions, Scrubs & Body Wash',
    href: '/body-care',
    image: '/images/products/cat3.png',
  },
  {
    title: 'Fragrance',
    subtitle: 'Eau De Parfum & Body Mists',
    href: '/fragrance',
    image: '/images/products/cat4.png',
  },
  {
    title: 'Beauty Essentials',
    subtitle: 'Brushes, Compacts & Makeup',
    href: '/beauty',
    image: '/images/products/cat5.png',
  },
  {
    title: 'Collections',
    subtitle: 'Luxury Gift Sets & Combos',
    href: '/collections',
    image: '/images/products/cat6.png',
  },
]

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/shop', hasMegaMenu: true },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(true)

  const handleSearch = (e) => {
    e.preventDefault()
    const q = searchTerm.trim()
    setMobileOpen(false)
    if (q) {
      router.push(`/products?q=${encodeURIComponent(q)}`)
    } else {
      router.push('/products')
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full shadow-xs">
      <TopHeader />

      <div className="border-b border-[#eadfd5] bg-[#fdf6ef]">
        <div className="mx-auto flex h-[78px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu + Larger Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-[#e5d5c6] bg-white p-2 text-[#6e0914] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="flex shrink-0 items-center py-1">
              <img
                src="/images/logo.png"
                alt="Outline Belle"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>
          </div>

          {/* Center: Clean Consolidated Navigation Links */}
          <nav className="hidden items-center gap-1.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.hasMegaMenu
                  ? ['/skincare', '/haircare', '/beauty', '/collections', '/makeup'].includes(pathname)
                  : pathname === item.href

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setCategoriesOpen(true)}
                    onMouseLeave={() => setCategoriesOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setCategoriesOpen((prev) => !prev)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition ${
                        isActive || categoriesOpen
                          ? 'bg-[#f4e8dc] font-semibold text-[#6e0914]'
                          : 'text-[#3b1c1e] hover:bg-[#f4e8dc] hover:text-[#6e0914]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          categoriesOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                      />
                    </button>

                    {/* Category-Wise Cards Mega Dropdown */}
                    {categoriesOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-2.5">
                        <div className="overflow-hidden rounded-2xl border border-[#ead9c7] bg-[#fffaf4] p-4 shadow-[0_22px_50px_rgba(94,7,16,0.15)]">
                          <div className="mb-3 flex items-center justify-between border-b border-[#efe2d4] pb-2.5">
                            <div>
                              <p className="font-serif text-[16px] font-bold text-[#4c0c12]">
                                Shop by Category
                              </p>
                              <p className="text-[11.5px] text-[#7a5456]">
                                Explore luxury skincare, haircare &amp; beauty essentials
                              </p>
                            </div>
                            <Link
                              href="/shop"
                              onClick={() => setCategoriesOpen(false)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#680912] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                            >
                              <span>View All</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            {CATEGORY_CARDS.map((cat) => (
                              <Link
                                key={cat.title}
                                href={cat.href}
                                onClick={() => setCategoriesOpen(false)}
                                className="group flex items-center gap-3 rounded-xl border border-[#f2decb] bg-[#fdf6ef] p-2 transition hover:border-[#d9ad87] hover:bg-[#fbe8d6] hover:shadow-xs"
                              >
                                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f6dec8]">
                                  <img
                                    src={cat.image}
                                    alt={cat.title}
                                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-[13.5px] font-semibold text-[#3f1417] group-hover:text-[#680912]">
                                    {cat.title}
                                  </p>
                                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[#755355]">
                                    {cat.subtitle}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[#6e0914] font-semibold text-white shadow-2xs'
                      : 'text-[#3b1c1e] hover:bg-[#f4e8dc] hover:text-[#6e0914]'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right: Search Pill + Account + Cart */}
          <div className="flex items-center gap-3">
            <form
              onSubmit={handleSearch}
              className="hidden items-center rounded-full border border-[#e5d5c6] bg-white/90 px-3.5 py-1.5 shadow-2xs focus-within:border-[#7c0a16]/50 sm:flex"
            >
              <Search className="h-4 w-4 shrink-0 text-[#7c0a16]" strokeWidth={1.85} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-36 bg-transparent px-2.5 text-xs text-[#2b1d1b] placeholder:text-[#8c7b74] focus:outline-none lg:w-48"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="cursor-pointer text-[#7c0a16] transition hover:opacity-75"
              >
                <Search className="h-4 w-4" strokeWidth={1.85} />
              </button>
            </form>

            <Link
              href="/account"
              aria-label="My Account"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#7c0a16] transition hover:bg-[#f4e8dc]"
            >
              <User className="h-5 w-5" strokeWidth={1.75} />
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[#7c0a16] transition hover:bg-[#f4e8dc]"
            >
              <ShoppingCart className="h-5 w-5" strokeWidth={1.75} />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7c0a16] px-1 text-[10px] font-bold text-white">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-80 flex-col bg-[#fdf6ef] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eadfd5] pb-3">
              <img
                src="/images/logo.png"
                alt="Outline Belle"
                className="h-12 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-1.5 text-[#6e0914] hover:bg-[#f4e8dc]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="mt-4 flex items-center rounded-full border border-[#e5d5c6] bg-white px-3.5 py-2">
              <Search className="h-4 w-4 shrink-0 text-[#7c0a16]" strokeWidth={1.85} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
                className="w-full bg-transparent px-2.5 text-xs text-[#2b1d1b] placeholder:text-[#8c7b74] focus:outline-none"
              />
            </form>

            <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto pr-1">
              {NAV_ITEMS.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div key={item.label} className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#3b1c1e] hover:bg-[#f4e8dc]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileCategoriesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {mobileCategoriesOpen && (
                        <div className="grid grid-cols-2 gap-2 pl-1">
                          {CATEGORY_CARDS.map((cat) => (
                            <Link
                              key={cat.title}
                              href={cat.href}
                              onClick={() => setMobileOpen(false)}
                              className="flex flex-col overflow-hidden rounded-xl border border-[#f2decb] bg-[#fffaf4] p-1.5"
                            >
                              <img
                                src={cat.image}
                                alt={cat.title}
                                className="h-16 w-full rounded-lg object-cover"
                              />
                              <span className="mt-1.5 text-center text-[11.5px] font-semibold text-[#3f1417]">
                                {cat.title}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }

                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#6e0914] text-white'
                        : 'text-[#3b1c1e] hover:bg-[#f4e8dc]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
