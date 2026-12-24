'use client'

import { customerAuthApi } from '@/lib/api'
import { getCustomerToken, saveCustomerSession } from '@/lib/customerAuth'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'

const AUTH_MODAL_EVENT = 'outline-belle:open-auth-modal'
const AUTH_PROMPTED_KEY = 'outline_belle_auth_prompted'

export function openAuthModal(reason = '') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent(AUTH_MODAL_EVENT, { detail: { reason } })
  )
}

const SKIN_TYPES = [
  'Combination & Sensitive',
  'All Skin Types',
  'Dry',
  'Oily',
  'Normal',
]

export default function AuthModal() {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [step, setStep] = useState('phone') // 'phone' | 'otp' | 'profile'
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [isExistingUser, setIsExistingUser] = useState(false)

  const [pendingToken, setPendingToken] = useState('')
  const [pendingCustomer, setPendingCustomer] = useState(null)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [skinType, setSkinType] = useState('Combination & Sensitive')
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    const handleOpen = (e) => {
      if (getCustomerToken()) return
      setReason(e?.detail?.reason || '')
      setStatusMessage('')
      setIsError(false)
      setOpen(true)
    }
    window.addEventListener(AUTH_MODAL_EVENT, handleOpen)

    let timer = null
    if (!getCustomerToken() && !sessionStorage.getItem(AUTH_PROMPTED_KEY)) {
      timer = setTimeout(() => {
        if (!getCustomerToken()) {
          setOpen(true)
        }
      }, 600)
    }

    return () => {
      window.removeEventListener(AUTH_MODAL_EVENT, handleOpen)
      if (timer) clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(AUTH_PROMPTED_KEY, '1')
    }
    setOpen(false)
  }

  const resetAndClose = () => {
    setStep('phone')
    setOtp('')
    setReason('')
    setStatusMessage('')
    setIsError(false)
    setPendingToken('')
    setPendingCustomer(null)
    setOpen(false)
  }

  const handleSendOtp = async (e) => {
    e.preventDefault()
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10) {
      setIsError(true)
      setStatusMessage('Please enter a valid 10-digit mobile number.')
      return
    }
    if (submitting) return

    setSubmitting(true)
    setStatusMessage('')
    setIsError(false)
    try {
      const normalized = digits.slice(-10)
      const res = await customerAuthApi.sendOtp({ phone: normalized })
      const existing = Boolean(res?.data?.isExistingUser)
      setPhone(res?.data?.phone || normalized)
      setIsExistingUser(existing)
      setOtp('')
      setStep('otp')
      setStatusMessage(
        existing
          ? 'Welcome back! Enter OTP 1234 to login.'
          : 'New number! Enter OTP 1234 to register & set up your profile.'
      )
    } catch (err) {
      setIsError(true)
      setStatusMessage(err?.message || 'Unable to send OTP. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    const cleanOtp = otp.trim()
    if (cleanOtp.length !== 4) {
      setIsError(true)
      setStatusMessage('Please enter the 4-digit OTP (1234).')
      return
    }
    if (submitting) return

    setSubmitting(true)
    setStatusMessage('')
    setIsError(false)
    try {
      const res = await customerAuthApi.verifyOtp({ phone, otp: cleanOtp })
      const customer = res?.data?.customer
      const token = res?.data?.token
      const needsProfileSetup = Boolean(res?.data?.needsProfileSetup)

      if (!customer || !token) {
        throw new Error('Unexpected response from server.')
      }

      if (!needsProfileSetup) {
        saveCustomerSession(customer, token)
        resetAndClose()
        return
      }

      setPendingToken(token)
      setPendingCustomer(customer)
      setFullName(
        customer.name && customer.name !== 'Outline Belle Guest'
          ? customer.name
          : ''
      )
      setEmail(
        customer.email && !customer.email.endsWith('@phone.outlinebelle.local')
          ? customer.email
          : ''
      )
      setSkinType(customer.skinType || 'Combination & Sensitive')
      setStep('profile')
      setStatusMessage('OTP verified! Complete your profile to continue.')
    } catch (err) {
      setIsError(true)
      setStatusMessage(err?.message || 'Invalid OTP. Please enter 1234.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim()) {
      setIsError(true)
      setStatusMessage('Please enter your full name and email address.')
      return
    }
    if (submitting || !pendingToken) return

    setSubmitting(true)
    setStatusMessage('')
    setIsError(false)
    try {
      const hasAddress = Boolean(street.trim() && city.trim())
      const profileRes = await customerAuthApi.updateProfile(
        {
          name: fullName.trim(),
          email: email.trim(),
          phone,
          skinType,
          ...(hasAddress
            ? {
                address: {
                  label: 'Home',
                  name: fullName.trim(),
                  phone,
                  line1: street.trim(),
                  city: city.trim(),
                  state: 'Uttar Pradesh',
                  pincode: pincode.trim() || '226001',
                  isDefault: true,
                },
              }
            : {}),
        },
        pendingToken
      )
      const latestCustomer = profileRes?.data?.customer || pendingCustomer

      saveCustomerSession(latestCustomer, pendingToken)
      resetAndClose()
    } catch (err) {
      setIsError(true)
      setStatusMessage(err?.message || 'Failed to save profile. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Login or Register"
    >
      <div className="relative w-full max-w-[440px] overflow-hidden rounded-[26px] border border-[#e7cbb0] bg-[#fff9f2] shadow-[0_24px_60px_rgba(64,6,12,0.35)]">
        {/* Top Maroon Header Strip */}
        <div className="relative bg-gradient-to-r from-[#52040c] via-[#7c0a16] to-[#52040c] px-6 pb-5 pt-6 text-center text-white">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>

          <img
            src="/images/logo.png"
            alt="Outline Belle"
            className="mx-auto h-11 w-auto object-contain brightness-0 invert"
          />
          <h2
            className="mt-2 text-[34px] font-normal leading-none text-[#f7d894]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            {step === 'profile'
              ? 'Complete Profile'
              : step === 'otp'
                ? 'Verify OTP'
                : 'Welcome to Outline Belle'}
          </h2>
          <p className="mt-1 text-xs text-[#f5e3c3]">
            {step === 'phone'
              ? 'Login or register instantly with your mobile number'
              : step === 'otp'
                ? `Enter 4-digit OTP sent to +91 ${phone}`
                : 'Set up your profile for faster checkout & rewards'}
          </p>
        </div>

        <div className="p-6">
          {reason && (
            <div className="mb-4 rounded-xl border border-[#e7cbb0] bg-[#fbe8d6]/70 px-3.5 py-2 text-center text-xs font-semibold text-[#680912]">
              {reason}
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div className="flex items-center gap-2.5 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <Phone className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <span className="text-[13.5px] font-semibold text-[#680912]">+91</span>
                <span className="h-4 w-px bg-[#d6beaa]" />
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="10-digit Mobile Number"
                  aria-label="Mobile Number"
                  className="w-full bg-transparent text-[14px] font-medium tracking-wide text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span>{submitting ? 'Sending OTP...' : 'Continue with OTP'}</span>
                <ArrowRight className="absolute right-5 h-4 w-4" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="w-full cursor-pointer text-center text-xs font-medium text-[#6f4b4d] hover:text-[#680912] hover:underline"
              >
                Browse First (Login later before adding to cart or ordering)
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-[#ead9c8] bg-[#f8efe5] px-4 py-2 text-xs">
                <span className="font-semibold text-[#4c0c12]">
                  +91 {phone} ({isExistingUser ? 'Registered' : 'New Account'})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone')
                    setStatusMessage('')
                    setIsError(false)
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 font-bold text-[#680912] hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Change
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <KeyRound className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 4-digit OTP (1234)"
                  aria-label="OTP"
                  className="w-full bg-transparent text-center text-[15px] font-bold tracking-[0.35em] text-[#3a1216] placeholder:tracking-normal placeholder:font-normal placeholder:text-[#7f6062] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span>{submitting ? 'Verifying...' : 'Verify OTP & Continue'}</span>
                <ArrowRight className="absolute right-5 h-4 w-4" strokeWidth={2.2} />
              </button>
            </form>
          )}

          {step === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <User className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <Mail className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  aria-label="Skin Type"
                  className="w-full bg-transparent text-[13.5px] text-[#3a1216] focus:outline-none"
                >
                  {SKIN_TYPES.map((st) => (
                    <option key={st} value={st}>
                      Skin Type: {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-white px-4 py-2.5 focus-within:border-[#680912]">
                <MapPin className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Delivery Address (Optional)"
                  aria-label="Delivery Address"
                  className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City (Optional)"
                  aria-label="City"
                  className="rounded-full border border-[#ead9c8] bg-white px-4 py-2 text-[13px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                />
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  placeholder="PIN Code"
                  aria-label="PIN Code"
                  className="rounded-full border border-[#ead9c8] bg-white px-4 py-2 text-[13px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <CheckCircle2 className="mr-2 h-4 w-4" />
                <span>{submitting ? 'Saving Profile...' : 'Save Profile & Continue'}</span>
              </button>
            </form>
          )}

          {statusMessage && (
            <p
              className={`mt-3 text-center text-[12.5px] font-medium ${
                isError ? 'text-[#b91c1c]' : 'text-[#2e7d32]'
              }`}
            >
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
