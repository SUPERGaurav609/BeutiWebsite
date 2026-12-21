'use client'

import { useState } from 'react'
import { ArrowRight, Check, Heart, ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'

const BEST_SELLERS = [
  {
    id: 'sk-1',
    name: 'Radiance Face Serum',
    discount: '-20%',
    rating: '4.8',
    reviews: '12k+',
    price: 799,
    mrp: 999,
    image: '/images/products/cat6.png',
  },
  {
    id: 'sk-2',
    name: 'Hydra Glow Moisturizer',
    discount: '-15%',
    rating: '4.7',
    reviews: '9k+',
    price: 849,
    mrp: 999,
    image: '/images/products/cat7.png',
  },
  {
    id: 'sk-3',
    name: 'Ultra Matte Sunscreen',
    discount: '-25%',
    rating: '4.8',
    reviews: '14k+',
    price: 749,
    mrp: 999,
    image: '/images/products/cat3.png',
  },
  {
    id: 'hc-1',
    name: 'Hair Strength Shampoo',
    discount: '-20%',
    rating: '4.7',
    reviews: '11k+',
    price: 599,
    mrp: 749,
    image: '/images/products/cat2.png',
  },
  {
    id: 'mk-1',
    name: 'Long Stay Matte Lipstick',
    discount: '-15%',
    rating: '4.8',
    reviews: '8k+',
    price: 679,
    mrp: 799,
    image: '/images/products/cat8.png',
  },
  {
    id: 'be-2',
    name: 'Perfect Finish Compact',
    discount: '-30%',
    rating: '4.7',
    reviews: '7k+',
    price: 699,
    mrp: 999,
    image: '/images/products/cat5.png',
  },
]

export default function BestSellers() {
  const [wishlist, setWishlist] = useState({})
  const [addedId, setAddedId] = useState(null)

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleAddToCart = (id) => {
    setAddedId(id)
    setTimeout(() => {
      setAddedId((curr) => (curr === id ? null : curr))
    }, 1500)
  }

  return (
    <section className="w-full bg-[#fdf6ef] pt-2 pb-12">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading Row */}
        <div className="relative flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#4a060d] sm:text-3xl">
                Our Best Sellers
              </h2>
              <span className="hidden text-[10px] text-[#7c0a16] sm:inline-block">
                &#9670;
              </span>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#a14f55] sm:inline-block lg:w-24" />
            </div>
            <p className="mt-1 text-xs text-[#6f5a52] sm:text-sm">
              Loved by thousands of beauty enthusiasts
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6e0914] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#52050d] sm:absolute sm:right-0"
          >
            <span>View All Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 6 Product Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {BEST_SELLERS.map((product) => {
            const isWishlisted = Boolean(wishlist[product.id])
            const isAdded = addedId === product.id

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#efe2d4] bg-white p-3.5 shadow-[0_6px_20px_rgba(94,7,16,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(94,7,16,0.09)]"
              >
                {/* Top Discount Badge + Wishlist Heart */}
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#6e0914] px-2.5 py-0.5 text-[10.5px] font-bold text-white">
                    {product.discount}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Add ${product.name} to wishlist`}
                    className="cursor-pointer rounded-full p-1 text-[#6e0914] transition hover:bg-[#fdf6ef]"
                  >
                    <Heart
                      className={`h-4 w-4 ${isWishlisted ? 'fill-[#6e0914]' : ''}`}
                      strokeWidth={1.85}
                    />
                  </button>
                </div>

                {/* Product Image */}
                <Link
                  href={`/product/${product.id}`}
                  className="my-2 flex h-36 w-full items-center justify-center overflow-hidden rounded-xl bg-white"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </Link>

                {/* Rating, Title, Price & Add to Cart */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs">
                    <Star className="h-3.5 w-3.5 fill-[#eab308] text-[#eab308]" />
                    <span className="font-bold text-[#2b1d1b]">{product.rating}</span>
                    <span className="text-[#7c6f68]">({product.reviews})</span>
                  </div>

                  <Link
                    href={`/product/${product.id}`}
                    title={product.name}
                    className="mt-1 block truncate text-[13px] font-bold text-[#2b1d1b] transition hover:text-[#6e0914]"
                  >
                    {product.name}
                  </Link>

                  <div className="mt-1 flex items-center justify-center gap-2">
                    <span className="text-sm font-bold text-[#2b1d1b] tabular-nums">
                      ₹{product.price}
                    </span>
                    <span className="text-xs text-[#8c7b74] line-through tabular-nums">
                      ₹{product.mrp}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product.id)}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#6e0914] py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#52050d] active:scale-[0.99]"
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
