'use client'

import {
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  Heart,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const SAMPLE_ORDERS = [
  {
    id: 'OB-2026-8492',
    date: '18 Dec 2026',
    status: 'Delivered',
    total: 2198,
    shipping: 0,
    payment: 'UPI (GPay)',
    courier: 'BlueDart Express',
    trackingId: 'BD-884920145IN',
    address: {
      name: 'Priya Sharma',
      line: '42, Gomti Nagar Extension, Near Phoenix Mall',
      city: 'Lucknow, UP - 226010',
      phone: '+91 98765 43210',
    },
    timeline: [
      { label: 'Order Placed', date: '15 Dec 2026, 11:20 AM', done: true },
      { label: 'Packed & Quality Checked', date: '16 Dec 2026, 09:45 AM', done: true },
      { label: 'Shipped via BlueDart', date: '16 Dec 2026, 06:15 PM', done: true },
      { label: 'Delivered', date: '18 Dec 2026, 02:30 PM', done: true },
    ],
    items: [
      {
        id: 'sk-1',
        name: 'Radiant Glow Serum',
        size: '30 ml',
        qty: 1,
        price: 999,
        image: '/images/products/cat6.png',
      },
      {
        id: 'sk-2',
        name: 'Hydra Repair Cream',
        size: '50 g',
        qty: 1,
        price: 1199,
        image: '/images/products/cat7.png',
      },
    ],
  },
  {
    id: 'OB-2026-7931',
    date: '09 Dec 2026',
    status: 'In Transit',
    total: 1899,
    shipping: 0,
    payment: 'Credit Card',
    courier: 'Delhivery Surface',
    trackingId: 'DLV-793102948IN',
    address: {
      name: 'Priya Sharma',
      line: '42, Gomti Nagar Extension, Near Phoenix Mall',
      city: 'Lucknow, UP - 226010',
      phone: '+91 98765 43210',
    },
    timeline: [
      { label: 'Order Placed', date: '09 Dec 2026, 04:10 PM', done: true },
      { label: 'Packed & Quality Checked', date: '10 Dec 2026, 10:30 AM', done: true },
      { label: 'In Transit to Lucknow Hub', date: '11 Dec 2026, 08:05 PM', done: true },
      { label: 'Out for Delivery', date: 'Expected by 22 Dec 2026', done: false },
    ],
    items: [
      {
        id: 'fr-1',
        name: 'Rouge Royale Eau De Parfum',
        size: '100 ml',
        qty: 1,
        price: 1899,
        image: '/images/products/cat4.png',
      },
    ],
  },
  {
    id: 'OB-2026-7104',
    date: '25 Nov 2026',
    status: 'Delivered',
    total: 1698,
    shipping: 0,
    payment: 'Cash on Delivery',
    courier: 'BlueDart Express',
    trackingId: 'BD-710492811IN',
    address: {
      name: 'Priya Sharma',
      line: '18, Hazratganj Main Road, 2nd Floor',
      city: 'Lucknow, UP - 226001',
      phone: '+91 98765 43210',
    },
    timeline: [
      { label: 'Order Placed', date: '25 Nov 2026, 01:15 PM', done: true },
      { label: 'Packed & Quality Checked', date: '26 Nov 2026, 11:00 AM', done: true },
      { label: 'Shipped via BlueDart', date: '26 Nov 2026, 07:40 PM', done: true },
      { label: 'Delivered', date: '28 Nov 2026, 04:05 PM', done: true },
    ],
    items: [
      {
        id: 'sk-3',
        name: 'Age Defy Toner',
        size: '150 ml',
        qty: 1,
        price: 899,
        image: '/images/products/cat8.png',
      },
      {
        id: 'bc-1',
        name: 'Silky Smooth Lotion',
        size: '200 ml',
        qty: 1,
        price: 799,
        image: '/images/products/cat3.png',
      },
    ],
  },
]

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    line1: '123 Beauty Street, Gomti Nagar',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226001',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    line1: '402 Pearl Plaza, Hazratganj',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    pincode: '226001',
    isDefault: false,
  },
]

const INITIAL_WISHLIST = [
  {
    id: 'sk-1',
    name: 'Radiant Glow Serum',
    size: '30 ml',
    price: 999,
    originalPrice: 1499,
    image: '/images/products/cat6.png',
  },
  {
    id: 'fr-1',
    name: 'Rouge Royale Eau De Parfum',
    size: '100 ml',
    price: 1899,
    originalPrice: 2499,
    image: '/images/products/cat4.png',
  },
]

