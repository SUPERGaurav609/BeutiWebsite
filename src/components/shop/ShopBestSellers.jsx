'use client'

import { ArrowRight, ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const BEST_SELLER_ITEMS = [
  {
    id: 'sk-1',
    name: 'Radiant Glow Serum',
    badge: 'Best Seller',
    rating: '4.8',
    reviews: '12k+ reviews',
    price: 999,
    originalPrice: 1499,
    image: '/images/products/cat6.png',
  },
  {
    id: 'sk-2',
    name: 'Hydra Repair Cream',
    badge: 'Featured',
    rating: '4.7',
    reviews: '10k+ reviews',
    price: 1199,
    originalPrice: 1699,
    image: '/images/products/cat7.png',
  },
  {
    id: 'sk-3',
    name: 'Age Defy Toner',
    badge: null,
    rating: '4.8',
    reviews: '8k+ reviews',
    price: 899,
    originalPrice: 1299,
    image: '/images/products/cat8.png',
  },
  {
    id: 'bc-1',
    name: 'Silky Smooth Lotion',
    badge: null,
    rating: '4.7',
    reviews: '9k+ reviews',
    price: 799,
    originalPrice: 1099,
    image: '/images/products/cat3.png',
  },
]

export default function ShopBestSellers() {
  const [addedIds, setAddedIds] = useState({})

  const handleAddToCart = (id) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }))
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }))
    }, 1500)
  }

  return (
    <section id="shop-products" className="w-full bg-[#fdf6ef] pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="relative mb-8 flex flex-col items-center justify-center gap-4 sm:mb-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#a5665a] sm:block md:w-32" />
              <span className="hidden h-2 w-2 rotate-45 bg-[#6a0812] sm:block" />
              <h2 className="font-serif text-[28px] font-bold tracking-tight text-[#4c0c12] sm:text-[34px]">
                Our Best Sellers
              </h2>
              <span className="hidden h-2 w-2 rotate-45 bg-[#6a0812] sm:block" />
              <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#a5665a] sm:block md:w-32" />
            </div>
            <p className="mt-1.5 text-[13.5px] font-medium text-[#5e3838] sm:text-[14.5px]">
              Loved by thousands of customers
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#680912] px-5 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#50060d] lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2"
          >
            <span>View All Products</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </Link>
        </div>

        {/* 4 Product Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
          {BEST_SELLER_ITEMS.map((product) => {
            const isAdded = Boolean(addedIds[product.id])
            return (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#efdac6] bg-[#fffaf4] p-3.5 shadow-[0_10px_28px_rgba(94,7,16,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(94,7,16,0.11)]"
              >
                {/* Product Image Container */}
                <Link
                  href={`/product/${product.id}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#fbe8d6]"
                >
                  {product.badge && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-[#680912] px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex flex-1 flex-col items-center px-3 pb-2 pt-4 text-center">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-[16px] font-semibold text-[#3f1417] transition hover:text-[#680912] sm:text-[17px]"
                  >
                    {product.name}
                  </Link>

                  <div className="mt-1.5 flex items-center justify-center gap-1 text-[13px] text-[#5c3c3e]">
                    <Star className="h-4 w-4 fill-[#eab308] text-[#eab308]" />
                    <span className="font-bold text-[#3f1417]">{product.rating}</span>
                    <span>({product.reviews})</span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-center gap-2">
                    <span className="text-[17px] font-bold text-[#4c0c12]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[13.5px] text-[#9b7a7b] line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="mt-4 w-full px-1">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product.id)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#680912] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c]"
                    >
                      <ShoppingCart className="h-4 w-4" strokeWidth={2} />
                      <span>{isAdded ? 'Added to Cart' : 'Add to Cart'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
