import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function OurTeamSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
      {/* Background Image with Team Polaroid Visuals */}
      <img
        src="/images/medical.png"
        alt="Our Team - Outline Belle Beauty Experts"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left"
      />

      <div className="relative mx-auto flex min-h-[290px] max-w-[1400px] items-center justify-end px-4 py-8 sm:min-h-[340px] sm:px-6 sm:py-12 lg:min-h-[370px] lg:px-10">
        <div className="w-full max-w-[490px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/90 p-5 shadow-[0_12px_32px_rgba(94,7,16,0.12)] backdrop-blur-sm sm:p-6 lg:w-[46%] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pr-4 lg:shadow-none lg:backdrop-blur-none">
          {/* Calligraphic Heading + Gold Diamond Line */}
          <div className="flex items-center gap-3">
            <h2
              className="text-[42px] leading-none text-[#5e0710] sm:text-[50px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Our Team
            </h2>
            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rotate-45 bg-[#b8864b]" />
              <span className="h-px w-20 bg-gradient-to-r from-[#b8864b] to-transparent sm:w-24" />
            </div>
          </div>

          {/* Subheading */}
          <h3 className="mt-1 font-serif text-[19px] font-bold tracking-tight text-[#4c0c12] sm:text-[22px]">
            Beauty Experts, Always by Your Side
          </h3>

          {/* Paragraph */}
          <p className="mt-2.5 max-w-[430px] text-[13.5px] leading-relaxed text-[#431d1f] sm:text-[14.5px]">
            Our team of beauty experts, designers, and skincare specialists work together to
            bring you the best in beauty and care.
          </p>

          {/* CTA Button */}
          <div className="mt-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
            >
              <span>Meet Our Team</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
