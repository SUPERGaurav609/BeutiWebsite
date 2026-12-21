import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function OurStorySection() {
  return (
    <section id="our-story" className="relative w-full overflow-hidden bg-[#f8e7d6]">
      {/* Background Image with Boutique Visual */}
      <img
        src="/images/about.png"
        alt="Our Story - Outline Belle Boutique"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
      />

      <div className="relative mx-auto flex min-h-[320px] max-w-[1400px] items-center px-4 py-8 sm:min-h-[390px] sm:px-6 sm:py-12 lg:min-h-[430px] lg:px-10">
        <div className="w-full max-w-[470px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/90 p-5 shadow-[0_12px_32px_rgba(94,7,16,0.14)] backdrop-blur-sm sm:p-6 lg:ml-[2%] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
          {/* Calligraphic Heading + Gold Diamond Line */}
          <div className="flex items-center gap-3">
            <h2
              className="text-[42px] leading-none text-[#5e0710] sm:text-[50px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Our Story
            </h2>
            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rotate-45 bg-[#b8864b]" />
              <span className="h-px w-20 bg-gradient-to-r from-[#b8864b] to-transparent sm:w-24" />
            </div>
          </div>

          {/* Subheading */}
          <h3 className="mt-1 font-serif text-[21px] font-bold tracking-tight text-[#4c0c12] sm:text-[24px]">
            A Journey of Beauty &amp; Confidence
          </h3>

          {/* Story Paragraph */}
          <p className="mt-3 max-w-[430px] text-[13.5px] leading-relaxed text-[#431d1f] sm:text-[14.5px]">
            Outline Belle was born from a simple idea — to make every woman feel beautiful,
            confident, and special. With a passion for premium quality and a commitment to
            self-care, we create products that celebrate your unique beauty.
          </p>

          {/* CTA Button */}
          <div className="mt-5">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
            >
              <span>Know More About Us</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
