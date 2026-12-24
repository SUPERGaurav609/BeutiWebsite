'use client'

import { openAuthModal } from '@/components/auth/AuthModal'
import { customerAuthApi } from '@/lib/api'
import {
  clearCustomerSession,
  getCustomerServerSnapshot,
  getCustomerSnapshot,
  getCustomerToken,
  subscribeCustomerAuth,
  updateStoredCustomer,
} from '@/lib/customerAuth'
import { Lock, Phone } from 'lucide-react'
import { useEffect, useSyncExternalStore } from 'react'
import ProfileDashboard from './ProfileDashboard'

export default function AccountPortal() {
  const rawUser = useSyncExternalStore(
    subscribeCustomerAuth,
    getCustomerSnapshot,
    getCustomerServerSnapshot
  )

  let user = null
  if (rawUser) {
    try {
      user = JSON.parse(rawUser)
    } catch {
      user = null
    }
  }

  useEffect(() => {
    const token = getCustomerToken()
    if (!token) return
    let active = true

    customerAuthApi
      .getProfile(token)
      .then((res) => {
        if (active && res?.data?.customer) {
          updateStoredCustomer(res.data.customer)
        }
      })
      .catch((err) => {
        if (active && (err?.status === 401 || err?.status === 403)) {
          clearCustomerSession()
        }
      })

    return () => {
      active = false
    }
  }, [rawUser])

  const handleUpdateUser = (updated) => {
    updateStoredCustomer(updated)
  }

  const handleLogout = () => {
    clearCustomerSession()
  }

  if (!user) {
    return (
      <main className="flex min-h-[520px] items-center justify-center bg-[#fdf6ef] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#e7cbb0] bg-[#fffaf4] p-8 text-center shadow-[0_16px_40px_rgba(94,7,16,0.08)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#680912] text-[#f7d894]">
            <Lock className="h-6 w-6" />
          </div>
          <h1
            className="mt-4 text-[38px] font-normal leading-none text-[#680912]"
            style={{ fontFamily: '"Great Vibes", "Playfair Display", serif' }}
          >
            My Account
          </h1>
          <p className="mt-2 text-sm text-[#5c3c3e]">
            Sign in or register with your mobile number &amp; OTP to manage your profile, saved addresses, and orders.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('Login or register to access your account')}
            className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a01222] via-[#7c0a16] to-[#52040c] py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
          >
            <Phone className="h-4 w-4" />
            <span>Login / Register with OTP</span>
          </button>
        </div>
      </main>
    )
  }

  return (
    <ProfileDashboard
      user={user}
      onUpdateUser={handleUpdateUser}
      onLogout={handleLogout}
    />
  )
}
