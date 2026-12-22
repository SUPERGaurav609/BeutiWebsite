'use client'

import LoginSection from '@/components/auth/LoginSection'
import { customerAuthApi } from '@/lib/api'
import {
  clearCustomerSession,
  getCustomerServerSnapshot,
  getCustomerSnapshot,
  getCustomerToken,
  saveCustomerSession,
  subscribeCustomerAuth,
  updateStoredCustomer,
} from '@/lib/customerAuth'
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

  const handleAuthSuccess = (customerData, token) => {
    saveCustomerSession(customerData, token)
  }

  const handleUpdateUser = (updated) => {
    updateStoredCustomer(updated)
  }

  const handleLogout = () => {
    clearCustomerSession()
  }

  if (!user) {
    return (
      <main className="bg-[#fdf6ef]">
        <LoginSection initialMode="login" onAuthSuccess={handleAuthSuccess} />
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
