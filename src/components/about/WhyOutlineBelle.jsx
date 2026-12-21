import { Check, Gem, Star, Trophy, Users } from 'lucide-react'

const REASONS = [
  'Premium Quality Products',
  'Elegant & Luxurious Packaging',
  'Safe & Skin-Friendly Formula',
  'Cruelty-Free',
  'Long-Lasting Results',
  'Trusted by Thousands',
]

const STATS = [
  {
    icon: Gem,
    value: '100%',
    label: 'Premium Quality',
    filled: false,
  },
  {
    icon: Users,
    value: '1M+',
    label: 'Happy Customers',
    filled: true,
  },
  {
    icon: Star,
    value: '4.8/5',
    label: 'Customer Rating',
    filled: false,
  },
  {
    icon: Trophy,
    value: '5+ Years',
    label: 'Of Excellence',
    filled: true,
  },
]

export default function WhyOutlineBelle() {
  return (
    <section className="w-full bg-[#fdf6ef] pb-14">
      {/* Top Crimson Silk & Product Banner */}
      <div className="relative w-full overflow-hidden bg-[#4a040c]">
        <img
          src="/images/brand.png"
          alt="Why Choose Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right"
        />

        {/* Subtle left readability gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2c0207]/90 via-[#380309]/75 to-[#380309]/45 sm:from-[#2c0207]/70 sm:via-[#380309]/35 sm:to-transparent"
        />

        <div className="relative mx-auto flex min-h-[320px] max-w-[1400px] items-center px-5 pb-16 pt-9 sm:min-h-[390px] sm:px-6 sm:pb-20 sm:pt-12 lg:min-h-[420px] lg:px-10">
          <div className="w-full max-w-[590px] lg:ml-[2%]">
            <h2
              className="text-[38px] leading-tight text-[#f6d5a3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:text-[46px] lg:text-[50px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Why Choose Outline Belle?
            </h2>
            <p className="mt-1 font-serif text-[17px] font-semibold text-white sm:text-[20px]">
              Because You Deserve the Best
            </p>

            {/* 2-Column Checklist */}
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {REASONS.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f4cfa0] text-[#4a040c] shadow-2xs">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-[13.5px] font-medium text-white/95 sm:text-[14.5px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Stats Strip */}
      <div className="relative z-10 -mt-9 mx-auto max-w-[1400px] px-4 sm:-mt-11 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-[#f0d8c0] bg-[#fcf0e3] px-4 py-4 shadow-[0_12px_32px_rgba(94,7,16,0.1)] sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-0">
            {STATS.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className={`flex items-center justify-center gap-3.5 px-3 py-1.5 ${
                    idx < STATS.length - 1 ? 'lg:border-r lg:border-[#dcc0a6]' : ''
                  }`}
                >
                  <Icon
                    className={`h-8 w-8 shrink-0 text-[#9c6634] ${
                      stat.filled ? 'fill-[#9c6634]' : ''
                    }`}
                    strokeWidth={1.7}
                  />
                  <div className="text-left leading-tight">
                    <p className="font-serif text-[21px] font-bold text-[#4c0c12] sm:text-[24px]">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[12px] font-medium text-[#5e3838] sm:text-[13px]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
