import { Eye, Gem, Heart, Leaf, Star, Target } from 'lucide-react'

const CORE_VALUES = [
  {
    line1: 'Quality',
    line2: 'First',
    icon: Gem,
    filled: false,
  },
  {
    line1: 'Customer',
    line2: 'Trust',
    icon: Heart,
    filled: true,
  },
  {
    line1: 'Natural',
    line2: 'Care',
    icon: Leaf,
    filled: true,
  },
  {
    line1: 'Timeless',
    line2: 'Beauty',
    icon: Star,
    filled: false,
  },
]

export default function MissionValuesSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#fdf3e9] via-[#fcf0e4] to-[#fae9d9] py-14 sm:py-16">
      {/* Subtle decorative corner petals */}
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute bottom-4 left-2 h-24 w-24 opacity-75 sm:h-28 sm:w-28"
        aria-hidden="true"
      >
        <path d="M22 72 Q36 56 48 74 Q34 86 22 72 Z" fill="#8b0d1b" opacity="0.85" />
        <path d="M0 115 Q45 92 95 118 L0 120 Z" fill="#e8bf98" opacity="0.55" />
      </svg>
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute right-2 top-4 h-24 w-24 opacity-75 sm:h-28 sm:w-28"
        aria-hidden="true"
      >
        <path d="M72 42 Q88 28 98 46 Q82 56 72 42 Z" fill="#8b0d1b" opacity="0.85" />
        <ellipse cx="98" cy="24" rx="16" ry="8" transform="rotate(-30 98 24)" fill="#fff5ea" opacity="0.8" />
        <ellipse cx="86" cy="14" rx="14" ry="7" transform="rotate(20 86 14)" fill="#f8d8c2" opacity="0.7" />
      </svg>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-11 lg:gap-0">
          {/* Left: Our Mission & Vision */}
          <div className="text-center lg:col-span-5 lg:pr-8">
            <h2
              className="text-[38px] leading-none text-[#5e0710] sm:text-[46px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Our Mission &amp; Vision
            </h2>
            <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12] sm:text-[18px]">
              Our Purpose. Our Promise.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Our Mission */}
              <div className="rounded-2xl border border-[#ebd4be] bg-[#fff8f1]/85 px-5 py-6 text-center shadow-[0_8px_24px_rgba(94,7,16,0.04)]">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full text-[#6a1419]">
                  <Target className="h-8 w-8" strokeWidth={1.75} />
                </div>
                <h3 className="mt-2 font-serif text-[17px] font-bold text-[#4c0c12]">
                  Our Mission
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#523032]">
                  To empower every individual with premium beauty products that enhance natural
                  beauty.
                </p>
              </div>

              {/* Our Vision */}
              <div className="rounded-2xl border border-[#ebd4be] bg-[#fff8f1]/85 px-5 py-6 text-center shadow-[0_8px_24px_rgba(94,7,16,0.04)]">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full text-[#6a1419]">
                  <Eye className="h-8 w-8" strokeWidth={1.75} />
                </div>
                <h3 className="mt-2 font-serif text-[17px] font-bold text-[#4c0c12]">
                  Our Vision
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#523032]">
                  To become a global brand known for elegance, quality and self-care innovation.
                </p>
              </div>
            </div>
          </div>

          {/* Center Vertical Divider */}
          <div className="hidden justify-center lg:col-span-1 lg:flex">
            <div className="h-56 w-px bg-gradient-to-b from-transparent via-[#9b6a56]/55 to-transparent" />
          </div>

          {/* Right: Our Core Values */}
          <div className="text-center lg:col-span-5 lg:pl-6">
            <h2
              className="text-[38px] leading-none text-[#5e0710] sm:text-[46px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Our Core Values
            </h2>
            <p className="mt-1 font-serif text-[16px] font-bold text-[#4c0c12] sm:text-[18px]">
              What We Stand For
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon
                return (
                  <div key={val.line1} className="flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d49f5c] bg-[radial-gradient(circle_at_30%_30%,#fff9f1_0%,#f7dec2_72%,#ecc295_100%)] shadow-[0_6px_18px_rgba(142,87,32,0.16)]">
                      <Icon
                        className={`h-7 w-7 text-[#8b5520] ${
                          val.filled ? 'fill-[#8b5520]' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </div>
                    <p className="mt-3 font-serif text-[15px] font-bold leading-snug text-[#4c0c12]">
                      {val.line1}
                      <br />
                      {val.line2}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
