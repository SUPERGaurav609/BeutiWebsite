'use client'

import { customerAuthApi, resolveMediaUrl, storeApi } from '@/lib/api'
import { useCart } from '@/lib/cart'
import { getCustomerToken, getParsedCustomer, updateStoredCustomer } from '@/lib/customerAuth'
import {
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  User,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

function computeCouponDiscount(coupon, subtotal) {
  if (!coupon || subtotal <= 0) return 0
  const text = String(coupon.discountText || '').trim()
  const match = text.match(/(\d+(?:\.\d+)?)/)
  if (!match) return Math.min(subtotal, Number(coupon.discountAmount) || 0)
  const val = Number(match[1])
  if (!Number.isFinite(val) || val <= 0) return 0
  if (text.includes('%')) return Math.min(subtotal, Math.round((subtotal * val) / 100))
  return Math.min(subtotal, Math.round(val))
}

const PAYMENT_METHODS = [
  {
    id: 'upi',
    label: 'UPI (GPay / PhonePe / Paytm)',
    subtitle: 'Instant & zero-fee payment',
    icon: Smartphone,
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
  },
  {
    id: 'netbanking',
    label: 'Net Banking',
    subtitle: 'All major Indian banks',
    icon: Building2,
  },
  {
    id: 'cod',
    label: 'Cash on Delivery (COD)',
    subtitle: 'Pay via cash or UPI at doorstep',
    icon: Banknote,
  },
]

export default function CheckoutView() {
  const {
    items,
    hydrated,
    subtotal,
    mrpTotal,
    shippingTotal,
    appliedCoupon,
    setCoupon,
    clear,
  } = useCart()

  const [customerToken, setCustomerToken] = useState('')
  const [savedAddresses, setSavedAddresses] = useState([])
  const [selectedAddressId, setSelectedAddressId] = useState('')
  const [editingAddressId, setEditingAddressId] = useState(null)
  const [savingAddressEdit, setSavingAddressEdit] = useState(false)
  const [addressEditMsg, setAddressEditMsg] = useState('')
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    landmark: '',
    city: '',
    state: 'Uttar Pradesh',
    pincode: '',
    saveAddress: true,
    billingSameAsShipping: true,
    billingName: '',
    billingPhone: '',
    billingAddress: '',
    billingCity: '',
    billingState: 'Uttar Pradesh',
    billingPincode: '',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    bank: 'HDFC Bank',
  })

  const [deliveryMethod, setDeliveryMethod] = useState('standard')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [placingOrder, setPlacingOrder] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [placedOrder, setPlacedOrder] = useState(null)

  useEffect(() => {
    let active = true
    const token = getCustomerToken()
    const cachedCustomer = getParsedCustomer()
    const applyCustomerToForm = (cust) => {
      if (!cust) return
      const addrList = Array.isArray(cust.addresses) ? cust.addresses : []
      setSavedAddresses(addrList)
      const defaultAddr =
        addrList.find((a) => a.isDefault) || addrList[0] || null
      if (defaultAddr) {
        setSelectedAddressId(String(defaultAddr._id || defaultAddr.id || ''))
      }
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || defaultAddr?.name || cust.name || '',
        email: prev.email || cust.email || '',
        phone: prev.phone || defaultAddr?.phone || cust.phone || '',
        address: prev.address || defaultAddr?.line1 || '',
        city: prev.city || defaultAddr?.city || '',
        state: defaultAddr?.state || prev.state || 'Uttar Pradesh',
        pincode: prev.pincode || defaultAddr?.pincode || '',
      }))
    }

    Promise.resolve().then(() => {
      if (!active) return
      setCustomerToken(token)
      applyCustomerToForm(cachedCustomer)
    })

    if (token) {
      customerAuthApi
        .getProfile(token)
        .then((res) => {
          if (!active) return
          const cust = res?.data?.customer
          if (cust) {
            updateStoredCustomer(cust)
            applyCustomerToForm(cust)
          }
        })
        .catch(() => {})
    }
    storeApi
      .getCoupons()
      .then((res) => {
        if (active) {
          setAvailableCoupons(Array.isArray(res?.data) ? res.data : [])
        }
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  const orderPlaced = Boolean(placedOrder)

  const handleSelectSavedAddress = (addr) => {
    const id = String(addr._id || addr.id || '')
    setSelectedAddressId(id)
    setEditingAddressId(null)
    setAddressEditMsg('')
    setForm((prev) => ({
      ...prev,
      fullName: addr.name || prev.fullName,
      phone: addr.phone || prev.phone,
      address: addr.line1 || '',
      landmark: '',
      city: addr.city || '',
      state: addr.state || 'Uttar Pradesh',
      pincode: addr.pincode || '',
    }))
  }

  const handleUseNewAddress = () => {
    setSelectedAddressId('')
    setEditingAddressId(null)
    setAddressEditMsg('')
    setForm((prev) => ({
      ...prev,
      address: '',
      landmark: '',
      city: '',
      pincode: '',
      saveAddress: true,
    }))
  }

  const handleSaveEditedAddress = async () => {
    if (!customerToken || !editingAddressId) return
    setSavingAddressEdit(true)
    setAddressEditMsg('')
    try {
      const res = await customerAuthApi.updateAddress(
        editingAddressId,
        {
          label: 'Home',
          name: form.fullName,
          phone: form.phone,
          line1: form.landmark ? `${form.address}, ${form.landmark}` : form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        customerToken
      )
      if (res?.data?.customer) {
        updateStoredCustomer(res.data.customer)
        setSavedAddresses(res.data.customer.addresses || [])
      }
      setEditingAddressId(null)
      setAddressEditMsg('Saved address updated!')
      setTimeout(() => setAddressEditMsg(''), 2500)
    } catch (err) {
      setAddressEditMsg(err.message || 'Failed to update address')
    } finally {
      setSavingAddressEdit(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const applyCouponByCode = async (rawCode) => {
    const code = String(rawCode || '').trim().toUpperCase()
    if (!code) return
    setCouponError('')
    setCouponLoading(true)
    try {
      const res = await storeApi.validateCoupon(code, subtotal)
      setCoupon(res?.data || { code, discountText: '', discountAmount: 0 })
      setCouponInput('')
    } catch (err) {
      setCouponError(err.message || 'Invalid or expired coupon code.')
    } finally {
      setCouponLoading(false)
    }
  }

  const handleApplyCoupon = async (e) => {
    e.preventDefault()
    await applyCouponByCode(couponInput)
  }

  const totals = useMemo(() => {
    const productSavings = Math.max(0, mrpTotal - subtotal)
    const couponDiscount = computeCouponDiscount(appliedCoupon, subtotal)
    const shipping =
      deliveryMethod === 'express' ? Math.max(149, shippingTotal) : shippingTotal
    const total = Math.max(0, subtotal - couponDiscount + shipping)
    return { subtotal, productSavings, couponDiscount, shipping, total }
  }, [subtotal, mrpTotal, shippingTotal, appliedCoupon, deliveryMethod])

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setOrderError('')

    if (!customerToken) {
      setOrderError('Please sign in to your customer account to place your order.')
      return
    }
    if (items.length === 0) {
      setOrderError('Your shopping bag is empty.')
      return
    }

    setPlacingOrder(true)
    try {
      const methodMap = {
        upi: 'UPI',
        card: 'Card',
        netbanking: `Net Banking (${form.bank})`,
        cod: 'COD',
      }
      const res = await customerAuthApi.placeOrder(
        {
          items: items.map((item) => ({
            productId: item.id,
            name: item.name,
            size: item.size,
            qty: item.qty,
            image: item.image,
          })),
          address: {
            name: form.fullName,
            phone: form.phone,
            line: form.landmark
              ? `${form.address}, ${form.landmark}`
              : form.address,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
          },
          deliveryMethod,
          paymentMethod: methodMap[paymentMethod] || 'UPI',
          couponCode: appliedCoupon?.code || '',
          saveAddress: form.saveAddress,
        },
        customerToken
      )

      if (res?.data?.customer) {
        updateStoredCustomer(res.data.customer)
      }
      setPlacedOrder(res?.data?.order || { orderNumber: 'Confirmed', amount: totals.total })
      clear()
    } catch (err) {
      setOrderError(err.message || 'Could not place your order. Please try again.')
    } finally {
      setPlacingOrder(false)
    }
  }

  return (
    <main className="bg-[#fdf6ef]">
      {/* Top Checkout Hero Banner using foot.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6]">
        <img
          src="/images/foot.png"
          alt="Secure Checkout - Outline Belle"
          className="pointer-events-none absolute inset-0 h-full w-full -scale-x-100 object-cover object-center"
        />

        <div className="relative mx-auto flex min-h-[210px] max-w-[1400px] flex-col items-center justify-center px-4 pb-14 pt-8 text-center sm:min-h-[240px] sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          <nav className="mb-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#680912]">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <Link href="/cart" className="hover:underline">
              Cart
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-75" />
            <span className="font-semibold">Checkout</span>
          </nav>

          <h1
            className="text-[44px] font-normal leading-none text-[#5e0710] sm:text-[54px]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            Secure Checkout
          </h1>

          {/* Step Indicator */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[12px] font-semibold text-[#4c0c12] sm:gap-4 sm:text-[13px]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1">
              <Check className="h-3.5 w-3.5 text-emerald-700" />
              <span>1. Bag</span>
            </span>
            <span className="h-px w-5 bg-[#8d524c]" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 ${
                orderPlaced
                  ? 'bg-white/80 text-[#4c0c12]'
                  : 'bg-[#680912] text-white shadow-xs'
              }`}
            >
              <span>2. Shipping &amp; Payment</span>
            </span>
            <span className="h-px w-5 bg-[#8d524c]" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 ${
                orderPlaced
                  ? 'bg-[#680912] text-white shadow-xs'
                  : 'bg-white/75 text-[#6f4b4d]'
              }`}
            >
              <span>3. Confirmation</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Checkout Workspace over map.png */}
      <section className="relative w-full overflow-hidden bg-[#f8e7d6] py-10 sm:py-12">
        <img
          src="/images/map.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {orderPlaced ? (
            /* Order Confirmed Card */
            <div className="mx-auto max-w-[620px] rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 px-7 py-12 text-center shadow-[0_18px_45px_rgba(94,7,16,0.1)] backdrop-blur-xs sm:px-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-2 ring-emerald-200">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h2
                className="mt-4 text-[42px] font-normal leading-none text-[#5e0710]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                Thank You for Your Order!
              </h2>
              <p className="mt-2 font-serif text-[17px] font-semibold text-[#4c0c12]">
                Order #{placedOrder?.orderNumber} Confirmed
              </p>
              {placedOrder?.trackingId && (
                <p className="mt-1 text-[12.5px] font-medium text-[#7a5456]">
                  Tracking ID: <strong className="text-[#4c0c12]">{placedOrder.trackingId}</strong>
                </p>
              )}
              <p className="mx-auto mt-2 max-w-[440px] text-[13.5px] leading-relaxed text-[#5c3c3e]">
                We&apos;ve received your order of{' '}
                <strong className="text-[#4c0c12]">
                  ₹{Number(placedOrder?.amount ?? totals.total).toLocaleString('en-IN')}
                </strong>
                . Your luxury Outline Belle essentials will be carefully packed
                and dispatched soon.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/account"
                  className="inline-flex items-center gap-2 rounded-full bg-[#680912] px-7 py-3 text-[13.5px] font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
                >
                  <span>View My Orders</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full border border-[#680912] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#4c0c12] transition hover:bg-[#fbe8d6]"
                >
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>
          ) : !hydrated ? (
            <div className="mx-auto max-w-xl rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-10 text-center shadow-[0_14px_34px_rgba(94,7,16,0.08)]">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#680912]" />
              <p className="mt-3 text-sm font-medium text-[#5c3c3e]">
                Preparing checkout...
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="mx-auto max-w-xl rounded-[24px] border border-[#e7cbb0] bg-[#fffaf4]/95 px-7 py-12 text-center shadow-[0_14px_34px_rgba(94,7,16,0.08)]">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fbe8d6] text-[#680912]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-[#4c0c12]">
                Your Shopping Bag is Empty
              </h2>
              <p className="mt-2 text-sm text-[#5c3c3e]">
                Add your favourite Outline Belle products to proceed with checkout.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#680912] px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#4e060c]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12"
            >
              {/* Left Column: Shipping + Delivery + Payment */}
              <div className="space-y-6 lg:col-span-7">
                {/* 1. Shipping Address Card */}
                <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/92 p-6 shadow-[0_10px_28px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:p-7">
                  <h2
                    className="text-[36px] font-normal leading-none text-[#5e0710]"
                    style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
                  >
                    Shipping Details
                  </h2>
                  <p className="mt-1 text-[13px] text-[#5c3c3e]">
                    Enter your delivery address for doorstep shipping.
                  </p>

                  {savedAddresses.length > 0 && (
                    <div className="mt-4 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <p className="text-[12.5px] font-semibold text-[#4c0c12]">
                          Saved Delivery Addresses
                        </p>
                        <button
                          type="button"
                          onClick={handleUseNewAddress}
                          className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#680912] hover:underline"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Use New Address</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {savedAddresses.map((addr) => {
                          const id = String(addr._id || addr.id || '')
                          const isSelected = selectedAddressId === id
                          return (
                            <div
                              key={id}
                              onClick={() => handleSelectSavedAddress(addr)}
                              className={`cursor-pointer rounded-xl border p-3 transition ${
                                isSelected
                                  ? 'border-[#680912] bg-[#fbe8d6]/70 ring-1 ring-[#680912]'
                                  : 'border-[#e6d1be] bg-white hover:border-[#cfa98a]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="rounded-full bg-[#fbe8d6] px-2.5 py-0.5 text-[10.5px] font-bold text-[#680912]">
                                  {addr.label || 'Home'}
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleSelectSavedAddress(addr)
                                    setEditingAddressId(id)
                                  }}
                                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#680912] hover:underline"
                                >
                                  <Pencil className="h-3 w-3" />
                                  <span>Edit</span>
                                </button>
                              </div>
                              <p className="mt-1.5 text-[13px] font-bold text-[#4c0c12]">
                                {addr.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-[12px] text-[#5c3c3e]">
                                {addr.line1}
                              </p>
                              <p className="text-[12px] text-[#5c3c3e]">
                                {addr.city}, {addr.state}
                                {addr.pincode ? ` - ${addr.pincode}` : ''}
                              </p>
                              <p className="mt-0.5 text-[11.5px] font-medium text-[#7a5456]">
                                {addr.phone}
                              </p>
                            </div>
                          )
                        })}
                      </div>

                      {editingAddressId && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e3cbb4] bg-[#fdf6ef] px-3.5 py-2.5 text-[12px]">
                          <span className="font-medium text-[#4c0c12]">
                            Editing selected saved address below — click Save Changes when done.
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={savingAddressEdit}
                              onClick={handleSaveEditedAddress}
                              className="cursor-pointer rounded-full bg-[#680912] px-3.5 py-1 text-[11.5px] font-semibold text-white hover:bg-[#4e060c] disabled:opacity-60"
                            >
                              {savingAddressEdit ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingAddressId(null)}
                              className="cursor-pointer rounded-full border border-[#cfa98a] px-3 py-1 text-[11.5px] font-semibold text-[#4c0c12]"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}

                      {addressEditMsg && (
                        <p className="text-[12px] font-semibold text-emerald-700">
                          {addressEditMsg}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="relative sm:col-span-2">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        aria-label="Full Name"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                    </div>

                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Mobile Number *"
                        aria-label="Mobile Number"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                    </div>

                    <div className="relative sm:col-span-2">
                      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#680912]" />
                      <input
                        type="text"
                        name="address"
                        required
                        value={form.address}
                        onChange={handleChange}
                        placeholder="House No., Building, Street Address *"
                        aria-label="Street Address"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white py-3 pl-10 pr-4 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      name="landmark"
                      value={form.landmark}
                      onChange={handleChange}
                      placeholder="Apartment / Landmark (Optional)"
                      aria-label="Landmark"
                      className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none sm:col-span-2"
                    />

                    <input
                      type="text"
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      placeholder="City *"
                      aria-label="City"
                      className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="state"
                        required
                        value={form.state}
                        onChange={handleChange}
                        placeholder="State *"
                        aria-label="State"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-3.5 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="text"
                        name="pincode"
                        required
                        maxLength={6}
                        value={form.pincode}
                        onChange={handleChange}
                        placeholder="PIN Code *"
                        aria-label="PIN Code"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-3.5 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="mt-4 flex cursor-pointer items-center gap-2 text-[13px] text-[#4c2b2d]">
                    <input
                      type="checkbox"
                      name="saveAddress"
                      checked={form.saveAddress}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-[#cfa98a] accent-[#680912]"
                    />
                    <span>Save this address for future orders</span>
                  </label>
                </div>

                {/* 1B. Billing Address Card */}
                <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/92 p-6 shadow-[0_10px_28px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-[20px] font-bold text-[#4c0c12]">
                      Billing Details
                    </h3>
                    <span className="rounded-full bg-[#fbe8d6] px-3 py-0.5 text-[11px] font-semibold text-[#680912]">
                      Invoice &amp; Tax
                    </span>
                  </div>

                  <label className="mt-3 flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#ebd4be] bg-white px-4 py-3 text-[13px] font-medium text-[#4c0c12]">
                    <input
                      type="checkbox"
                      name="billingSameAsShipping"
                      checked={form.billingSameAsShipping}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-[#cfa98a] accent-[#680912]"
                    />
                    <span>Billing address is same as shipping address</span>
                  </label>

                  {!form.billingSameAsShipping && (
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        name="billingName"
                        required
                        value={form.billingName}
                        onChange={handleChange}
                        placeholder="Billing Full Name *"
                        aria-label="Billing Full Name"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="tel"
                        name="billingPhone"
                        required
                        value={form.billingPhone}
                        onChange={handleChange}
                        placeholder="Billing Phone Number *"
                        aria-label="Billing Phone Number"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                      <input
                        type="text"
                        name="billingAddress"
                        required
                        value={form.billingAddress}
                        onChange={handleChange}
                        placeholder="Billing Street Address *"
                        aria-label="Billing Street Address"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none sm:col-span-2"
                      />
                      <input
                        type="text"
                        name="billingCity"
                        required
                        value={form.billingCity}
                        onChange={handleChange}
                        placeholder="Billing City *"
                        aria-label="Billing City"
                        className="w-full rounded-xl border border-[#e6d1be] bg-white px-4 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          name="billingState"
                          required
                          value={form.billingState}
                          onChange={handleChange}
                          placeholder="State *"
                          aria-label="Billing State"
                          className="w-full rounded-xl border border-[#e6d1be] bg-white px-3.5 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                        />
                        <input
                          type="text"
                          name="billingPincode"
                          required
                          maxLength={6}
                          value={form.billingPincode}
                          onChange={handleChange}
                          placeholder="PIN Code *"
                          aria-label="Billing PIN Code"
                          className="w-full rounded-xl border border-[#e6d1be] bg-white px-3.5 py-3 text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Delivery Method Card */}
                <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/92 p-6 shadow-[0_10px_28px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:p-7">
                  <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-[#680912]" />
                    <h3 className="font-serif text-[20px] font-bold text-[#4c0c12]">
                      Delivery Option
                    </h3>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('standard')}
                      className={`flex cursor-pointer items-start justify-between rounded-2xl border p-4 text-left transition ${
                        deliveryMethod === 'standard'
                          ? 'border-[#680912] bg-[#fbe8d6]/70 ring-1 ring-[#680912]'
                          : 'border-[#e6d1be] bg-white hover:border-[#cfa98a]'
                      }`}
                    >
                      <div>
                        <p className="text-[14px] font-bold text-[#4c0c12]">
                          Standard Express
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#6f4b4d]">
                          Delivery in 2–4 business days
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-bold ${
                          shippingTotal === 0
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-[#fbe8d6] text-[#680912]'
                        }`}
                      >
                        {shippingTotal === 0
                          ? 'FREE'
                          : `₹${shippingTotal.toLocaleString('en-IN')}`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('express')}
                      className={`flex cursor-pointer items-start justify-between rounded-2xl border p-4 text-left transition ${
                        deliveryMethod === 'express'
                          ? 'border-[#680912] bg-[#fbe8d6]/70 ring-1 ring-[#680912]'
                          : 'border-[#e6d1be] bg-white hover:border-[#cfa98a]'
                      }`}
                    >
                      <div>
                        <p className="text-[14px] font-bold text-[#4c0c12]">
                          Priority Same-Day
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#6f4b4d]">
                          Dispatched within 2 hours
                        </p>
                      </div>
                      <span className="text-[13.5px] font-bold text-[#4c0c12]">
                        ₹149
                      </span>
                    </button>
                  </div>
                </div>

                {/* 3. Payment Method Card */}
                <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/92 p-6 shadow-[0_10px_28px_rgba(94,7,16,0.06)] backdrop-blur-xs sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lock className="h-5 w-5 text-[#680912]" />
                      <h3 className="font-serif text-[20px] font-bold text-[#4c0c12]">
                        Payment Method
                      </h3>
                    </div>
                    <span className="text-[11.5px] font-semibold text-emerald-700">
                      100% Secure
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {PAYMENT_METHODS.map((pm) => {
                      const Icon = pm.icon
                      const active = paymentMethod === pm.id
                      return (
                        <div
                          key={pm.id}
                          className={`rounded-2xl border transition ${
                            active
                              ? 'border-[#680912] bg-[#fbe8d6]/60 ring-1 ring-[#680912]'
                              : 'border-[#e6d1be] bg-white'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setPaymentMethod(pm.id)}
                            className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-left"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                                  active
                                    ? 'bg-[#680912] text-white'
                                    : 'bg-[#f5ebe0] text-[#680912]'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <div>
                                <p className="text-[13.5px] font-bold text-[#4c0c12]">
                                  {pm.label}
                                </p>
                                <p className="text-[11.5px] text-[#6f4b4d]">
                                  {pm.subtitle}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-[#680912] bg-[#680912]'
                                  : 'border-[#cfa98a]'
                              }`}
                            >
                              {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                              )}
                            </span>
                          </button>

                          {/* Conditional Method Inputs */}
                          {active && pm.id === 'upi' && (
                            <div className="border-t border-[#ebd4be] px-4 py-3">
                              <input
                                type="text"
                                name="upiId"
                                value={form.upiId}
                                onChange={handleChange}
                                placeholder="Enter UPI ID (e.g. yourname@okicici)"
                                className="w-full rounded-xl border border-[#e3cbb4] bg-white px-3.5 py-2.5 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                              />
                            </div>
                          )}

                          {active && pm.id === 'card' && (
                            <div className="grid grid-cols-2 gap-3 border-t border-[#ebd4be] px-4 py-3">
                              <input
                                type="text"
                                name="cardNumber"
                                value={form.cardNumber}
                                onChange={handleChange}
                                placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                                className="col-span-2 rounded-xl border border-[#e3cbb4] bg-white px-3.5 py-2.5 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                              />
                              <input
                                type="text"
                                name="cardExpiry"
                                value={form.cardExpiry}
                                onChange={handleChange}
                                placeholder="MM / YY"
                                className="rounded-xl border border-[#e3cbb4] bg-white px-3.5 py-2.5 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                              />
                              <input
                                type="password"
                                name="cardCvv"
                                maxLength={4}
                                value={form.cardCvv}
                                onChange={handleChange}
                                placeholder="CVV"
                                className="rounded-xl border border-[#e3cbb4] bg-white px-3.5 py-2.5 text-[13px] text-[#3a1216] placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                              />
                            </div>
                          )}

                          {active && pm.id === 'netbanking' && (
                            <div className="border-t border-[#ebd4be] px-4 py-3">
                              <select
                                name="bank"
                                value={form.bank}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-[#e3cbb4] bg-white px-3.5 py-2.5 text-[13px] text-[#3a1216] focus:border-[#680912] focus:outline-none"
                              >
                                <option value="HDFC Bank">HDFC Bank</option>
                                <option value="ICICI Bank">ICICI Bank</option>
                                <option value="State Bank of India">
                                  State Bank of India (SBI)
                                </option>
                                <option value="Axis Bank">Axis Bank</option>
                                <option value="Kotak Mahindra Bank">
                                  Kotak Mahindra Bank
                                </option>
                              </select>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Order Summary */}
              <div className="rounded-[22px] border border-[#e7cbb0] bg-[#fffaf4]/95 p-6 shadow-[0_14px_34px_rgba(94,7,16,0.08)] backdrop-blur-xs lg:sticky lg:top-28 lg:col-span-5">
                <h2
                  className="text-[38px] font-normal leading-none text-[#5e0710]"
                  style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
                >
                  Order Summary
                </h2>

                {/* Items List */}
                <div className="mt-4 divide-y divide-[#efe0d0]">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 py-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#fbe8d6]">
                        <img
                          src={resolveMediaUrl(item.image)}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#680912] text-[10px] font-bold text-white">
                          {item.qty}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13.5px] font-semibold text-[#4c0c12]">
                          {item.name}
                        </p>
                        <p className="text-[11.5px] text-[#7a5456]">{item.size}</p>
                      </div>
                      <span className="text-[14px] font-bold text-[#4c0c12]">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Coupon Input */}
                <div className="mt-4 border-t border-[#efe0d0] pt-4">
                  <label
                    htmlFor="checkout-coupon"
                    className="mb-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#4c0c12]"
                  >
                    <Tag className="h-3.5 w-3.5 text-[#680912]" />
                    <span>Have a Promo Code?</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="checkout-coupon"
                      type="text"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value)
                        if (couponError) setCouponError('')
                      }}
                      placeholder="Enter promo code"
                      className="min-w-0 flex-1 rounded-full border border-[#e3cbb4] bg-white px-4 py-2 text-[13px] uppercase text-[#3a1216] placeholder:normal-case placeholder:text-[#8c6b6d] focus:border-[#680912] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={couponLoading}
                      onClick={handleApplyCoupon}
                      className="shrink-0 cursor-pointer rounded-full bg-[#680912] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4e060c] disabled:opacity-60"
                    >
                      {couponLoading ? 'Checking...' : 'Apply'}
                    </button>
                  </div>
                  {appliedCoupon && (
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[12px] font-semibold text-emerald-700">
                      <span className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" />
                        Code {appliedCoupon.code} applied ({appliedCoupon.discountText || 'Discount'})
                      </span>
                      <button
                        type="button"
                        onClick={() => setCoupon(null)}
                        aria-label="Remove coupon"
                        className="cursor-pointer rounded p-0.5 text-emerald-800 hover:bg-emerald-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                  {couponError && (
                    <p className="mt-1.5 text-[12px] font-medium text-[#9f1239]">
                      {couponError}
                    </p>
                  )}
                  {availableCoupons.length > 0 && !appliedCoupon && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-medium text-[#7a5456]">
                        Available:
                      </span>
                      {availableCoupons.map((cp) => (
                        <button
                          key={cp._id || cp.code}
                          type="button"
                          onClick={() => applyCouponByCode(cp.code)}
                          className="cursor-pointer rounded-full border border-dashed border-[#cfa98a] bg-[#fdf6ef] px-2.5 py-0.5 text-[11px] font-semibold text-[#680912] transition hover:border-[#680912] hover:bg-[#fbe8d6]"
                        >
                          {cp.code} ({cp.discount})
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="mt-4 space-y-2.5 border-t border-[#efe0d0] pt-4 text-[13.5px] text-[#4c2b2d]">
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#3f1417]">
                      ₹{totals.subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Product Savings</span>
                    <span className="font-semibold">
                      -₹{totals.productSavings.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {totals.couponDiscount > 0 && appliedCoupon && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Coupon ({appliedCoupon.code})</span>
                      <span className="font-semibold">
                        -₹{totals.couponDiscount.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>Delivery</span>
                    <span className="font-semibold text-[#3f1417]">
                      {totals.shipping === 0 ? 'FREE' : `₹${totals.shipping}`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#efe0d0] pt-3 text-[17px] font-bold text-[#4c0c12]">
                    <span>Total Payable</span>
                    <span>₹{totals.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {!customerToken && (
                  <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
                    Please{' '}
                    <Link href="/account" className="font-bold text-[#680912] underline">
                      sign in or register
                    </Link>{' '}
                    to place your order.
                  </div>
                )}

                {orderError && (
                  <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {orderError}
                  </div>
                )}

                {/* Place Order Button */}
                <button
                  type="submit"
                  disabled={placingOrder}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {placingOrder ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        Place Order • ₹{totals.total.toLocaleString('en-IN')}
                      </span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </>
                  )}
                </button>

                <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#efe0d0] pt-4 text-[12px] text-[#6f4b4d]">
                  <ShieldCheck className="h-4 w-4 text-[#680912]" />
                  <span>256-Bit SSL Encrypted • 100% Original Products</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
