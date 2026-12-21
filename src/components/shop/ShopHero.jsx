import { ArrowRight } from 'lucide-react'

export default function ShopHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#4a040c]">
      {/* Background Hero Image */}
      <img
        src="/images/banners/shop-banner.jpg"
        alt="Luxury Beauty at Your Fingertips - Outline Belle"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Subtle left readability vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2c0207]/65 via-[#380309]/30 to-transparent"
      />

      <div className="relative mx-auto flex min-h-[320px] max-w-[1400px] items-center px-4 py-10 sm:min-h-[390px] sm:px-6 sm:py-12 lg:min-h-[440px] lg:px-8">
        <div className="w-full max-w-[440px] text-center md:ml-[2%] lg:ml-[4%]">
          <h1 className="font-serif text-[34px] font-semibold leading-[1.08] tracking-tight text-[#f4cfa0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[44px] lg:text-[52px]">
            Luxury Beauty
          </h1>
          <p className="mt-1 font-serif text-[24px] font-medium leading-[1.15] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] sm:text-[31px] lg:text-[36px]">
            at Your Fingertips
          </p>

          {/* Decorative Diamond Divider */}
          <div className="mt-3.5 flex items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#e8c591]" />
            <span className="h-2 w-2 rotate-45 bg-[#e8c591]" />
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#e8c591]" />
          </div>

          <p className="mx-auto mt-3 max-w-[260px] text-[13.5px] leading-relaxed text-white/95 sm:text-[15px]">
            Reveal Your Natural Glow with Outline Belle
          </p>

          <div className="mt-5">
            <a
              href="#shop-products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-6 py-2.5 text-[13.5px] font-semibold text-[#2d070b] shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition hover:brightness-105"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
