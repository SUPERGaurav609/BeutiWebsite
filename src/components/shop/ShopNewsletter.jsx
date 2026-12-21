'use client'

import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function ShopNewsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#4a040c]">
      {/* Background Silk & Floating Leaves Artwork */}
      <img
        src="/images/banners/newsletter-bg2.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Subtle dark vignette for crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#2b0206]/40"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 py-10 text-center sm:px-6 sm:py-12 lg:px-8">
        {/* Heading with diamond dividers */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#e8c591] sm:block md:w-32" />
          <span className="hidden h-2 w-2 rotate-45 bg-[#e8c591] sm:block" />
          <h2 className="font-serif text-[26px] font-bold tracking-tight text-[#f6d5a3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-[33px]">
            Stay Beautiful, Stay Updated
          </h2>
          <span className="hidden h-2 w-2 rotate-45 bg-[#e8c591] sm:block" />
          <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#e8c591] sm:block md:w-32" />
        </div>

        <p className="mt-1.5 text-[13.5px] font-medium text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:text-[14.5px]">
          Subscribe to our newsletter for exclusive offers and beauty tips.
        </p>

        {/* Centered Pill Form */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-5 flex w-full max-w-[440px] items-center rounded-full bg-white p-1 shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (subscribed) setSubscribed(false)
            }}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:outline-none sm:text-[13.5px]"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-5 py-2.5 text-[13px] font-semibold text-[#33080c] shadow-sm transition hover:brightness-105"
          >
            <span>Subscribe</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </form>

        {subscribed && (
          <p className="mt-2.5 text-[12.5px] font-semibold text-[#f8ddb0]">
            Thank you for subscribing to Outline Belle!
          </p>
        )}
      </div>
    </section>
  )
}
