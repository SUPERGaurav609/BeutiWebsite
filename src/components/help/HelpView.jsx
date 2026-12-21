'use client'

import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Mail,
  Package,
  Phone,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { useMemo, useState } from 'react'

const HELP_TOPICS = [
  {
    id: 'orders',
    title: 'Orders & Shipping',
    description: 'Free shipping above ₹999, 2–4 day express delivery.',
    icon: Package,
  },
  {
    id: 'returns',
    title: 'Returns & Refunds',
    description: 'Hassle-free 7-day returns & quick refunds.',
    icon: RotateCcw,
  },
  {
    id: 'payments',
    title: 'Payments & Offers',
    description: 'UPI, Cards, Net Banking, COD & promo codes.',
    icon: CreditCard,
  },
  {
    id: 'products',
    title: 'Product & Skin Care',
    description: 'Cruelty-free, dermatologically tested formulas.',
    icon: Sparkles,
  },
]

const FAQS = [
  {
    topic: 'orders',
    q: 'How long does delivery take across India?',
    a: 'Standard Express orders are delivered within 2–4 business days across major Indian cities and 4–6 days for remote pin codes. Priority Same-Day delivery is available in select metro locations.',
  },
  {
    topic: 'orders',
    q: 'Do you offer free shipping?',
    a: 'Yes! All orders above ₹999 qualify for FREE Express Shipping across India. For orders below ₹999, a nominal shipping fee of ₹79 applies.',
  },
  {
    topic: 'returns',
    q: 'What is your 7-day return & refund policy?',
    a: 'If you receive a damaged, wrong, or defective item, you can request a return or replacement within 7 days of delivery. Refunds are processed to your original payment method within 3–5 business days.',
  },
  {
    topic: 'payments',
    q: 'How do I apply the BELLE10 first-order discount?',
    a: 'Add your favorite Outline Belle products to your bag, go to Cart or Checkout, enter code BELLE10 in the Promo Code box, and click Apply to get an instant 10% OFF.',
  },
  {
    topic: 'payments',
    q: 'Is Cash on Delivery (COD) available?',
    a: 'Yes, Cash on Delivery (cash or UPI at doorstep) is available on all eligible orders across India, alongside UPI, Credit/Debit Cards, and Net Banking.',
  },
  {
    topic: 'products',
    q: 'Are Outline Belle products safe for sensitive skin?',
    a: 'Every Outline Belle formula is dermatologically tested, paraben-free, sulfate-free, and 100% cruelty-free, crafted to nourish even delicate and sensitive skin types.',
  },
]

export default function HelpView() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('all')
  const [openIndex, setOpenIndex] = useState(0)

  const filteredFaqs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return FAQS.filter((item) => {
      const matchesTopic = selectedTopic === 'all' || item.topic === selectedTopic
      const matchesQuery =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q)
      return matchesTopic && matchesQuery
    })
  }, [searchTerm, selectedTopic])

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="Help Center - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[250px] max-w-[1400px] flex-col items-center justify-center px-4 pb-16 pt-8 text-center sm:min-h-[280px] sm:px-6 sm:pb-20 sm:pt-10 lg:px-8">
          <nav className="mb-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#680912]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <span className="font-semibold">Help Center</span>
          </nav>

          <h1
            className="text-[44px] font-normal leading-none text-[#5e0710] sm:text-[54px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            How Can We Help?
          </h1>

          <p className="mt-1.5 font-serif text-[15px] font-semibold text-[#4c0c12] sm:text-[17px]">
            Quick answers for orders, shipping, returns &amp; skincare care
          </p>

          {/* Search Input */}
          <div className="mt-5 flex w-full max-w-[460px] items-center rounded-full border border-[#e3cbb4] bg-white/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(94,7,16,0.08)]">
            <Search className="h-4 w-4 shrink-0 text-[#680912]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search help topics (e.g. shipping, BELLE10, returns)..."
              aria-label="Search help topics"
              className="w-full bg-transparent px-3 text-[13.5px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Main Help Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {/* 4 Topic Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HELP_TOPICS.map((topic) => {
              const Icon = topic.icon
              const active = selectedTopic === topic.id
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() =>
                    setSelectedTopic((prev) =>
                      prev === topic.id ? 'all' : topic.id
                    )
                  }
                  className={`flex cursor-pointer flex-col items-center rounded-[20px] border p-5 text-center transition ${
                    active
                      ? 'border-[#680912] bg-[#fbe8d6] shadow-md ring-1 ring-[#680912]'
                      : 'border-[#ebd4be] bg-[#fffaf4]/92 shadow-xs hover:border-[#cfa98a] hover:bg-[#fffaf4]'
                  }`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#680912] text-white shadow-xs">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <h2 className="mt-3 font-serif text-[17px] font-bold text-[#4c0c12]">
                    {topic.title}
                  </h2>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#5c3c3e]">
                    {topic.description}
                  </p>
                </button>
              )
            })}
          </div>

          {/* FAQ Accordion + Support Card */}
          <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Left: FAQ Accordion */}
            <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/94 p-6 shadow-[0_12px_30px_rgba(94,7,16,0.07)] backdrop-blur-xs sm:p-7 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efe0d0] pb-4">
                <h2
                  className="text-[36px] font-normal leading-none text-[#5e0710]"
                  style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
                >
                  Frequently Asked Questions
                </h2>
                {selectedTopic !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedTopic('all')}
                    className="cursor-pointer text-[12.5px] font-semibold text-[#680912] hover:underline"
                  >
                    Show All Topics
                  </button>
                )}
              </div>

              {filteredFaqs.length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#5c3c3e]">
                  No matching help articles found. Try another keyword or contact
                  our support team.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#efe0d0]">
                  {filteredFaqs.map((faq, idx) => {
                    const isOpen = openIndex === idx
                    return (
                      <div key={faq.q} className="py-3.5">
                        <button
                          type="button"
                          onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                        >
                          <span className="font-serif text-[16px] font-bold text-[#4c0c12]">
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#680912] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2 pr-6 text-[13.5px] leading-relaxed text-[#5c3c3e]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Right: Still Need Help? */}
            <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/94 p-6 shadow-[0_12px_30px_rgba(94,7,16,0.07)] backdrop-blur-xs lg:col-span-4">
              <h3
                className="text-[34px] font-normal leading-none text-[#5e0710]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                Still Need Help?
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5c3c3e]">
                Our beauty &amp; customer care specialists are available Monday
                to Saturday, 9 AM – 7 PM.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 rounded-xl border border-[#ebd4be] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#4c0c12] transition hover:border-[#680912]"
                >
                  <Phone className="h-4 w-4 text-[#680912]" />
                  <span>+91 98765 43210</span>
                </a>
                <a
                  href="mailto:hello@outlinebelle.com"
                  className="flex items-center gap-3 rounded-xl border border-[#ebd4be] bg-white px-4 py-3 text-[13.5px] font-semibold text-[#4c0c12] transition hover:border-[#680912]"
                >
                  <Mail className="h-4 w-4 text-[#680912]" />
                  <span>hello@outlinebelle.com</span>
                </a>
              </div>

              <Link
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:brightness-105"
              >
                <span>Contact Support</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
