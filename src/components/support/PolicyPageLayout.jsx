import { ArrowRight, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const POLICY_LINKS = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Track Order', href: '/track-order' },
  { label: 'Shipping & Returns', href: '/shipping-returns' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
]

export default function PolicyPageLayout({
  title,
  subtitle,
  updatedDate,
  currentHref,
  sections,
}) {
  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt={`${title} - Outline Belle`}
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[210px] max-w-[1400px] flex-col items-center justify-center px-4 pb-14 pt-8 text-center sm:min-h-[240px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <nav className="mb-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#680912]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <span className="font-semibold">{title}</span>
          </nav>

          <h1
            className="text-[42px] font-normal leading-none text-[#5e0710] sm:text-[52px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            {title}
          </h1>

          <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#8d524c] sm:block md:w-28" />
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <p className="font-serif text-[15px] font-bold text-[#4c0c12] sm:text-[17px]">
              {subtitle}
            </p>
            <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
            <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#8d524c] sm:block md:w-28" />
          </div>
        </div>
      </section>

      {/* Content Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Sidebar Navigation */}
            <aside className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/94 p-5 shadow-[0_10px_28px_rgba(94,7,16,0.06)] backdrop-blur-xs lg:col-span-3">
              <p className="font-serif text-[16px] font-bold text-[#4c0c12]">
                Customer Care
              </p>
              <nav className="mt-3 space-y-1.5">
                {POLICY_LINKS.map((item) => {
                  const active = item.href === currentHref
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block rounded-xl px-3.5 py-2 text-[13.5px] font-semibold transition ${
                        active
                          ? 'bg-[#680912] text-white shadow-xs'
                          : 'text-[#4c0c12] hover:bg-[#fbe8d6]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-5 border-t border-[#efe0d0] pt-4">
                <p className="text-[12px] text-[#6f4b4d]">Need personal help?</p>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#680912] hover:underline"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>

            {/* Policy Content Card */}
            <article className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-6 shadow-[0_12px_30px_rgba(94,7,16,0.07)] backdrop-blur-xs sm:p-8 lg:col-span-9">
              {updatedDate && (
                <p className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                  Last Updated: {updatedDate}
                </p>
              )}

              <div className="space-y-6">
                {sections.map((sec) => (
                  <div
                    key={sec.heading}
                    className="border-b border-[#f2e4d5] pb-5 last:border-b-0 last:pb-0"
                  >
                    <h2 className="font-serif text-[20px] font-bold text-[#4c0c12]">
                      {sec.heading}
                    </h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#4f2628]">
                      {sec.body}
                    </p>
                    {sec.bullets && (
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[13.5px] text-[#5c3c3e]">
                        {sec.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
