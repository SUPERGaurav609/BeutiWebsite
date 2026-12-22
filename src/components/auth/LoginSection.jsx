'use client'

import { customerAuthApi } from '@/lib/api'
import { saveCustomerSession } from '@/lib/customerAuth'
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react'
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

export default function LoginSection({ initialMode = 'login', onAuthSuccess }) {
  const router = useRouter()
  const [mode, setMode] = useState(initialMode)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const isRegister = mode === 'register'

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setStatusMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim() || submitting) return

    if (isRegister) {
      if (!fullName.trim()) {
        setStatusMessage('Please enter your full name.')
        return
      }
      if (password.length < 6) {
        setStatusMessage('Password must be at least 6 characters.')
        return
      }
      if (password !== confirmPassword) {
        setStatusMessage('Passwords do not match.')
        return
      }
    }

    setSubmitting(true)
    setStatusMessage('')

    try {
      const res = isRegister
        ? await customerAuthApi.register({
            name: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
          })
        : await customerAuthApi.login({
            email: email.trim(),
            password,
          })

      const customer = res?.data?.customer
      const token = res?.data?.token

      if (!customer || !token) {
        throw new Error('Unexpected response from server.')
      }

      saveCustomerSession(customer, token)

      if (onAuthSuccess) {
        onAuthSuccess(customer, token)
      } else {
        router.push('/account')
      }
    } catch (err) {
      setStatusMessage(err?.message || 'Authentication failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="relative flex min-h-[600px] w-full items-start overflow-hidden bg-[#f8e7d6] pb-12 pt-8 lg:min-h-[650px] lg:pb-14 lg:pt-10">
      {/* Background Silk & Products Artwork */}
      <img
        src="/images/login.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left-bottom"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Side: Placed in the open upper-center silk space away from bottles */}
          <div className="mx-auto max-w-[400px] text-center lg:col-span-6 lg:ml-[22%] lg:pt-4">
            <h1
              className="text-[48px] font-normal leading-none tracking-normal text-[#680912] sm:text-[58px]"
              style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
            >
              {isRegister ? 'Join Outline Belle' : 'Welcome Back'}
            </h1>
            <p className="mt-1.5 font-sans text-[16px] font-medium tracking-tight text-[#3b1518] sm:text-[19px]">
              {isRegister ? 'Begin Your Luxury Beauty Ritual' : 'Beauty Never Takes a Break'}
            </p>

            {/* Diamond Divider */}
            <div className="my-2.5 flex items-center justify-center gap-2.5" aria-hidden="true">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#b8864b]" />
              <span className="h-2 w-2 rotate-45 bg-[#680912]" />
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#b8864b]" />
            </div>

            <p className="text-[13.5px] font-normal leading-relaxed text-[#431d1f] sm:text-[14.5px]">
              {isRegister ? (
                <>
                  Create your account for exclusive
                  <br />
                  offers, early launches &amp; skincare rewards.
                </>
              ) : (
                <>
                  Log in to your account and continue
                  <br />
                  your journey with Outline Belle.
                </>
              )}
            </p>
          </div>

          {/* Right Side: Luxury Auth Card */}
          <div className="flex justify-center pt-4 lg:col-span-6 lg:justify-end lg:pr-[4%] lg:pt-2">
            <div className="relative w-full max-w-[430px] rounded-[24px] border border-[#e7cbb0] bg-[#fff9f2]/92 px-7 pb-7 pt-9 shadow-[0_20px_50px_rgba(94,7,16,0.12)] backdrop-blur-xs sm:px-9">
              {/* Top Circular Emblem */}
              <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#f2d6b3] bg-[#680912] shadow-md">
                <FaceEmblemGold />
              </div>

              {/* Subtle Top Diamond Flourishes */}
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
                {isRegister ? 'Register' : 'Login'}
              </h2>
              <p className="mt-1 text-center text-[13px] text-[#5c3c3e]">
                {isRegister
                  ? 'Create your account to explore luxury beauty'
                  : 'Enter your credentials to access your account'}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                {isRegister && (
                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
                    <User className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      aria-label="Full Name"
                      className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                    />
                  </div>
                )}

                {/* Email Field */}
                <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
                  <Mail className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    aria-label="Email Address"
                    className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                  />
                </div>

                {isRegister && (
                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
                    <Phone className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      aria-label="Phone Number"
                      className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                    />
                  </div>
                )}

                {/* Password Field */}
                <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
                  <Lock className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    aria-label="Password"
                    className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="cursor-pointer text-[#5e3838] transition hover:text-[#680912]"
                  >
                    {showPassword ? (
                      <Eye className="h-4 w-4" strokeWidth={1.9} />
                    ) : (
                      <EyeOff className="h-4 w-4" strokeWidth={1.9} />
                    )}
                  </button>
                </div>

                {isRegister && (
                  <div className="flex items-center gap-3 rounded-full border border-[#ead9c8] bg-[#f5ebe0]/85 px-4 py-2.5 focus-within:border-[#680912]">
                    <Lock className="h-4 w-4 shrink-0 text-[#5e3838]" strokeWidth={1.9} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      aria-label="Confirm Password"
                      className="w-full bg-transparent text-[13.5px] text-[#3a1216] placeholder:text-[#7f6062] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                      className="cursor-pointer text-[#5e3838] transition hover:text-[#680912]"
                    >
                      {showConfirmPassword ? (
                        <Eye className="h-4 w-4" strokeWidth={1.9} />
                      ) : (
                        <EyeOff className="h-4 w-4" strokeWidth={1.9} />
                      )}
                    </button>
                  </div>
                )}

                {!isRegister && (
                  <div className="flex items-center justify-between px-1 text-[12.5px]">
                    <label className="flex cursor-pointer items-center gap-2 text-[#4c2b2d]">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-[#cfa98a] accent-[#680912]"
                      />
                      <span>Remember Me</span>
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        setStatusMessage('Password reset UI will connect with backend.')
                      }
                      className="cursor-pointer font-semibold text-[#680912] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="relative flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_rgba(94,7,16,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <span>
                    {submitting
                      ? isRegister
                        ? 'Creating Account...'
                        : 'Logging In...'
                      : isRegister
                        ? 'Register'
                        : 'Login'}
                  </span>
                  <ArrowRight className="absolute right-5 h-4 w-4" strokeWidth={2.2} />
                </button>

                {statusMessage && (
                  <p className="text-center text-[12.5px] font-medium text-[#680912]">
                    {statusMessage}
                  </p>
                )}

                {/* OR Divider */}
                <div className="flex items-center gap-3 pt-1">
                  <span className="h-px flex-1 bg-[#e5d2bf]" />
                  <span className="text-[11.5px] font-medium uppercase tracking-wider text-[#6f4b4d]">
                    OR
                  </span>
                  <span className="h-px flex-1 bg-[#e5d2bf]" />
                </div>

                {/* Toggle Login / Register */}
                <p className="text-center text-[13px] text-[#4c2b2d]">
                  {isRegister ? 'Already have an account? ' : "Don't have an account? "}
                  <button
                    type="button"
                    onClick={() => switchMode(isRegister ? 'login' : 'register')}
                    className="cursor-pointer font-semibold text-[#680912] hover:underline"
                  >
                    {isRegister ? 'Login' : 'Register'}
                  </button>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
