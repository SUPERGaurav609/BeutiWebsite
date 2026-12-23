'use client'

import { Check, Heart, ShoppingCart, Star } from 'lucide-react'
import Link from 'next/link'

export default function HomeProductCard({
  product,
  isWishlisted,
  isAdded,
  onToggleWishlist,
  onAddToCart,
}) {
  const outOfStock = product.stock <= 0
  const discountPct =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-[#efe2d4] bg-white p-3.5 shadow-[0_6px_20px_rgba(94,7,16,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(94,7,16,0.09)]">
      <div className="flex items-center justify-between">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold text-white ${
            outOfStock ? 'bg-rose-700' : 'bg-[#6e0914]'
          }`}
        >
          {outOfStock
            ? 'Out of Stock'
            : discountPct > 0
              ? `-${discountPct}%`
              : product.badge}
        </span>

        <button
          type="button"
          onClick={() => onToggleWishlist(product)}
          aria-label={`Add ${product.name} to wishlist`}
          className="cursor-pointer rounded-full p-1 text-[#6e0914] transition hover:bg-[#fdf6ef]"
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? 'fill-[#6e0914]' : ''}`}
            strokeWidth={1.85}
          />
        </button>
      </div>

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
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#8c7b74] line-through tabular-nums">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={() => onAddToCart(product)}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold shadow-2xs transition ${
            outOfStock
              ? 'cursor-not-allowed bg-[#e5d5c6] text-[#7a5456]'
              : 'cursor-pointer bg-[#6e0914] text-white hover:bg-[#52050d] active:scale-[0.99]'
          }`}
        >
          {outOfStock ? (
            <span>Out of Stock</span>
          ) : isAdded ? (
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
}
