'use client'

import { customerAuthApi, resolveMediaUrl, storeApi } from '@/lib/api'
import { getCustomerToken } from '@/lib/customerAuth'
import { downloadOrderInvoice } from '@/lib/invoice'
import {
  ChevronRight,
  Download,
  Loader2,
  MapPin,
  Package,
  Phone,
  Search,
  Truck,
} from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useState } from 'react'

const STATUS_STAGE_MAP = {
  Pending: 0,
  Processing: 1,
  Shipped: 2,
  'Out for Delivery': 3,
  Delivered: 4,
}

const DEFAULT_STEPS = [
  'Order Placed',
  'Packed & Quality Checked',
  'Shipped',
  'Out for Delivery',
  'Delivered',
]

function TrackOrderContent() {
  const searchParams = useSearchParams()
  const initialOrderParam = searchParams.get('order') || ''

  const [orderId, setOrderId] = useState(initialOrderParam)
  const [contact, setContact] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [result, setResult] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])

  const fetchOrderTracking = useCallback(async (targetId, targetContact = '') => {
    const cleanId = String(targetId || '').trim().replace(/^#/, '')
    if (!cleanId) return
    setLoading(true)
    setErrorMsg('')
    try {
      const res = await storeApi.trackOrder(cleanId, targetContact)
      setResult(res?.data || null)
    } catch (err) {
      setResult(null)
      setErrorMsg(err?.message || 'No shipment found for that Order ID or Tracking ID.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!initialOrderParam) return
    let active = true
    const cleanId = String(initialOrderParam).trim().replace(/^#/, '')
    if (!cleanId) return
    Promise.resolve()
      .then(() => {
        if (!active) return null
        setLoading(true)
        setErrorMsg('')
        return storeApi.trackOrder(cleanId)
      })
      .then((res) => {
        if (!active || !res) return
        setResult(res.data || null)
      })
      .catch((err) => {
        if (!active) return
        setResult(null)
        setErrorMsg(err?.message || 'No shipment found for that Order ID or Tracking ID.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [initialOrderParam])

  useEffect(() => {
    const token = getCustomerToken()
    if (!token) return
    let active = true
    customerAuthApi
      .getOrders(token)
      .then((res) => {
        if (!active) return
        const list = Array.isArray(res?.data?.orders) ? res.data.orders : []
        setRecentOrders(list.slice(0, 5))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const handleTrack = async (e) => {
    e.preventDefault()
    await fetchOrderTracking(orderId, contact)
  }

  const isCancelled = result?.status === 'Cancelled'
  const activeStage = STATUS_STAGE_MAP[result?.status] ?? 0
  const rawSteps =
    Array.isArray(result?.timeline) && result.timeline.length > 0
      ? result.timeline
      : DEFAULT_STEPS.map((label, idx) => ({
          label,
          date: idx === 0 ? 'Confirmed' : 'Pending',
          done: idx <= activeStage,
        }))

  const timelineSteps = rawSteps.map((step, idx) => {
    const done = isCancelled ? Boolean(step.done) : Boolean(step.done) || idx <= activeStage
    const isCurrent =
      !isCancelled &&
      idx === Math.min(activeStage + 1, rawSteps.length - 1) &&
      result?.status !== 'Delivered'
    return { ...step, done, isCurrent }
  })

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
                  placeholder="Order ID or Tracking ID (e.g. OB-2612-9239)"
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
                disabled={loading}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] px-5 py-3 text-[13.5px] font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-65 sm:col-span-3"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Tracking...</span>
                  </>
                ) : (
                  <span>Track Order</span>
                )}
              </button>
            </form>

            {/* Quick-pick for logged-in customer's real orders */}
            {recentOrders.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-[#6f4b4d]">
                <span>Your Recent Orders:</span>
                {recentOrders.map((ord) => (
                  <button
                    key={ord._id || ord.orderNumber}
                    type="button"
                    onClick={() => {
                      setOrderId(ord.orderNumber)
                      fetchOrderTracking(ord.orderNumber)
                    }}
                    className="cursor-pointer rounded-full bg-[#fbe8d6] px-2.5 py-0.5 font-semibold text-[#680912] hover:bg-[#f5d7ba]"
                  >
                    {ord.orderNumber}
                  </button>
                ))}
              </div>
            )}

            {errorMsg && (
              <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-medium text-rose-800">
                {errorMsg}
              </p>
            )}

            {!loading && !result && !errorMsg && (
              <div className="mt-6 rounded-2xl border border-[#efe0d0] bg-white p-6 text-center text-[13.5px] text-[#6f4b4d]">
                Enter your <strong>Order ID</strong> (for example <code>OB-2612-9239</code>) or{' '}
                <strong>Tracking ID</strong> above to view live shipment status and download your invoice.
              </div>
            )}

            {result && !errorMsg && (
              <div className="mt-7 space-y-6 border-t border-[#efe0d0] pt-6">
                {/* Order Summary Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wider text-[#8e4b50]">
                      Order #{result.orderNumber} • Placed on{' '}
                      {new Date(result.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                    <h2 className="mt-0.5 font-serif text-[22px] font-bold text-[#4c0c12]">
                      {result.status === 'Delivered'
                        ? 'Delivered Successfully'
                        : result.status === 'Cancelled'
                          ? 'Order Cancelled'
                          : `Current Status: ${result.status}`}
                    </h2>
                    {result.address?.line && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#5c3c3e]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#680912]" />
                        <span>
                          {result.address.line}, {result.address.city}
                        </span>
                      </p>
                    )}
                    {result.address?.phone && (
                      <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#7a5456]">
                        <Phone className="h-3.5 w-3.5 text-[#680912]" />
                        <span>{result.address.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 text-[12px] font-bold ${
                        result.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : result.status === 'Cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {result.status}
                    </span>
                    <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#6f4b4d]">
                      <Truck className="h-4 w-4 text-[#680912]" />
                      <span>
                        {result.courier || 'Standard Express'}
                        {result.trackingId ? ` • ${result.trackingId}` : ''}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => downloadOrderInvoice(result)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#680912]/35 bg-white px-4 py-1.5 text-[12px] font-semibold text-[#680912] transition hover:bg-[#fbe8d6]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Invoice</span>
                    </button>
                  </div>
                </div>

                {/* Dynamic Tree Timeline */}
                <div className="rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                  <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#4c0c12]">
                    Shipment Progress
                  </h3>
                  <div className="relative mt-4 pl-2 sm:pl-3">
                    {timelineSteps.map((step, idx) => {
                      const isLast = idx === timelineSteps.length - 1
                      const isCancelledNode = step.label === 'Cancelled'
                      return (
                        <div
                          key={`${step.label}-${idx}`}
                          className={`relative flex items-start gap-4 ${
                            isLast ? 'pb-0' : 'pb-6'
                          }`}
                        >
                          {!isLast && (
                            <span
                              aria-hidden="true"
                              className={`absolute left-[13px] top-7 bottom-0 w-[2px] ${
                                step.done && timelineSteps[idx + 1]?.done
                                  ? 'bg-emerald-500'
                                  : step.done
                                    ? 'bg-gradient-to-b from-emerald-500 to-[#e7cbb0]'
                                    : 'bg-[#ead9c7]'
                              }`}
                            />
                          )}

                          <div className="relative z-10 flex items-center pt-1">
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11.5px] font-bold shadow-xs ${
                                isCancelledNode
                                  ? 'bg-rose-600 text-white ring-4 ring-rose-100'
                                  : step.done
                                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                                    : step.isCurrent
                                      ? 'border-2 border-[#680912] bg-[#fffaf4] text-[#680912] ring-4 ring-[#fbe8d6]'
                                      : 'border border-[#dfc7b0] bg-[#fdf6ef] text-[#7a5456]'
                              }`}
                            >
                              {isCancelledNode ? '✕' : step.done ? '✓' : idx + 1}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`hidden h-[2px] w-4 sm:block ${
                                isCancelledNode
                                  ? 'bg-rose-300'
                                  : step.done
                                    ? 'bg-emerald-300'
                                    : 'bg-[#ead9c7]'
                              }`}
                            />
                          </div>

                          <div
                            className={`flex flex-1 flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 ${
                              isCancelledNode
                                ? 'border-rose-200 bg-rose-50/70'
                                : step.done
                                  ? 'border-emerald-200 bg-emerald-50/60'
                                  : step.isCurrent
                                    ? 'border-[#d6ae65] bg-[#fdf6ef] shadow-2xs'
                                    : 'border-[#efe0d0] bg-[#fdfaf6]'
                            }`}
                          >
                            <div>
                              <p className="text-[13.5px] font-semibold text-[#3f1417]">
                                {step.label}
                              </p>
                              <p className="mt-0.5 text-[11.5px] text-[#7a5456]">
                                {isCancelledNode
                                  ? 'This order was cancelled'
                                  : step.done
                                    ? 'Completed'
                                    : step.isCurrent
                                      ? 'In Progress'
                                      : 'Upcoming step'}
                              </p>
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                isCancelledNode
                                  ? 'bg-rose-100 text-rose-800'
                                  : step.done
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : step.isCurrent
                                      ? 'bg-[#fbe8d6] text-[#680912]'
                                      : 'bg-[#f4ece4] text-[#7a5456]'
                              }`}
                            >
                              {step.date || 'Pending'}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Ordered Items */}
                {Array.isArray(result.items) && result.items.length > 0 && (
                  <div className="rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#4c0c12]">
                        Items in This Shipment ({result.items.length})
                      </h3>
                      <span className="font-serif text-[16px] font-bold text-[#680912]">
                        Total: ₹{Number(result.amount || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="mt-3 divide-y divide-[#f3e6d8]">
                      {result.items.map((item, idx) => (
                        <div
                          key={`${item.productId || item.name}-${idx}`}
                          className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={resolveMediaUrl(item.image || '/images/products/cat1.png')}
                              alt={item.name}
                              className="h-12 w-12 shrink-0 rounded-xl border border-[#eee4da] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-semibold text-[#3f1417]">
                                {item.name}
                              </p>
                              <p className="text-[11.5px] text-[#7a5456]">
                                {item.size ? `${item.size} • ` : ''}Qty: {item.qty}
                              </p>
                            </div>
                          </div>
                          <p className="shrink-0 text-[13.5px] font-bold text-[#4c0c12]">
                            ₹{(Number(item.price || 0) * Number(item.qty || 1)).toLocaleString('en-IN')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default function TrackOrderView() {
  return (
    <Suspense
      fallback={
        <main className="bg-[#fdf6ef] py-20 text-center text-sm text-[#5c3c3e]">
          Loading order tracker...
        </main>
      }
    >
      <TrackOrderContent />
    </Suspense>
  )
}
