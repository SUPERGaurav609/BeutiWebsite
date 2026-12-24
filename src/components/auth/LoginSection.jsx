'use client'

import { customerAuthApi } from '@/lib/api'
import { saveCustomerSession } from '@/lib/customerAuth'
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
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

function FaceEmblemGold() {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7 text-[#f5d39f]" aria-hidden="true">
      <path
        d="M18 4.5c-4.9 0-8.6 3.7-8.6 8.8 0 3.7 1.4 7.1 3.7 9.6 1.4 1.5 3.1 2.5 4.9 2.5s3.5-1 4.9-2.5c2.3-2.5 3.7-5.9 3.7-9.6 0-5.1-3.7-8.8-8.6-8.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 11.5c1.1-1.3 2.8-2 4.5-2s3.4.7 4.5 2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M14.3 15.2c.6-.5 1.4-.5 2 0M19.7 15.2c.6-.5 1.4-.5 2 0"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M16.2 20.3c.5.4 1.1.6 1.8.6s1.3-.2 1.8-.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

const SKIN_TYPES = [
  'Combination & Sensitive',
  'All Skin Types',
  'Dry',
  'Oily',
  'Normal',
]

export default function LoginSection({ initialMode = 'login', onAuthSuccess }) {
  const router = useRouter()
  const [step, setStep] = useState('phone') // 'phone' | 'otp' | 'profile'
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [isExistingUser, setIsExistingUser] = useState(false)

  // Pending auth session held until profile setup finishes
  const [pendingToken, setPendingToken] = useState('')
  const [pendingCustomer, setPendingCustomer] = useState(null)

  // Profile setup fields
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [skinType, setSkinType] = useState('Combination & Sensitive')
  const [street, setStreet] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const completeLogin = (customer, token) => {
    saveCustomerSession(customer, token)
    if (onAuthSuccess) {
      onAuthSuccess(customer, token)
    } else {
      router.push('/account')
    }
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
          : 'New number detected! Enter OTP 1234 to register & continue.'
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
        completeLogin(customer, token)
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
      setStatusMessage('OTP verified! Please complete your profile.')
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
      const profileRes = await customerAuthApi.updateProfile(
        {
          name: fullName.trim(),
          email: email.trim(),
          phone,
          skinType,
        },
        pendingToken
      )
      let latestCustomer = profileRes?.data?.customer || pendingCustomer

      if (street.trim() && city.trim()) {
        const addrRes = await customerAuthApi
          .addAddress(
            {
              label: 'Home',
              name: fullName.trim(),
              phone,
              line1: street.trim(),
              city: city.trim(),
              state: 'Uttar Pradesh',
              pincode: pincode.trim() || '226001',
              isDefault: true,
            },
            pendingToken
          )
          .catch(() => null)
        if (addrRes?.data?.customer) {
          latestCustomer = addrRes.data.customer
        }
      }

      completeLogin(latestCustomer, pendingToken)
    } catch (err) {
      setIsError(true)
      setStatusMessage(err?.message || 'Failed to save profile. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const headingTitle =
    step === 'profile'
      ? 'Complete Profile'
      : initialMode === 'register'
        ? 'Join Outline Belle'
        : 'Welcome Back'

  const cardTitle =
    step === 'profile'
      ? 'Profile Setup'
      : step === 'otp'
        ? 'Verify OTP'
        : 'Mobile Login'

  return (
    <section className="relative flex min-h-[600px] w-full items-start overflow-hidden bg-[#f8e7d6] pb-12 pt-8 lg:min-h-[650px] lg:pb-14 lg:pt-10">
      <img
        src="/images/login.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left-bottom"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Side */}
          <div className="mx-auto max-w-[400px] text-center lg:col-span-6 lg:ml-[22%] lg:pt-4">
            <h1
              className="text-[48px] font-normal leading-none tracking-normal text-[#680912] sm:text-[58px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              {headingTitle}
            </h1>
            <p className="mt-1.5 font-sans text-[16px] font-medium tracking-tight text-[#3b1518] sm:text-[19px]">
              {step === 'profile'
                ? 'Personalize Your Luxury Ritual'
                : 'Beauty Never Takes a Break'}
            </p>

            <div className="my-2.5 flex items-center justify-center gap-2.5" aria-hidden="true">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#b8864b]" />
              <span className="h-2 w-2 rotate-45 bg-[#680912]" />
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#b8864b]" />
            </div>

            <p className="text-[13.5px] font-normal leading-relaxed text-[#431d1f] sm:text-[14.5px]">
              {step === 'profile' ? (
                <>
                  Add your name, email &amp; skin profile to unlock
                  <br />
                  personalized skincare rewards &amp; faster checkout.
                </>
              ) : (
                <>
                  Sign in or register instantly using your
                  <br />
                  mobile number and one-time OTP.
                </>
              )}
            </p>
          </div>

          {/* Right Side: Luxury Auth Card */}
          <div className="flex justify-center pt-4 lg:col-span-6 lg:justify-end lg:pr-[4%] lg:pt-2">
            <div className="relative w-full max-w-[430px] rounded-[24px] border border-[#e7cbb0] bg-[#fff9f2]/92 px-7 pb-7 pt-9 shadow-[0_20px_50px_rgba(94,7,16,0.12)] backdrop-blur-xs sm:px-9">
              <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#f2d6b3] bg-[#680912] shadow-md">
                <FaceEmblemGold />
              </div>

              <div
                className="mb-1.5 flex items-center justify-center gap-16 opacity-80"
                aria-hidden="true"
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#b8864b]" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#680912]" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#680912]" />
                  <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#b8864b]" />
                </div>
              </div>

              <h2
                className="text-center text-[42px] font-normal leading-none tracking-normal text-[#680912]"
                style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
              >
                {cardTitle}
              </h2>
              <p className="mt-1 text-center text-[13px] text-[#5c3c3e]">
                {step === 'phone'
                  ? 'Enter your 10-digit mobile number to continue'
                  : step === 'otp'
                    ? `Enter the 4-digit OTP sent to +91 ${phone}`
                    : 'Just a few details to set up your account'}
              </p>

              {/* STEP 1: MOBILE NUMBER */}
              {step === 'phone' && (
                <form onSubmit={handleSendOtp} className="mt-5 space-y-4">
                  <div className="flex items-center gap-2.5 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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
                    className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>{submitting ? 'Sending OTP...' : 'Send OTP'}</span>
                    <ArrowRight className="absolute right-5 h-4 w-4" strokeWidth={2.2} />
                  </button>

                  <p className="text-center text-[11.5px] text-[#6f4b4d]">
                    Existing users log in directly • New users register automatically
                  </p>
                </form>
              )}

              {/* STEP 2: OTP VERIFICATION */}
              {step === 'otp' && (
                <form onSubmit={handleVerifyOtp} className="mt-5 space-y-4">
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

                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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
                    className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <span>
                      {submitting ? 'Verifying...' : 'Verify OTP & Continue'}
                    </span>
                    <ArrowRight className="absolute right-5 h-4 w-4" strokeWidth={2.2} />
                  </button>
                </form>
              )}

              {/* STEP 3: COMPLETE PROFILE SETUP */}
              {step === 'profile' && (
                <form onSubmit={handleSaveProfile} className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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

                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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

                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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

                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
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
                      className="rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2 text-[13px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                    />
                    <input
                      type="text"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="PIN Code"
                      aria-label="PIN Code"
                      className="rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2 text-[13px] text-[#3a1216] placeholder:text-[#7f6062] focus:border-[#680912] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    <span>
                      {submitting ? 'Saving Profile...' : 'Save Profile & Continue'}
                    </span>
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
      </div>
    </section>
  )
}
