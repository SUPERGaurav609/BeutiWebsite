export default function ContactHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
      {/* Flipped foot.png so floral cluster sits on the left and petals on the right */}
      <img
        src="/images/foot.png"
        alt="Contact Us - Outline Belle"
        className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
      />

      <div className="relative mx-auto flex min-h-[220px] max-w-[1400px] items-center justify-center px-4 py-8 text-center sm:min-h-[280px] sm:px-6 sm:pb-20 sm:pt-12 lg:px-8">
        <div className="w-full max-w-[600px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/88 px-5 py-5 shadow-[0_10px_26px_rgba(94,7,16,0.1)] backdrop-blur-sm sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
          <h1
            className="text-[44px] leading-none text-[#5e0710] sm:text-[56px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            Contact Us
          </h1>

          {/* Subtitle with Flanking Diamond Dividers */}
          <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#8d524c] sm:block md:w-28" />
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <p className="font-serif text-[17px] font-bold tracking-tight text-[#4c0c12] sm:text-[20px]">
              We&apos;d Love to Hear From You
            </p>
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#8d524c] sm:block md:w-28" />
          </div>

          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#431d1f] sm:text-[14.5px]">
            Have any questions, feedback, or need assistance?
            <br />
            Our team is here to help you.
          </p>
        </div>
      </div>
    </section>
  )
}
