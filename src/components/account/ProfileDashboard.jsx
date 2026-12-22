'use client'

import { customerAuthApi } from '@/lib/api'
import { getCustomerToken, updateStoredToken } from '@/lib/customerAuth'
import { downloadOrderInvoice } from '@/lib/invoice'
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
  Pencil,
  Phone,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

function formatOrderDate(value) {
  if (!value) return 'Recent'
  try {
    return new Date(value).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return 'Recent'
  }
}

function buildDefaultTimeline(status, dateLabel) {
  const stages = ['Order Placed', 'Processing', 'Shipped', 'Delivered']
  const rankMap = {
    Pending: 0,
    Processing: 1,
    Shipped: 2,
    'Out for Delivery': 2,
    Delivered: 3,
    Cancelled: 0,
  }
  const rank = rankMap[status] ?? 0
  return stages.map((label, idx) => ({
    label,
    date: idx === 0 ? dateLabel : idx <= rank ? 'Completed' : 'Pending',
    done: status !== 'Cancelled' && idx <= rank,
  }))
}

function normalizeOrder(raw, fallbackUser) {
  const dateLabel = formatOrderDate(raw.createdAt)
  const items = Array.isArray(raw.items) && raw.items.length > 0
    ? raw.items.map((item, idx) => ({
        id: item.productId || item.id || `item-${idx}`,
        name: item.name || 'Outline Belle Product',
        size: item.size || 'Standard',
        qty: item.qty || 1,
        price: Number(item.price || 0),
        image: item.image || '/images/products/cat6.png',
      }))
    : []

  return {
    id: raw.orderNumber || raw._id,
    date: dateLabel,
    status: raw.status || 'Pending',
    total: Number(raw.amount || 0),
    shipping: Number(raw.shippingFee || 0),
    payment: raw.paymentMethod || 'Online',
    courier: raw.courier || 'Pending Assign',
    trackingId: raw.trackingId || 'Updating soon',
    itemsCount: raw.itemsCount || items.length || 1,
    refundRequest: raw.refundRequest || null,
    address: raw.address?.line
      ? raw.address
      : {
          name: raw.customerName || fallbackUser?.name || 'Customer',
          line: 'Address details saved with order',
          city: '',
          phone: fallbackUser?.phone || '',
        },
    timeline:
      Array.isArray(raw.timeline) && raw.timeline.length > 0
        ? raw.timeline
        : buildDefaultTimeline(raw.status || 'Pending', dateLabel),
    items,
  }
}

