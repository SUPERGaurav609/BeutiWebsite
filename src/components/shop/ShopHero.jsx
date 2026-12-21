import { ArrowRight } from 'lucide-react'

export default function ShopHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#4a040c]">
      {/* Background Hero Image */}
      <img
        src="/images/banners/shop-banner.jpg"
        alt="Luxury Beauty at Your Fingertips - Outline Belle"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_top] sm:object-center"
      />

      {/* Subtle left readability vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2c0207]/92 via-[#380309]/70 to-[#380309]/20 sm:from-[#2c0207]/65 sm:via-[#380309]/30 sm:to-transparent"
      />

      <div className="relative mx-auto flex min-h-[270px] max-w-[1400px] items-center px-5 py-8 sm:min-h-[390px] sm:px-6 sm:py-12 lg:min-h-[440px] lg:px-8">
        <div className="w-full max-w-[235px] text-left sm:max-w-[440px] sm:text-center md:ml-[2%] lg:ml-[4%]">
          <h1 className="font-serif text-[28px] font-semibold leading-[1.08] tracking-tight text-[#f4cfa0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[44px] lg:text-[52px]">
            Luxury Beauty
          </h1>
          <p className="mt-1 font-serif text-[20px] font-medium leading-[1.15] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)] sm:text-[31px] lg:text-[36px]">
            at Your Fingertips
          </p>

          {/* Decorative Diamond Divider */}
          <div className="mt-3 flex items-center justify-start gap-2 sm:mt-3.5 sm:justify-center sm:gap-2.5" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#e8c591] sm:w-20" />
            <span className="h-2 w-2 rotate-45 bg-[#e8c591]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#e8c591] sm:w-20" />
          </div>

          <p className="mt-2.5 max-w-[215px] text-[12.5px] leading-relaxed text-white/95 sm:mx-auto sm:mt-3 sm:max-w-[260px] sm:text-[15px]">
            Reveal Your Natural Glow with Outline Belle
          </p>

          <div className="mt-4 sm:mt-5">
            <a
              href="#shop-products"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f4cd84] via-[#e2ae58] to-[#cf933c] px-5 py-2 text-[12.5px] font-semibold text-[#2d070b] shadow-[0_8px_22px_rgba(0,0,0,0.28)] transition hover:brightness-105 sm:px-6 sm:py-2.5 sm:text-[13.5px]"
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