export default function ProfileDashboard({ user, onUpdateUser, onLogout }) {
  const [activeTab, setActiveTab] = useState('orders')
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [invoiceMsg, setInvoiceMsg] = useState('')
  const [profileForm, setProfileForm] = useState({
    name: user.name || 'Priya Sharma',
    email: user.email || '',
    phone: user.phone || '+91 98765 43210',
    skinType: 'Combination & Sensitive',
  })
  const [profileSaved, setProfileSaved] = useState(false)
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES)
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST)
  const [addedCartId, setAddedCartId] = useState('')
  const [passwordForm, setPasswordForm] = useState({
    current: '',
    next: '',
    confirm: '',
  })
  const [showPwd, setShowPwd] = useState({
    current: false,
    next: false,
    confirm: false,
  })
  const [passwordError, setPasswordError] = useState('')
  const [passwordSaved, setPasswordSaved] = useState(false)

  const selectedOrder =
    SAMPLE_ORDERS.find((order) => order.id === selectedOrderId) || null

  const handleDownloadInvoice = (orderId) => {
    setInvoiceMsg(`Invoice #${orderId} downloaded!`)
    setTimeout(() => setInvoiceMsg(''), 2500)
  }

  const initials = (profileForm.name || 'OB')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  const handleProfileSave = (e) => {
    e.preventDefault()
    onUpdateUser({
      ...user,
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
    })
    setProfileSaved(true)
    setTimeout(() => setProfileSaved(false), 2000)
  }

  const handleRemoveAddress = (id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id))
  }

  const handleRemoveWishlist = (id) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id))
  }

  const handlePasswordChange = (e) => {
    e.preventDefault()
    setPasswordError('')
    if (passwordForm.next.length < 6) {
      setPasswordError('New password must be at least 6 characters long.')
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setPasswordError('New password and confirm password do not match.')
      return
    }
    setPasswordForm({ current: '', next: '', confirm: '' })
    setPasswordSaved(true)
    setTimeout(() => setPasswordSaved(false), 2500)
  }

  const TABS = [
    { id: 'orders', label: 'Order History', icon: Package },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'password', label: 'Change Password', icon: Lock },
  ]

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="My Account - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[190px] max-w-[1400px] flex-col items-center justify-center gap-4 px-4 py-7 text-center sm:min-h-[235px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <div className="w-full max-w-[600px] rounded-2xl border border-[#ebd4be]/80 bg-[#fff7ee]/88 px-4 py-4 shadow-[0_10px_26px_rgba(94,7,16,0.1)] backdrop-blur-sm sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
            <nav className="mb-1.5 flex items-center justify-center gap-1.5 text-[12px] font-medium text-[#680912] sm:mb-2 sm:text-[12.5px]">
              <Link href="/" className="hover:underline">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 opacity-75" />
              <span className="font-semibold">My Profile</span>
            </nav>

            <h1 className="font-serif text-[28px] font-bold leading-tight tracking-tight text-[#5e0710] sm:text-[40px]">
              Welcome, {profileForm.name}
            </h1>

            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-4">
              <span className="hidden h-px w-14 bg-gradient-to-r from-transparent to-[#8d524c] sm:block" />
              <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[12px] font-semibold text-[#680912] sm:text-[14px]">
                <Award className="h-4 w-4 shrink-0 text-[#b8864b]" />
                <span>Outline Belle Gold Member • 450 Reward Points</span>
              </p>
              <span className="hidden h-px w-14 bg-gradient-to-l from-transparent to-[#8d524c] sm:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-6 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-5 sm:gap-7 lg:grid-cols-12">
            {/* Left Sidebar */}
            <aside className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/94 p-4 shadow-[0_12px_30px_rgba(94,7,16,0.07)] backdrop-blur-xs sm:p-5 lg:sticky lg:top-28 lg:col-span-3">
              {/* User Summary */}
              <div className="flex items-center justify-between gap-3 border-b border-[#efe0d0] pb-3.5 sm:pb-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#d49f5c] bg-gradient-to-br from-[#680912] to-[#9b1b29] font-serif text-[15px] font-bold text-[#f6d5a3] sm:h-13 sm:w-13 sm:text-[17px]">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[16px] font-bold text-[#4c0c12] sm:text-[17px]">
                      {profileForm.name}
                    </p>
                    <p className="truncate text-[11.5px] text-[#7a5456] sm:text-[12px]">
                      {profileForm.email}
                    </p>
                  </div>
                </div>

                {/* Compact Mobile Logout */}
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-[#680912]/30 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-[#680912] transition hover:bg-[#680912] hover:text-white lg:hidden"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </div>

              {/* Navigation Tabs */}
              <nav className="mt-3.5 grid grid-cols-2 gap-2 sm:mt-4 lg:block lg:space-y-1.5">
                {TABS.map((tab) => {
                  const Icon = tab.icon
                  const active = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id)
                        setSelectedOrderId(null)
                      }}
                      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-center text-[12.5px] font-semibold transition lg:justify-start lg:gap-3 lg:px-4 lg:text-left lg:text-[13.5px] ${
                        active
                          ? 'bg-[#680912] text-white shadow-xs'
                          : 'bg-[#fdf6ef]/80 text-[#4c0c12] hover:bg-[#fbe8d6] lg:bg-transparent'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  )
                })}
              </nav>

              {/* Bottom Quick Stats */}
              <div className="mt-5 hidden grid-cols-2 gap-2.5 border-t border-[#efe0d0] pt-4 text-center lg:grid">
                <div className="rounded-xl bg-[#fbe8d6]/70 p-2.5">
                  <p className="font-serif text-[18px] font-bold text-[#4c0c12]">
                    {SAMPLE_ORDERS.length}
                  </p>
                  <p className="text-[11px] font-medium text-[#6f4b4d]">Orders</p>
                </div>
                <div className="rounded-xl bg-[#fbe8d6]/70 p-2.5">
                  <p className="font-serif text-[18px] font-bold text-[#4c0c12]">
                    {wishlist.length}
                  </p>
                  <p className="text-[11px] font-medium text-[#6f4b4d]">Wishlist</p>
                </div>
              </div>

              {/* Desktop Sidebar Logout Button */}
              <button
                type="button"
                onClick={onLogout}
                className="mt-4 hidden w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#680912]/30 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#680912] transition hover:bg-[#680912] hover:text-white lg:flex"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </aside>

            {/* Right Main Panel */}
            <div className="min-h-[420px] rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/94 p-4 shadow-[0_12px_30px_rgba(94,7,16,0.07)] backdrop-blur-xs sm:p-7 lg:col-span-9 lg:min-h-[560px]">
              {/* TAB 1: ORDER HISTORY */}
              {activeTab === 'orders' && !selectedOrder && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe0d0] pb-4">
                    <div>
                      <h2
                        className="text-[36px] font-normal leading-none text-[#5e0710]"
                        style={{
                          fontFamily: '"Great Vibes", "Playfair Display", serif',
                        }}
                      >
                        Order History
                      </h2>
                      <p className="mt-1 text-[13px] text-[#5c3c3e]">
                        Click any order to view full shipment tracking, invoice &amp; item details.
                      </p>
                    </div>
                    <Link
                      href="/shop"
                      className="rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                    >
                      Shop More
                    </Link>
                  </div>

                  <div className="mt-5 space-y-4">
                    {SAMPLE_ORDERS.map((order) => (
                      <button
                        key={order.id}
                        type="button"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="w-full cursor-pointer rounded-2xl border border-[#ebd4be] bg-white p-4 text-left transition hover:border-[#680912]/45 hover:shadow-[0_10px_24px_rgba(94,7,16,0.08)] sm:p-5"
                      >
                        {/* Order Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3e6d8] pb-3">
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]">
                            <span className="font-bold text-[#4c0c12]">
                              Order #{order.id}
                            </span>
                            <span className="text-[#7a5456]">{order.date}</span>
                            <span className="text-[#7a5456]">{order.payment}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                                order.status === 'Delivered'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {order.status}
                            </span>
                            <span className="text-[15px] font-bold text-[#4c0c12]">
                              ₹{order.total.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {order.items.map((item) => (
                            <div
                              key={item.name}
                              className="flex items-center gap-3 rounded-xl bg-[#fdf6ef] p-2.5"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-14 w-14 shrink-0 rounded-lg object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-[13.5px] font-semibold text-[#3f1417]">
                                  {item.name}
                                </p>
                                <p className="text-[11.5px] text-[#7a5456]">
                                  {item.size} • Qty: {item.qty}
                                </p>
                                <p className="text-[13px] font-bold text-[#680912]">
                                  ₹{item.price.toLocaleString('en-IN')}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* View Details Footer */}
                        <div className="mt-3 flex items-center justify-between border-t border-[#f3e6d8] pt-2.5 text-[12px] text-[#7a5456]">
                          <span>
                            {order.courier} • Tracking: {order.trackingId}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#680912]">
                            View Order Details
                            <ChevronRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 1B: INLINE ORDER DETAIL VIEW */}
              {activeTab === 'orders' && selectedOrder && (
                <div>
                  {/* Top Back Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe0d0] pb-4">
                    <button
                      type="button"
                      onClick={() => setSelectedOrderId(null)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e7cbb0] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#680912] transition hover:bg-[#fbe8d6]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Back to Order History
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleDownloadInvoice(selectedOrder.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#680912]/30 bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#680912] transition hover:bg-[#fbe8d6]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Invoice
                      </button>
                      <Link
                        href="/track-order"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#680912] px-4 py-1.5 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        Track Shipment
                      </Link>
                    </div>
                  </div>

                  {invoiceMsg && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[12.5px] font-medium text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{invoiceMsg}</span>
                    </div>
                  )}

                  {/* Order Summary Header */}
                  <div className="mt-5 flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif text-[22px] font-bold text-[#4c0c12]">
                          Order #{selectedOrder.id}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                            selectedOrder.status === 'Delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {selectedOrder.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] text-[#7a5456]">
                        Placed on {selectedOrder.date} • Paid via {selectedOrder.payment}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#7a5456]">
                        Courier: <span className="font-semibold text-[#4c0c12]">{selectedOrder.courier}</span> • Tracking ID:{' '}
                        <span className="font-semibold text-[#4c0c12]">{selectedOrder.trackingId}</span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-[11.5px] uppercase tracking-wider text-[#7a5456]">
                        Total Paid
                      </p>
                      <p className="font-serif text-[24px] font-bold text-[#680912]">
                        ₹{selectedOrder.total.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {/* 4-Step Shipment Timeline */}
                  <div className="mt-4 rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                    <h4 className="text-[13.5px] font-bold uppercase tracking-wider text-[#4c0c12]">
                      Shipment Progress
                    </h4>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
                      {selectedOrder.timeline.map((step, idx) => (
                        <div
                          key={step.label}
                          className={`rounded-xl border p-3 ${
                            step.done
                              ? 'border-emerald-200 bg-emerald-50/70'
                              : 'border-[#ebd4be] bg-[#fdf6ef]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                                step.done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#e7cbb0] text-[#5c3c3e]'
                              }`}
                            >
                              {step.done ? '✓' : idx + 1}
                            </span>
                            <p className="text-[12.5px] font-semibold text-[#3f1417]">
                              {step.label}
                            </p>
                          </div>
                          <p className="mt-1.5 text-[11px] text-[#7a5456]">{step.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Itemized Products */}
                  <div className="mt-4 rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                    <h4 className="text-[13.5px] font-bold uppercase tracking-wider text-[#4c0c12]">
                      Items in This Order ({selectedOrder.items.length})
                    </h4>
                    <div className="mt-3 divide-y divide-[#f3e6d8]">
                      {selectedOrder.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
                        >
                          <Link
                            href={`/product/${item.id}`}
                            className="flex min-w-0 flex-1 items-center gap-3 group"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-16 w-16 shrink-0 rounded-xl border border-[#efe0d0] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-semibold text-[#3f1417] group-hover:text-[#680912]">
                                {item.name}
                              </p>
                              <p className="text-[12px] text-[#7a5456]">
                                Size: {item.size} • Qty: {item.qty}
                              </p>
                            </div>
                          </Link>
                          <div className="flex items-center gap-4">
                            <p className="text-[14.5px] font-bold text-[#680912]">
                              ₹{(item.price * item.qty).toLocaleString('en-IN')}
                            </p>
                            <Link
                              href={`/product/${item.id}`}
                              className="rounded-full border border-[#e7cbb0] px-3 py-1 text-[11.5px] font-semibold text-[#680912] transition hover:bg-[#fbe8d6]"
                            >
                              View Product
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Address & Price Breakdown */}
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                      <h4 className="flex items-center gap-1.5 text-[13.5px] font-bold uppercase tracking-wider text-[#4c0c12]">
                        <MapPin className="h-4 w-4 text-[#680912]" />
                        Delivery Address
                      </h4>
                      <p className="mt-2.5 text-[14px] font-semibold text-[#3f1417]">
                        {selectedOrder.address.name}
                      </p>
                      <p className="mt-1 text-[13px] text-[#5c3c3e]">
                        {selectedOrder.address.line}
                      </p>
                      <p className="text-[13px] text-[#5c3c3e]">
                        {selectedOrder.address.city}
                      </p>
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#7a5456]">
                        Phone: {selectedOrder.address.phone}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                      <h4 className="text-[13.5px] font-bold uppercase tracking-wider text-[#4c0c12]">
                        Payment Summary
                      </h4>
                      <div className="mt-3 space-y-2 text-[13px]">
                        <div className="flex justify-between text-[#5c3c3e]">
                          <span>Items Subtotal</span>
                          <span>
                            ₹{(selectedOrder.total - selectedOrder.shipping).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex justify-between text-[#5c3c3e]">
                          <span>Shipping</span>
                          <span className="font-semibold text-emerald-700">
                            {selectedOrder.shipping === 0
                              ? 'FREE'
                              : `₹${selectedOrder.shipping.toLocaleString('en-IN')}`}
                          </span>
                        </div>
                        <div className="flex justify-between border-t border-[#f3e6d8] pt-2 text-[15px] font-bold text-[#4c0c12]">
                          <span>Total Paid</span>
                          <span>₹{selectedOrder.total.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: MY PROFILE */}
              {activeTab === 'profile' && (
                <div>
                  <h2
                    className="text-[36px] font-normal leading-none text-[#5e0710]"
                    style={{
                      fontFamily: '"Great Vibes", "Playfair Display", serif',
                    }}
                  >
                    Personal Information
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5c3c3e]">
                    Update your contact details and beauty preferences.
                  </p>

                  <form
                    onSubmit={handleProfileSave}
                    className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4c0c12]">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                        <input
                          type="text"
                          required
                          value={profileForm.name}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, name: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#e6d1be] bg-white py-2.5 pl-10 pr-4 text-[13.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4c0c12]">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                        <input
                          type="email"
                          required
                          value={profileForm.email}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, email: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#e6d1be] bg-white py-2.5 pl-10 pr-4 text-[13.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4c0c12]">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                        <input
                          type="tel"
                          value={profileForm.phone}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, phone: e.target.value }))
                          }
                          className="w-full rounded-xl border border-[#e6d1be] bg-white py-2.5 pl-10 pr-4 text-[13.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4c0c12]">
                        Skin Profile
                      </label>
                      <div className="relative">
                        <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                        <select
                          value={profileForm.skinType}
                          onChange={(e) =>
                            setProfileForm((p) => ({
                              ...p,
                              skinType: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-[#e6d1be] bg-white py-2.5 pl-10 pr-4 text-[13.5px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        >
                          <option value="Normal & Balanced">Normal &amp; Balanced</option>
                          <option value="Dry & Dehydrated">Dry &amp; Dehydrated</option>
                          <option value="Oily & Acne-Prone">Oily &amp; Acne-Prone</option>
                          <option value="Combination & Sensitive">
                            Combination &amp; Sensitive
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2 sm:col-span-2">
                      <button
                        type="submit"
                        className="cursor-pointer rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c]"
                      >
                        Save Changes
                      </button>
                      {profileSaved && (
                        <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-700">
                          <Check className="h-4 w-4" />
                          <span>Profile updated!</span>
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 3: SAVED ADDRESSES */}
              {activeTab === 'addresses' && (
                <div>
                  <div className="flex items-center justify-between border-b border-[#efe0d0] pb-4">
                    <div>
                      <h2
                        className="text-[36px] font-normal leading-none text-[#5e0710]"
                        style={{
                          fontFamily: '"Great Vibes", "Playfair Display", serif',
                        }}
                      >
                        Saved Addresses
                      </h2>
                      <p className="mt-1 text-[13px] text-[#5c3c3e]">
                        Manage your delivery addresses for faster checkout.
                      </p>
                    </div>
                    <Link
                      href="/checkout"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Use at Checkout</span>
                    </Link>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#ebd4be] bg-white p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-[#fbe8d6] px-3 py-0.5 text-[11.5px] font-bold text-[#680912]">
                              {addr.label}
                            </span>
                            {addr.isDefault && (
                              <span className="text-[11px] font-semibold text-emerald-700">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="mt-2.5 text-[14px] font-bold text-[#4c0c12]">
                            {addr.name}
                          </p>
                          <p className="mt-1 text-[13px] text-[#5c3c3e]">
                            {addr.line1}
                          </p>
                          <p className="text-[13px] text-[#5c3c3e]">
                            {addr.city}, {addr.state} - {addr.pincode}
                          </p>
                          <p className="mt-1 text-[12.5px] font-medium text-[#7a5456]">
                            {addr.phone}
                          </p>
                        </div>

                        <div className="mt-4 flex justify-end border-t border-[#f3e6d8] pt-2.5">
                          <button
                            type="button"
                            onClick={() => handleRemoveAddress(addr.id)}
                            className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#8c5a5d] hover:text-[#680912]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: WISHLIST */}
              {activeTab === 'wishlist' && (
                <div>
                  <h2
                    className="text-[36px] font-normal leading-none text-[#5e0710]"
                    style={{
                      fontFamily: '"Great Vibes", "Playfair Display", serif',
                    }}
                  >
                    My Wishlist
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5c3c3e]">
                    Your favorite Outline Belle essentials saved for later.
                  </p>

                  {wishlist.length === 0 ? (
                    <div className="mt-6 rounded-2xl border border-[#efe0d0] bg-white p-8 text-center">
                      <p className="text-[14px] text-[#5c3c3e]">
                        Your wishlist is empty.
                      </p>
                      <Link
                        href="/shop"
                        className="mt-3 inline-block rounded-full bg-[#680912] px-5 py-2 text-[12.5px] font-semibold text-white"
                      >
                        Explore Products
                      </Link>
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {wishlist.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-col rounded-2xl border border-[#ebd4be] bg-white p-3.5"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#fbe8d6]">
                            <button
                              type="button"
                              onClick={() => handleRemoveWishlist(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="absolute right-2.5 top-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#680912] shadow-xs"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                            <Link
                              href={`/product/${item.id}`}
                              className="block h-full w-full"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-full w-full object-cover"
                              />
                            </Link>
                          </div>
                          <Link
                            href={`/product/${item.id}`}
                            className="mt-3 text-[14.5px] font-bold text-[#4c0c12] hover:underline"
                          >
                            {item.name}
                          </Link>
                          <p className="text-[12px] text-[#7a5456]">{item.size}</p>
                          <div className="mt-1.5 flex items-baseline gap-2">
                            <span className="text-[15px] font-bold text-[#4c0c12]">
                              ₹{item.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[12.5px] text-[#9b7a7b] line-through">
                              ₹{item.originalPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setAddedCartId(item.id)
                              setTimeout(() => setAddedCartId(''), 1400)
                            }}
                            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            <span>
                              {addedCartId === item.id
                                ? 'Added to Cart'
                                : 'Move to Cart'}
                            </span>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: CHANGE PASSWORD */}
              {activeTab === 'password' && (
                <div>
                  <h2
                    className="text-[36px] font-normal leading-none text-[#5e0710]"
                    style={{
                      fontFamily: '"Great Vibes", "Playfair Display", serif',
                    }}
                  >
                    Change Password
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5c3c3e]">
                    Update your account password to keep your Outline Belle profile secure.
                  </p>

                  <form
                    onSubmit={handlePasswordChange}
                    className="mt-6 max-w-[460px] space-y-4"
                  >
                    {[
                      {
                        key: 'current',
                        label: 'Current Password',
                        placeholder: 'Enter current password',
                      },
                      {
                        key: 'next',
                        label: 'New Password',
                        placeholder: 'Minimum 6 characters',
                      },
                      {
                        key: 'confirm',
                        label: 'Confirm New Password',
                        placeholder: 'Re-enter new password',
                      },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="mb-1.5 block text-[12.5px] font-semibold text-[#4c0c12]">
                          {field.label}
                        </label>
                        <div className="relative">
                          <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                          <input
                            type={showPwd[field.key] ? 'text' : 'password'}
                            required
                            value={passwordForm[field.key]}
                            onChange={(e) => {
                              setPasswordForm((p) => ({
                                ...p,
                                [field.key]: e.target.value,
                              }))
                              if (passwordError) setPasswordError('')
                            }}
                            placeholder={field.placeholder}
                            className="w-full rounded-xl border border-[#e6d1be] bg-white py-2.5 pl-10 pr-10 text-[13.5px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowPwd((p) => ({
                                ...p,
                                [field.key]: !p[field.key],
                              }))
                            }
                            aria-label={`Toggle ${field.label} visibility`}
                            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#7a5456] hover:text-[#680912]"
                          >
                            {showPwd[field.key] ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}

                    {passwordError && (
                      <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-[12.5px] font-medium text-rose-700">
                        {passwordError}
                      </p>
                    )}

                    {passwordSaved && (
                      <p className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-[12.5px] font-semibold text-emerald-700">
                        <Check className="h-4 w-4" />
                        <span>Password updated successfully!</span>
                      </p>
                    )}

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c]"
                      >
                        <span>Update Password</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
