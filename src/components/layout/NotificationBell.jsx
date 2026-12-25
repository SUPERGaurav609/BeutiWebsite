'use client'

import { openAuthModal } from '@/components/auth/AuthModal'
import { customerAuthApi, resolveMediaUrl } from '@/lib/api'
import { getCustomerToken, subscribeCustomerAuth } from '@/lib/customerAuth'
import { subscribeForegroundFcm, syncWebFcmToken } from '@/lib/fcmWeb'
import {
  Bell,
  CheckCheck,
  Package,
  Sparkles,
  Tag,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

export const REFRESH_NOTIFICATIONS_EVENT = 'outline-belle-refresh-notifications'

export function triggerWebsiteNotificationRefresh() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(REFRESH_NOTIFICATIONS_EVENT))
  }
}

function formatRelativeTime(dateInput) {
  if (!dateInput) return 'Just now'
  const date = new Date(dateInput)
  if (Number.isNaN(date.getTime())) return 'Just now'
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000)
  if (diffSec < 60) return 'Just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr}h ago`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return `${diffDay}d ago`
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function TypeIcon({ type }) {
  if (type === 'order') {
    return <Package className="h-4 w-4 text-[#7c0a16]" />
  }
  if (type === 'offer' || type === 'promo') {
    return <Tag className="h-4 w-4 text-[#7c0a16]" />
  }
  return <Sparkles className="h-4 w-4 text-[#7c0a16]" />
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [browserPermission, setBrowserPermission] = useState('default')

  const dropdownRef = useRef(null)
  const lastSeenTopIdRef = useRef(null)
  const initialLoadDoneRef = useRef(false)

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setBrowserPermission(window.Notification.permission)
    }
  }, [])

  const showLiveAlert = useCallback((item) => {
    setToast(item)
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      window.Notification.permission === 'granted'
    ) {
      try {
        new window.Notification(item.title, {
          body: item.body,
          icon: '/images/logo.png',
        })
      } catch {
        // Ignore browser notification errors
      }
    }
  }, [])

  const fetchNotifications = useCallback(
    async ({ announceNew = true } = {}) => {
      const token = getCustomerToken()
      if (!token) {
        setNotifications([])
        setUnreadCount(0)
        lastSeenTopIdRef.current = null
        initialLoadDoneRef.current = false
        return
      }

      try {
        const res = await customerAuthApi.getNotifications(token)
        const list = res?.data?.notifications || []
        const unread = Number(res?.data?.unreadCount || 0)

        setNotifications(list)
        setUnreadCount(unread)

        const newest = list[0]
        if (newest?.id) {
          if (
            announceNew &&
            initialLoadDoneRef.current &&
            lastSeenTopIdRef.current &&
            newest.id !== lastSeenTopIdRef.current &&
            newest.isRead === false
          ) {
            showLiveAlert(newest)
          }
          lastSeenTopIdRef.current = newest.id
        }
        initialLoadDoneRef.current = true
      } catch {
        // Ignore transient network errors
      }
    },
    [showLiveAlert]
  )

  useEffect(() => {
    fetchNotifications({ announceNew: false })
    syncWebFcmToken()

    let unsubscribeFcm = () => {}
    subscribeForegroundFcm((payload) => {
      const title = payload?.notification?.title || payload?.data?.title
      const body = payload?.notification?.body || payload?.data?.body
      if (title) {
        showLiveAlert({
          title,
          body: body || '',
          imageUrl:
            payload?.notification?.image || payload?.data?.imageUrl || '',
        })
      }
      fetchNotifications({ announceNew: false })
    }).then((unsub) => {
      unsubscribeFcm = unsub
    })

    const unsubscribeAuth = subscribeCustomerAuth(() => {
      initialLoadDoneRef.current = false
      lastSeenTopIdRef.current = null
      fetchNotifications({ announceNew: false })
      syncWebFcmToken()
    })

    const handleRefresh = () => {
      fetchNotifications({ announceNew: true })
    }
    window.addEventListener(REFRESH_NOTIFICATIONS_EVENT, handleRefresh)

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchNotifications({ announceNew: true })
      }
    }, 25000)

    return () => {
      unsubscribeFcm()
      unsubscribeAuth()
      window.removeEventListener(REFRESH_NOTIFICATIONS_EVENT, handleRefresh)
      clearInterval(interval)
    }
  }, [fetchNotifications, showLiveAlert])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 6000)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!open) return
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [open])

  const handleToggle = async () => {
    const token = getCustomerToken()
    if (!token) {
      openAuthModal('Login or register to view your live order & offer notifications')
      return
    }
    const nextOpen = !open
    setOpen(nextOpen)
    if (nextOpen) {
      setLoading(true)
      await fetchNotifications({ announceNew: false })
      setLoading(false)
    }
  }

  const handleEnableBrowserAlerts = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return
    const perm = await window.Notification.requestPermission()
    setBrowserPermission(perm)
    if (perm === 'granted') {
      await syncWebFcmToken()
    }
  }

  const handleMarkRead = async (item) => {
    if (item.isRead) return
    const token = getCustomerToken()
    if (!token) return
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    )
    setUnreadCount((prev) => Math.max(0, prev - 1))
    try {
      await customerAuthApi.markNotificationRead(item.id, token)
    } catch {
      // Ignore
    }
  }

  const handleMarkAllRead = async () => {
    const token = getCustomerToken()
    if (!token) return
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
    setUnreadCount(0)
    try {
      await customerAuthApi.markAllNotificationsRead(token)
    } catch {
      // Ignore
    }
  }

  return (
    <>
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={handleToggle}
          aria-label="Notifications"
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#7c0a16] transition hover:bg-[#f4e8dc]"
        >
          <Bell className="h-5 w-5" strokeWidth={1.75} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7c0a16] px-1 text-[10px] font-bold text-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>

        {open && (
          <div className="absolute right-0 top-12 z-50 w-[340px] overflow-hidden rounded-2xl border border-[#eadfd5] bg-white shadow-2xl sm:w-[390px]">
            <div className="flex items-center justify-between border-b border-[#f0e4d8] bg-[#fdf6ef] px-4 py-3">
              <div>
                <h3 className="text-sm font-bold text-[#3f1417]">
                  Notifications
                </h3>
                <p className="text-[11px] text-[#7a5456]">
                  Live order updates & exclusive offers
                </p>
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#7c0a16]/10 px-2.5 py-1 text-[11px] font-semibold text-[#7c0a16] transition hover:bg-[#7c0a16]/20"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>

            {browserPermission === 'default' && (
              <div className="flex items-center justify-between border-b border-[#f0e4d8] bg-[#fff9f3] px-4 py-2 text-[11px] text-[#5e3a3c]">
                <span>Get instant desktop alerts for orders?</span>
                <button
                  type="button"
                  onClick={handleEnableBrowserAlerts}
                  className="cursor-pointer font-bold text-[#7c0a16] underline"
                >
                  Enable
                </button>
              </div>
            )}

            <div className="max-h-[380px] overflow-y-auto divide-y divide-[#f5ebe1]">
              {loading ? (
                <div className="py-10 text-center text-xs text-[#7a5456]">
                  Loading notifications...
                </div>
              ) : notifications.length === 0 ? (
                <div className="py-10 text-center">
                  <Bell className="mx-auto mb-2 h-7 w-7 text-[#c9b1a3]" />
                  <p className="text-xs font-medium text-[#7a5456]">
                    No notifications yet
                  </p>
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleMarkRead(item)}
                    className={`cursor-pointer px-4 py-3 transition hover:bg-[#fdf8f3] ${
                      !item.isRead ? 'bg-[#fff8f2]' : 'bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#f7e7da]">
                        <TypeIcon type={item.type} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-[#3f1417]">
                            {item.title}
                          </p>
                          {!item.isRead && (
                            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#7c0a16]" />
                          )}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#6b5250]">
                          {item.body}
                        </p>
                        {item.imageUrl && (
                          <img
                            src={resolveMediaUrl(item.imageUrl)}
                            alt={item.title}
                            className="mt-2 h-28 w-full rounded-xl border border-[#eadfd5] object-cover"
                          />
                        )}
                        <p className="mt-1.5 text-[10.5px] font-medium text-[#9b827d]">
                          {formatRelativeTime(item.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Live Toast Popup */}
      {toast && (
        <div className="fixed right-4 bottom-5 z-50 w-[330px] overflow-hidden rounded-2xl border border-[#d9ad87] bg-white shadow-2xl">
          {toast.imageUrl && (
            <img
              src={resolveMediaUrl(toast.imageUrl)}
              alt={toast.title}
              className="h-32 w-full object-cover"
            />
          )}
          <div className="flex items-start gap-3 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7c0a16] text-white">
              <Bell className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#3f1417]">{toast.title}</p>
              <p className="mt-0.5 line-clamp-2 text-[11.5px] text-[#6b5250]">
                {toast.body}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#8c7b74] hover:bg-[#f4e8dc]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
