'use client'

import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function NewsletterSection() {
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
      {/* Background Silk & Face Outline Artwork */}
      <img
        src="/images/banners/newsletter-bg.jpg"
        alt="Outline Belle Newsletter"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Subtle readability gradient over center-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#280207]/60 via-[#380309]/40 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[195px] max-w-[1400px] items-center px-4 py-8 sm:min-h-[215px] sm:px-6 sm:py-9 lg:min-h-[230px] lg:px-8">
        <div className="w-full">
          <div className="max-w-[540px] md:ml-[11%] lg:ml-[14%]">
            <h2 className="font-serif text-[25px] font-semibold leading-tight tracking-tight text-[#f6d5a3] sm:text-[31px] lg:text-[33px]">
              Stay Beautiful, Stay Updated
            </h2>
            <p className="mt-1 text-[13px] font-normal text-white/90 sm:text-[14.5px]">
              Subscribe to our newsletter for exclusive offers and beauty tips.
            </p>
          </div>

          <div className="mt-5 md:ml-[26%] lg:ml-[29%]">
            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-[430px] items-center rounded-full bg-white p-1 shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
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
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-4 py-2 text-[12.5px] font-semibold text-[#33080c] shadow-sm transition hover:brightness-105 sm:px-5 sm:py-2.5 sm:text-[13px]"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            </form>

            {subscribed && (
              <p className="mt-2.5 text-[12.5px] font-medium text-[#f8ddb0]">
                Thank you for subscribing to Outline Belle!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
