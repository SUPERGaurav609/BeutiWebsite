'use client'

import {
  CheckCircle2,
  ChevronRight,
  MapPin,
  Package,
  Search,
  Sparkles,
  Truck,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const SAMPLE_TRACKING = {
  'OB-2026-8492': {
    id: 'OB-2026-8492',
    status: 'Delivered',
    eta: 'Delivered on 18 Dec 2026',
    courier: 'BlueDart Luxury Express',
    destination: '123 Beauty Street, Lucknow, UP - 226001',
    steps: [
      { title: 'Order Confirmed', time: '15 Dec, 11:20 AM', done: true },
      { title: 'Packed with Care', time: '15 Dec, 04:45 PM', done: true },
      { title: 'In Transit', time: '16 Dec, 09:10 AM', done: true },
      { title: 'Delivered', time: '18 Dec, 02:30 PM', done: true },
    ],
  },
  'OB-2026-7931': {
    id: 'OB-2026-7931',
    status: 'In Transit',
    eta: 'Expected by Tomorrow, 6:00 PM',
    courier: 'Delhivery Priority Air',
    destination: '402 Pearl Plaza, Hazratganj, Lucknow - 226001',
    steps: [
      { title: 'Order Confirmed', time: '19 Dec, 10:05 AM', done: true },
      { title: 'Packed with Care', time: '19 Dec, 03:20 PM', done: true },
      { title: 'In Transit', time: '20 Dec, 08:15 AM', done: true },
      { title: 'Delivered', time: 'Pending', done: false },
    ],
  },
}

export default function TrackOrderView() {
  const [orderId, setOrderId] = useState('OB-2026-7931')
  const [contact, setContact] = useState('')
  const [activeId, setActiveId] = useState('OB-2026-7931')
  const [notFound, setNotFound] = useState(false)

  const result = SAMPLE_TRACKING[activeId] || null

  const handleTrack = (e) => {
    e.preventDefault()
    const normalized = orderId.trim().toUpperCase().replace(/^#/, '')
    if (SAMPLE_TRACKING[normalized]) {
      setActiveId(normalized)
      setNotFound(false)
    } else {
      setNotFound(true)
    }
  }

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="Track Your Order - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[180px] max-w-[1400px] flex-col items-center justify-center px-4 py-7 text-center sm:min-h-[250px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <div className="w-full max-w-[560px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/88 px-4 py-4 shadow-[0_10px_26px_rgba(94,7,16,0.1)] backdrop-blur-sm sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
            <nav className="mb-1.5 flex items-center justify-center gap-1.5 text-[12px] font-medium text-[#680912] sm:mb-2 sm:text-[12.5px]">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-75" />
              <span className="font-semibold">Track Order</span>
            </nav>

            <h1
              className="text-[38px] font-normal leading-none text-[#5e0710] sm:text-[54px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              Track Your Order
            </h1>

            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-5">
              <span className="hidden h-px w-20 bg-gradient-to-r from-transparent to-[#8d524c] sm:block md:w-28" />
              <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
              <p className="font-serif text-[14.5px] font-bold text-[#4c0c12] sm:text-[18px]">
                Real-Time Shipment Updates
              </p>
              <span className="hidden h-2 w-2 rotate-45 bg-[#680912] sm:block" />
              <span className="hidden h-px w-20 bg-gradient-to-l from-transparent to-[#8d524c] sm:block md:w-28" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Tracker Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-6 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          {/* Lookup Card */}
          <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-4 shadow-[0_14px_34px_rgba(94,7,16,0.08)] backdrop-blur-xs sm:p-8">
            <form
              onSubmit={handleTrack}
              className="grid grid-cols-1 gap-4 sm:grid-cols-12"
            >
              <div className="relative sm:col-span-5">
                <Package className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                <input
                  type="text"
                  required
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Order ID (e.g. OB-2026-7931)"
                  aria-label="Order ID"
                  className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                />
              </div>

              <div className="relative sm:col-span-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Email or Phone (Optional)"
                  aria-label="Email or Phone"
                  className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer rounded-xl bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] px-5 py-3 text-[13.5px] font-semibold text-white shadow-sm transition hover:brightness-105 sm:col-span-3"
              >
                Track Order
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#6f4b4d]">
              <span>Sample IDs:</span>
              {Object.keys(SAMPLE_TRACKING).map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setOrderId(sample)
                    setActiveId(sample)
                    setNotFound(false)
                  }}
                  className="cursor-pointer rounded-full bg-[#fbe8d6] px-2.5 py-0.5 font-semibold text-[#680912] hover:bg-[#f5d7ba]"
                >
                  {sample}
                </button>
              ))}
            </div>

            {notFound && (
              <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-medium text-rose-800">
                No shipment found for that Order ID. Try{' '}
                <strong>OB-2026-7931</strong> or <strong>OB-2026-8492</strong>.
              </p>
            )}

            {result && !notFound && (
              <div className="mt-7 border-t border-[#efe0d0] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                      Order #{result.id}
                    </p>
                    <h2 className="mt-0.5 font-serif text-[22px] font-bold text-[#4c0c12]">
                      {result.eta}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#5c3c3e]">
                      <MapPin className="h-4 w-4 text-[#680912]" />
                      <span>{result.destination}</span>
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 text-[12px] font-bold ${
                        result.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {result.status}
                    </span>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#6f4b4d] sm:justify-end">
                      <Truck className="h-4 w-4 text-[#680912]" />
                      <span>{result.courier}</span>
                    </p>
                  </div>
                </div>

                {/* 4-Step Timeline */}
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-4">
                  {result.steps.map((step) => (
                    <div
                      key={step.title}
                      className={`rounded-2xl border p-4 ${
                        step.done
                          ? 'border-[#d49f5c] bg-[#fdf6ef]'
                          : 'border-[#efe0d0] bg-white opacity-70'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {step.done ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                        ) : (
                          <Sparkles className="h-5 w-5 text-[#9b7a7b]" />
                        )}
                        <p className="text-[13.5px] font-bold text-[#4c0c12]">
                          {step.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-[12px] text-[#6f4b4d]">
                        {step.time}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
