import { ArrowRight } from 'lucide-react'

export default function AboutHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
      {/* Background Banner Image */}
      <img
        src="/images/about_banner.png"
        alt="Welcome to Outline Belle - Where Beauty Meets Elegance"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left"
      />

      <div className="relative mx-auto flex min-h-[360px] max-w-[1400px] items-center justify-end px-4 py-8 sm:min-h-[430px] sm:px-6 sm:py-10 lg:min-h-[480px] lg:px-10">
        <div className="w-full max-w-[430px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/88 p-5 text-center shadow-[0_12px_32px_rgba(94,7,16,0.12)] backdrop-blur-sm sm:p-6 lg:w-[39%] lg:max-w-[450px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pr-2 lg:shadow-none lg:backdrop-blur-none">
          {/* Top Pill Badge */}
          <span className="inline-block rounded-full bg-[#680912] px-6 py-1.5 text-[13.5px] font-semibold tracking-wide text-white shadow-sm">
            About Us
          </span>

          {/* Script Welcome & Brand Name */}
          <p
            className="mt-2.5 text-[28px] leading-tight text-[#4c0c12] sm:text-[34px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            Welcome to
          </p>
          <h1
            className="-mt-1 text-[46px] leading-[0.95] text-[#5e0710] sm:text-[56px] lg:text-[62px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            Outline Belle
          </h1>

          {/* Subheading */}
          <h2 className="mt-1.5 font-serif text-[19px] font-bold tracking-tight text-[#4c0c12] sm:text-[22px]">
            Where Beauty Meets Elegance
          </h2>

          {/* Decorative Diamond Divider */}
          <div className="mt-2 flex items-center justify-center gap-2.5" aria-hidden="true">
            <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#680912]" />
            <span className="h-2 w-2 rotate-45 bg-[#680912]" />
            <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#680912]" />
          </div>

          {/* Left-Aligned Clean Paragraph */}
          <p className="mx-auto mt-3 max-w-[385px] text-left text-[13px] leading-relaxed text-[#431d1f] sm:text-[14px]">
            At Outline Belle, we believe that true beauty is a reflection of confidence. Our
            premium beauty and skincare products are crafted with love, care, and the finest
            ingredients to bring out your natural glow.
          </p>

          {/* CTA Button */}
          <div className="mt-5">
            <a
              href="#our-story"
              className="inline-flex items-center gap-2 rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
            >
              <span>Our Story</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
