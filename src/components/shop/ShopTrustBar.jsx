function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0 text-[#6a0812]" aria-hidden="true">
      <path
        d="M16 3 5.5 7.4v7.7c0 6.7 4.5 12.7 10.5 14.4 6-1.7 10.5-7.7 10.5-14.4V7.4L16 3Z"
        fill="currentColor"
      />
      <path
        d="m11.5 16.2 3 3 6-6.2"
        stroke="#fbe8d6"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function FastTruckIcon() {
  return (
    <svg viewBox="0 0 36 32" fill="none" className="h-8 w-9 shrink-0 text-[#6a0812]" aria-hidden="true">
      {/* Speed lines */}
      <rect x="1.5" y="10" width="6.5" height="2" rx="1" fill="currentColor" />
      <rect x="3" y="14" width="5" height="2" rx="1" fill="currentColor" />
      <rect x="1.5" y="18" width="6.5" height="2" rx="1" fill="currentColor" />
      {/* Cargo box */}
      <rect x="9.5" y="7" width="14" height="14" rx="2" fill="currentColor" />
      {/* Cab */}
      <path d="M24.5 11h4.6l3.4 4.2V21h-8V11Z" fill="currentColor" />
      <path d="M26 12.6h2.4l2.2 2.7H26v-2.7Z" fill="#fbe8d6" />
      {/* Wheels */}
      <circle cx="14.5" cy="22.5" r="3" fill="currentColor" stroke="#fbe8d6" strokeWidth="1.4" />
      <circle cx="28" cy="22.5" r="3" fill="currentColor" stroke="#fbe8d6" strokeWidth="1.4" />
    </svg>
  )
}

function HeadsetSupportIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0 text-[#6a0812]" aria-hidden="true">
      <path
        d="M7 16a9 9 0 0 1 18 0"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect x="5" y="14.5" width="4.5" height="8" rx="2.2" fill="currentColor" />
      <rect x="22.5" y="14.5" width="4.5" height="8" rx="2.2" fill="currentColor" />
      <path
        d="M24.5 22.5c0 2.5-2.2 4-5.5 4h-2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="26.5" r="1.8" fill="currentColor" />
    </svg>
  )
}

function BotanicalLeavesIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8 shrink-0 text-[#6a0812]" aria-hidden="true">
      {/* Center tall leaf */}
      <path
        d="M16 4c-3.5 3.6-4.8 8.2-3.3 13 1.4 1.6 5.2 1.6 6.6 0 1.5-4.8.2-9.4-3.3-13Z"
        fill="currentColor"
      />
      {/* Left leaf */}
      <path
        d="M6.5 11.5c.4 4.2 2.7 7.3 6.5 8.2 1.4-.9 1.9-2.8 1-4.8-1.4-2.3-4.1-3.4-7.5-3.4Z"
        fill="currentColor"
      />
      {/* Right leaf */}
      <path
        d="M25.5 11.5c-.4 4.2-2.7 7.3-6.5 8.2-1.4-.9-1.9-2.8-1-4.8 1.4-2.3 4.1-3.4 7.5-3.4Z"
        fill="currentColor"
      />
      {/* Stem */}
      <path
        d="M16 17v9.5M12 22.5c1.5 1.2 2.8 1.8 4 1.8s2.5-.6 4-1.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const TRUST_ITEMS = [
  {
    icon: ShieldCheckIcon,
    line1: '100% Original',
    line2: 'Products',
  },
  {
    icon: FastTruckIcon,
    line1: 'Free Shipping',
    line2: 'All Over India',
  },
  {
    icon: HeadsetSupportIcon,
    line1: '24/7 Customer',
    line2: 'Support',
  },
  {
    icon: BotanicalLeavesIcon,
    line1: 'Natural & Safe',
    line2: 'Beauty Care',
  },
]

export default function ShopTrustBar() {
  return (
    <section className="relative z-10 -mt-6 w-full pb-8 sm:-mt-8 sm:pb-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-[20px] border border-[#f2d6be] bg-[#fbe8d6] p-3 shadow-[0_12px_32px_rgba(94,7,16,0.08)] sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-0">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={item.line1}
                  className={`flex items-center justify-start gap-2.5 rounded-xl bg-[#fdf4ea]/75 px-3 py-2.5 sm:justify-center sm:gap-3.5 sm:px-4 sm:py-2 lg:rounded-none lg:bg-transparent lg:py-1.5 ${
                    idx < TRUST_ITEMS.length - 1
                      ? 'lg:border-r lg:border-[#dfc0a5]'
                      : ''
                  }`}
                >
                  <Icon />
                  <div className="min-w-0 text-left leading-tight">
                    <p className="text-[12.5px] font-semibold text-[#3f1417] sm:text-[15px]">
                      {item.line1}
                    </p>
                    <p className="mt-0.5 text-[11.5px] font-medium text-[#57282b] sm:text-[14.5px]">
                      {item.line2}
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