export default function ProfileDashboard({ user, onUpdateUser, onLogout }) {
  const [activeTab, setActiveTab] = useState('orders')
  const [selectedOrderId, setSelectedOrderId] = useState(null)
  const [invoiceMsg, setInvoiceMsg] = useState('')
  const [actionModalType, setActionModalType] = useState('')
  const [actionReason, setActionReason] = useState('')
  const [actionSubmitting, setActionSubmitting] = useState(false)
  const [actionError, setActionError] = useState('')
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(() => Boolean(getCustomerToken()))
  const [profileForm, setProfileForm] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    skinType: user.skinType || 'Combination & Sensitive',
  })
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileError, setProfileError] = useState('')
  const [profileSaved, setProfileSaved] = useState(false)
  const [passwordSaving, setPasswordSaving] = useState(false)
  const [showAddressForm, setShowAddressForm] = useState(false)
  const [editingAddressId, setEditingAddressId] = useState(null)
  const [addressSaving, setAddressSaving] = useState(false)
  const [addressError, setAddressError] = useState('')
  const [addressForm, setAddressForm] = useState({
    label: 'Home',
    name: user.name || '',
    phone: user.phone || '',
    line1: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: '',
    isDefault: false,
  })
  const [addedCartId, setAddedCartId] = useState('')

  const addresses = Array.isArray(user.addresses) ? user.addresses : []
  const wishlist = Array.isArray(user.wishlist) ? user.wishlist : []

  useEffect(() => {
    const token = getCustomerToken()
    if (!token) return
    let active = true
    customerAuthApi
      .getOrders(token)
      .then((res) => {
        if (active && Array.isArray(res?.data?.orders)) {
          setOrders(res.data.orders.map((o) => normalizeOrder(o, user)))
        }
      })
      .catch(() => {
        if (active) setOrders([])
      })
      .finally(() => {
        if (active) setOrdersLoading(false)
      })
    return () => {
      active = false
    }
  }, [user])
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
    orders.find((order) => order.id === selectedOrderId) || null

  const handleDownloadInvoice = (order) => {
    downloadOrderInvoice(order)
    setInvoiceMsg(`Invoice #${order.id} generated!`)
    setTimeout(() => setInvoiceMsg(''), 2500)
  }

  const handleSubmitOrderAction = async (e) => {
    e.preventDefault()
    if (!selectedOrder || !actionModalType || !actionReason.trim()) return
    const token = getCustomerToken()
    if (!token) return
    setActionSubmitting(true)
    setActionError('')
    try {
      const res = await customerAuthApi.requestOrderAction(
        selectedOrder.id,
        { type: actionModalType, reason: actionReason.trim() },
        token
      )
      const createdReq = res?.data?.refundRequest
      const updatedOrderRaw = res?.data?.order
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== selectedOrder.id) return o
          if (updatedOrderRaw) {
            return normalizeOrder(
              { ...updatedOrderRaw, refundRequest: createdReq || o.refundRequest },
              user
            )
          }
          return { ...o, refundRequest: createdReq || o.refundRequest }
        })
      )
      setActionModalType('')
      setActionReason('')
      setInvoiceMsg(
        actionModalType === 'Cancellation'
          ? `Order #${selectedOrder.id} has been cancelled.`
          : `${actionModalType} request (${createdReq?.requestId || 'Submitted'}) sent for review!`
      )
      setTimeout(() => setInvoiceMsg(''), 3500)
    } catch (err) {
      setActionError(err?.message || 'Unable to submit request.')
    } finally {
      setActionSubmitting(false)
    }
  }

  const initials = (profileForm.name || 'OB')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setProfileError('')
    const token = getCustomerToken()

    if (!token) {
      onUpdateUser({
        ...user,
        name: profileForm.name,
        email: profileForm.email,
        phone: profileForm.phone,
        skinType: profileForm.skinType,
      })
      setProfileSaved(true)
      setTimeout(() => setProfileSaved(false), 2000)
      return
    }

    setProfileSaving(true)
    try {
      const res = await customerAuthApi.updateProfile(profileForm, token)
      if (res?.data?.customer) {
        onUpdateUser(res.data.customer)
      }
      setProfileSaved(true)
      setTimeout(() => setProfileSaved(false), 2500)
    } catch (err) {
      setProfileError(err?.message || 'Failed to update profile.')
    } finally {
      setProfileSaving(false)
    }
  }

  const resetAddressForm = () => {
    setAddressForm({
      label: 'Home',
      name: user.name || '',
      phone: user.phone || '',
      line1: '',
      city: '',
      state: 'Uttar Pradesh',
      pincode: '',
      isDefault: false,
    })
    setEditingAddressId(null)
  }

  const handleStartEditAddress = (addr) => {
    const addrId = addr._id || addr.id
    setEditingAddressId(addrId)
    setAddressForm({
      label: addr.label || 'Home',
      name: addr.name || user.name || '',
      phone: addr.phone || user.phone || '',
      line1: addr.line1 || '',
      city: addr.city || '',
      state: addr.state || 'Uttar Pradesh',
      pincode: addr.pincode || '',
      isDefault: Boolean(addr.isDefault),
    })
    setAddressError('')
    setShowAddressForm(true)
  }

  const handleAddAddress = async (e) => {
    e.preventDefault()
    setAddressError('')
    const token = getCustomerToken()
    if (!token) return
    setAddressSaving(true)
    try {
      const res = editingAddressId
        ? await customerAuthApi.updateAddress(editingAddressId, addressForm, token)
        : await customerAuthApi.addAddress(addressForm, token)
      if (res?.data?.customer) {
        onUpdateUser(res.data.customer)
      }
      resetAddressForm()
      setShowAddressForm(false)
    } catch (err) {
      setAddressError(err?.message || 'Failed to save address.')
    } finally {
      setAddressSaving(false)
    }
  }

  const handleRemoveAddress = async (id) => {
    const token = getCustomerToken()
    if (!token) return
    try {
      const res = await customerAuthApi.deleteAddress(id, token)
      if (res?.data?.customer) {
        onUpdateUser(res.data.customer)
      }
    } catch {
      // Ignore delete error
    }
  }

  const handleSetDefaultAddress = async (id) => {
    const token = getCustomerToken()
    if (!token) return
    try {
      const res = await customerAuthApi.setDefaultAddress(id, token)
      if (res?.data?.customer) {
        onUpdateUser(res.data.customer)
      }
    } catch {
      // Ignore error
    }
  }

  const handleRemoveWishlist = async (productId) => {
    const token = getCustomerToken()
    if (!token) return
    try {
      const res = await customerAuthApi.removeWishlistItem(productId, token)
      if (res?.data?.customer) {
        onUpdateUser(res.data.customer)
      }
    } catch {
      // Ignore remove error
    }
  }

  const handlePasswordChange = async (e) => {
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

    const token = getCustomerToken()
    if (!token) {
      setPasswordError('Please log in again to change your password.')
      return
    }

    setPasswordSaving(true)
    try {
      const res = await customerAuthApi.changePassword(
        {
          currentPassword: passwordForm.current,
          newPassword: passwordForm.next,
        },
        token
      )
      if (res?.data?.token) {
        updateStoredToken(res.data.token)
      }
      setPasswordForm({ current: '', next: '', confirm: '' })
      setPasswordSaved(true)
      setTimeout(() => setPasswordSaved(false), 2500)
    } catch (err) {
      setPasswordError(err?.message || 'Failed to change password.')
    } finally {
      setPasswordSaving(false)
    }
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
                <span>
                  Outline Belle {orders.length >= 3 ? 'Gold' : 'Club'} Member •{' '}
                  {user.rewardPoints || 0} Reward Points
                </span>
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
                    {orders.length}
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
                    {ordersLoading ? (
                      <div className="rounded-2xl border border-[#ebd4be] bg-white p-8 text-center text-[13.5px] text-[#5c3c3e]">
                        Loading your orders...
                      </div>
                    ) : orders.length === 0 ? (
                      <div className="rounded-2xl border border-[#ebd4be] bg-white p-8 text-center">
                        <p className="font-serif text-[19px] font-bold text-[#4c0c12]">
                          No orders placed yet
                        </p>
                        <p className="mt-1 text-[13px] text-[#5c3c3e]">
                          Once you place an order, your live order history and tracking will appear here.
                        </p>
                        <Link
                          href="/products"
                          className="mt-4 inline-block rounded-full bg-[#680912] px-5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                        >
                          Explore Products
                        </Link>
                      </div>
                    ) : (
                      orders.map((order) => (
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

                            <div className="flex items-center gap-2.5">
                              {order.refundRequest && order.refundRequest.type !== 'Cancellation' && (
                                <span className="rounded-full bg-[#fbe8d6] px-2.5 py-0.5 text-[11px] font-semibold text-[#680912]">
                                  {order.refundRequest.type}: {order.refundRequest.status}
                                </span>
                              )}
                              <span
                                className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                                  order.status === 'Delivered'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : order.status === 'Cancelled'
                                      ? 'bg-rose-100 text-rose-800'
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
                          {order.items.length > 0 ? (
                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {order.items.map((item) => (
                                <div
                                  key={item.id}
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
                          ) : (
                            <p className="mt-3 text-[13px] text-[#5c3c3e]">
                              {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'} in this order
                            </p>
                          )}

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
                      ))
                    )}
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
                      {!selectedOrder.refundRequest &&
                        ['Pending', 'Processing'].includes(selectedOrder.status) && (
                          <button
                            type="button"
                            onClick={() => {
                              setActionModalType('Cancellation')
                              setActionReason('')
                              setActionError('')
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-4 py-1.5 text-[12.5px] font-semibold text-rose-800 transition hover:bg-rose-100"
                          >
                            Cancel Order
                          </button>
                        )}
                      {!selectedOrder.refundRequest &&
                        selectedOrder.status === 'Delivered' && (
                          <button
                            type="button"
                            onClick={() => {
                              setActionModalType('Return')
                              setActionReason('')
                              setActionError('')
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-[12.5px] font-semibold text-amber-900 transition hover:bg-amber-100"
                          >
                            Return / Refund
                          </button>
                        )}
                      <button
                        type="button"
                        onClick={() => handleDownloadInvoice(selectedOrder)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#680912]/30 bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#680912] transition hover:bg-[#fbe8d6]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Invoice
                      </button>
                      <Link
                        href={`/track-order?order=${encodeURIComponent(selectedOrder.id)}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#680912] px-4 py-1.5 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        Track Shipment
                      </Link>
                    </div>
                  </div>

                  {selectedOrder.refundRequest && (
                    <div
                      className={`mt-4 rounded-2xl border p-4 text-[13px] ${
                        selectedOrder.refundRequest.status === 'Approved'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : selectedOrder.refundRequest.status === 'Rejected'
                            ? 'border-rose-200 bg-rose-50 text-rose-900'
                            : 'border-amber-200 bg-amber-50 text-amber-900'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold">
                          {selectedOrder.refundRequest.type} Request •{' '}
                          {selectedOrder.refundRequest.requestId}
                        </span>
                        <span className="rounded-full bg-white/80 px-3 py-0.5 text-[11.5px] font-bold">
                          {selectedOrder.refundRequest.status}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px]">
                        Reason: {selectedOrder.refundRequest.reason}
                      </p>
                    </div>
                  )}

                  {actionModalType && (
                    <form
                      onSubmit={handleSubmitOrderAction}
                      className="mt-4 space-y-3 rounded-2xl border border-[#e3cbb4] bg-white p-4 shadow-xs sm:p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-[18px] font-bold text-[#4c0c12]">
                          Request {actionModalType} • #{selectedOrder.id}
                        </h4>
                        <button
                          type="button"
                          onClick={() => setActionModalType('')}
                          className="cursor-pointer text-xs font-semibold text-[#7a5456] hover:text-[#680912]"
                        >
                          Close
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {(actionModalType === 'Cancellation'
                          ? [
                              'Ordered by mistake',
                              'Found a better price',
                              'Delivery taking too long',
                              'Need to change address',
                            ]
                          : [
                              'Damaged or leaked product',
                              'Wrong item delivered',
                              'Allergic reaction / did not suit',
                              'Missing item in package',
                            ]
                        ).map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setActionReason(preset)}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-[11.5px] font-medium transition ${
                              actionReason === preset
                                ? 'border-[#680912] bg-[#680912] text-white'
                                : 'border-[#e6d1be] bg-[#fdf6ef] text-[#4c0c12] hover:bg-[#fbe8d6]'
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      <textarea
                        rows={3}
                        required
                        value={actionReason}
                        onChange={(e) => setActionReason(e.target.value)}
                        placeholder={`Tell us why you want to request ${actionModalType.toLowerCase()}...`}
                        className="w-full rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />

                      {actionError && (
                        <p className="text-xs font-semibold text-rose-700">
                          {actionError}
                        </p>
                      )}

                      <div className="flex items-center gap-2.5">
                        <button
                          type="submit"
                          disabled={actionSubmitting}
                          className="cursor-pointer rounded-full bg-[#680912] px-5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c] disabled:opacity-60"
                        >
                          {actionSubmitting
                            ? 'Submitting...'
                            : `Submit ${actionModalType} Request`}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActionModalType('')}
                          className="cursor-pointer rounded-full border border-[#cfa98a] px-4 py-2 text-[12.5px] font-semibold text-[#4c0c12]"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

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

                  {/* Dynamic Shipment Progress Tree */}
                  <div className="mt-4 rounded-2xl border border-[#ebd4be] bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[13.5px] font-bold uppercase tracking-wider text-[#4c0c12]">
                        Shipment Progress
                      </h4>
                      <span className="rounded-full bg-[#fbe8d6] px-3 py-0.5 text-[11px] font-semibold text-[#680912]">
                        Current Status: {selectedOrder.status}
                      </span>
                    </div>

                    {(() => {
                      const stageMap = {
                        Pending: 0,
                        Processing: 1,
                        Shipped: 2,
                        'Out for Delivery': 3,
                        Delivered: 4,
                      }
                      const isCancelled = selectedOrder.status === 'Cancelled'
                      const activeStage = stageMap[selectedOrder.status] ?? 0
                      const steps = (selectedOrder.timeline || []).map((step, idx) => {
                        const done = isCancelled
                          ? Boolean(step.done)
                          : Boolean(step.done) || idx <= activeStage
                        const isCurrent =
                          !isCancelled &&
                          idx === Math.min(activeStage + 1, (selectedOrder.timeline?.length || 1) - 1) &&
                          selectedOrder.status !== 'Delivered'
                        return { ...step, done, isCurrent }
                      })

                      return (
                        <div className="relative mt-5 pl-3 sm:pl-4">
                          {steps.map((step, idx) => {
                            const isLast = idx === steps.length - 1
                            const isCancelledNode = step.label === 'Cancelled'
                            return (
                              <div
                                key={`${step.label}-${idx}`}
                                className={`relative flex items-start gap-4 ${
                                  isLast ? 'pb-0' : 'pb-6'
                                }`}
                              >
                                {/* Vertical Tree Trunk Line */}
                                {!isLast && (
                                  <span
                                    aria-hidden="true"
                                    className={`absolute left-[13px] top-7 bottom-0 w-[2px] ${
                                      step.done && steps[idx + 1]?.done
                                        ? 'bg-emerald-500'
                                        : step.done
                                          ? 'bg-gradient-to-b from-emerald-500 to-[#e7cbb0]'
                                          : 'bg-[#ead9c7]'
                                    }`}
                                  />
                                )}

                                {/* Tree Node Marker */}
                                <div className="relative z-10 flex items-center pt-1">
                                  <span
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11.5px] font-bold shadow-xs transition ${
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
                                  {/* Horizontal Branch Connector */}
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

                                {/* Branch Leaf Card */}
                                <div
                                  className={`flex flex-1 flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 transition ${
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
                      )
                    })()}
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

                    <div className="flex flex-wrap items-center gap-4 pt-2 sm:col-span-2">
                      <button
                        type="submit"
                        disabled={profileSaving}
                        className="cursor-pointer rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {profileSaving ? 'Saving...' : 'Save Changes'}
                      </button>
                      {profileError && (
                        <span className="text-[12.5px] font-medium text-rose-700">
                          {profileError}
                        </span>
                      )}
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
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe0d0] pb-4">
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
                    <button
                      type="button"
                      onClick={() => {
                        if (showAddressForm) {
                          setShowAddressForm(false)
                          resetAddressForm()
                        } else {
                          resetAddressForm()
                          setShowAddressForm(true)
                        }
                        setAddressError('')
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{showAddressForm ? 'Close Form' : 'Add New Address'}</span>
                    </button>
                  </div>

                  {showAddressForm && (
                    <form
                      onSubmit={handleAddAddress}
                      className="mt-5 grid grid-cols-1 gap-3.5 rounded-2xl border border-[#ebd4be] bg-white p-4 sm:grid-cols-2 sm:p-5"
                    >
                      <input
                        type="text"
                        required
                        value={addressForm.label}
                        onChange={(e) =>
                          setAddressForm((p) => ({ ...p, label: e.target.value }))
                        }
                        placeholder="Label (e.g. Home, Office) *"
                        className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={addressForm.name}
                        onChange={(e) =>
                          setAddressForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Recipient Full Name *"
                        className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={addressForm.phone}
                        onChange={(e) =>
                          setAddressForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="Phone Number *"
                        className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={addressForm.line1}
                        onChange={(e) =>
                          setAddressForm((p) => ({ ...p, line1: e.target.value }))
                        }
                        placeholder="House No., Street Address *"
                        className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={addressForm.city}
                        onChange={(e) =>
                          setAddressForm((p) => ({ ...p, city: e.target.value }))
                        }
                        placeholder="City *"
                        className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          value={addressForm.state}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, state: e.target.value }))
                          }
                          placeholder="State *"
                          className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        />
                        <input
                          type="text"
                          required
                          maxLength={6}
                          value={addressForm.pincode}
                          onChange={(e) =>
                            setAddressForm((p) => ({ ...p, pincode: e.target.value }))
                          }
                          placeholder="PIN Code *"
                          className="rounded-xl border border-[#e6d1be] bg-[#fdfaf6] px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                        />
                      </div>

                      <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-medium text-[#4c0c12] sm:col-span-2">
                        <input
                          type="checkbox"
                          checked={addressForm.isDefault}
                          onChange={(e) =>
                            setAddressForm((p) => ({
                              ...p,
                              isDefault: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 accent-[#680912]"
                        />
                        <span>Set as default delivery address</span>
                      </label>

                      {addressError && (
                        <p className="text-[12.5px] font-medium text-rose-700 sm:col-span-2">
                          {addressError}
                        </p>
                      )}

                      <div className="flex items-center gap-3 sm:col-span-2">
                        <button
                          type="submit"
                          disabled={addressSaving}
                          className="cursor-pointer rounded-full bg-[#680912] px-5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c] disabled:opacity-70"
                        >
                          {addressSaving
                            ? 'Saving...'
                            : editingAddressId
                              ? 'Update Address'
                              : 'Save Address'}
                        </button>
                      </div>
                    </form>
                  )}

                  {addresses.length === 0 ? (
                    <div className="mt-5 rounded-2xl border border-[#ebd4be] bg-white p-8 text-center">
                      <p className="font-serif text-[18px] font-bold text-[#4c0c12]">
                        No saved addresses yet
                      </p>
                      <p className="mt-1 text-[13px] text-[#5c3c3e]">
                        Click &ldquo;Add New Address&rdquo; above to save your delivery details.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {addresses.map((addr) => {
                        const addrId = addr._id || addr.id
                        return (
                          <div
                            key={addrId}
                            className="flex flex-col justify-between rounded-2xl border border-[#ebd4be] bg-white p-4"
                          >
                            <div>
                              <div className="flex items-center justify-between">
                                <span className="rounded-full bg-[#fbe8d6] px-3 py-0.5 text-[11.5px] font-bold text-[#680912]">
                                  {addr.label}
                                </span>
                                {addr.isDefault ? (
                                  <span className="text-[11px] font-semibold text-emerald-700">
                                    Default
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => handleSetDefaultAddress(addrId)}
                                    className="cursor-pointer text-[11px] font-semibold text-[#680912] hover:underline"
                                  >
                                    Set Default
                                  </button>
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

                            <div className="mt-4 flex items-center justify-end gap-4 border-t border-[#f3e6d8] pt-2.5">
                              <button
                                type="button"
                                onClick={() => handleStartEditAddress(addr)}
                                className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#680912] hover:underline"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveAddress(addrId)}
                                className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#8c5a5d] hover:text-[#680912]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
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
                      {wishlist.map((item) => {
                        const pid = item.productId || item.id
                        return (
                          <div
                            key={pid}
                            className="flex flex-col rounded-2xl border border-[#ebd4be] bg-white p-3.5"
                          >
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#fbe8d6]">
                              <button
                                type="button"
                                onClick={() => handleRemoveWishlist(pid)}
                                aria-label={`Remove ${item.name}`}
                                className="absolute right-2.5 top-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#680912] shadow-xs"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                              <Link
                                href={`/product/${pid}`}
                                className="block h-full w-full"
                              >
                                <img
                                  src={item.image || '/images/products/cat6.png'}
                                  alt={item.name}
                                  className="h-full w-full object-cover"
                                />
                              </Link>
                            </div>
                            <Link
                              href={`/product/${pid}`}
                              className="mt-3 text-[14.5px] font-bold text-[#4c0c12] hover:underline"
                            >
                              {item.name}
                            </Link>
                            <p className="text-[12px] text-[#7a5456]">{item.size}</p>
                            <div className="mt-1.5 flex items-baseline gap-2">
                              <span className="text-[15px] font-bold text-[#4c0c12]">
                                ₹{Number(item.price || 0).toLocaleString('en-IN')}
                              </span>
                              {item.originalPrice > item.price && (
                                <span className="text-[12.5px] text-[#9b7a7b] line-through">
                                  ₹{Number(item.originalPrice).toLocaleString('en-IN')}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setAddedCartId(pid)
                                setTimeout(() => setAddedCartId(''), 1400)
                              }}
                              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c]"
                            >
                              <ShoppingCart className="h-3.5 w-3.5" />
                              <span>
                                {addedCartId === pid
                                  ? 'Added to Cart'
                                  : 'Move to Cart'}
                              </span>
                            </button>
                          </div>
                        )
                      })}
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
                        disabled={passwordSaving}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#680912] px-6 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#4e060c] disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        <span>
                          {passwordSaving ? 'Updating...' : 'Update Password'}
                        </span>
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
