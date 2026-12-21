'use client'

import LoginSection from '@/components/auth/LoginSection'
import { useSyncExternalStore } from 'react'
import ProfileDashboard from './ProfileDashboard'

const STORAGE_KEY = 'outline_belle_user'
const AUTH_EVENT = 'outline-belle-auth-change'

function subscribe(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(AUTH_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(AUTH_EVENT, callback)
  }
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function getServerSnapshot() {
  return null
}

export default function AccountPortal() {
  const rawUser = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  let user = null
  if (rawUser) {
    try {
      user = JSON.parse(rawUser)
    } catch {
      user = null
    }
  }

  const handleAuthSuccess = (userData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      window.dispatchEvent(new Event(AUTH_EVENT))
    } catch {
      // Ignore storage write errors
    }
  }

  const handleUpdateUser = (updated) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      window.dispatchEvent(new Event(AUTH_EVENT))
    } catch {
      // Ignore storage write errors
    }
  }

  const handleLogout = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      window.dispatchEvent(new Event(AUTH_EVENT))
    } catch {
      // Ignore storage remove errors
    }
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
