import { ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    city: 'Lucknow',
    initials: 'PS',
    quote: '"Outline Belle products are amazing! My skin has never looked better."',
  },
  {
    name: 'Anjali Verma',
    city: 'Kanpur',
    initials: 'AV',
    quote: '"Premium quality and long-lasting results. Highly recommended!"',
  },
  {
    name: 'Neha Singh',
    city: 'Varanasi',
    initials: 'NS',
    quote: '"A perfect blend of luxury and natural care."',
  },
]

export default function TestimonialsCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
      {/* Background Silk & Crimson Ribbon Artwork */}
      <img
        src="/images/foot.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8">
        {/* Top Row: What Our Customers Say + 3 Testimonial Cards */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-4 lg:text-left">
            <h2
              className="text-[36px] leading-none text-[#5e0710] sm:text-[42px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              What Our Customers Say
            </h2>
            <p className="mt-1.5 font-serif text-[16px] font-bold text-[#4c0c12] sm:text-[18px]">
              Real Stories. Real Confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex items-start gap-3 rounded-2xl border border-[#ebd4be] bg-[#fffaf4]/92 px-4 py-3.5 shadow-[0_8px_24px_rgba(94,7,16,0.07)] backdrop-blur-xs"
              >
                {/* Avatar */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#d49f5c] bg-gradient-to-br from-[#680912] to-[#9b1b29] font-serif text-[13px] font-bold text-[#f6d5a3] shadow-xs">
                  {item.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[12px] leading-snug text-[#431d1f]">{item.quote}</p>

                  <div className="mt-1.5 flex items-center gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3 w-3 fill-[#eab308] text-[#eab308]"
                      />
                    ))}
                  </div>

                  <p className="mt-1 text-[13.5px] font-bold text-[#4c0c12]">{item.name}</p>
                  <p className="text-[11.5px] text-[#7a5456]">{item.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Crimson Ribbon CTA */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#5a0710]/92 px-5 py-6 text-center shadow-[0_12px_30px_rgba(70,4,11,0.22)] sm:mt-12 md:flex-row md:rounded-none md:bg-transparent md:px-0 md:py-0 md:pt-4 md:text-left md:shadow-none lg:pl-[18%] lg:pr-[16%]">
          <div>
            <h3
              className="text-[38px] leading-none text-[#f6d5a3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)] sm:text-[46px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Be Beautiful. Be You.
            </h3>
            <p className="mt-1 text-[13px] font-normal text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] sm:text-[14px]">
              Discover the elegance of Outline Belle and embrace your natural beauty.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-6 py-2.5 text-[13.5px] font-semibold text-[#33080c] shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition hover:brightness-105"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </section>
  )
}
