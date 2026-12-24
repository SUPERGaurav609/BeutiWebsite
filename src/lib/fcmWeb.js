'use client'

import { customerAuthApi } from '@/lib/api'
import { getCustomerToken } from '@/lib/customerAuth'
import { getApps, initializeApp } from 'firebase/app'
import { getMessaging, getToken, isSupported, onMessage } from 'firebase/messaging'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
}

const FIREBASE_VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY || ''
const WEB_PUSH_PUBLIC_KEY = process.env.NEXT_PUBLIC_WEB_PUSH_PUBLIC_KEY || ''

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export function isWebFcmConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.messagingSenderId &&
      firebaseConfig.appId &&
      FIREBASE_VAPID_KEY
  )
}

async function getMessagingInstance() {
  if (typeof window === 'undefined' || !isWebFcmConfigured()) return null
  const supported = await isSupported().catch(() => false)
  if (!supported) return null
  const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig)
  return getMessaging(app)
}

async function syncStandardWebPush(authToken) {
  if (
    typeof window === 'undefined' ||
    !WEB_PUSH_PUBLIC_KEY ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window)
  ) {
    return null
  }
  try {
    const registration = await navigator.serviceWorker.register('/sw-push.js')
    await navigator.serviceWorker.ready
    let subscription = await registration.pushManager.getSubscription()
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(WEB_PUSH_PUBLIC_KEY),
      })
    }
    const subJson = subscription.toJSON()
    if (subJson?.endpoint && subJson?.keys?.p256dh && subJson?.keys?.auth) {
      await customerAuthApi.registerWebPush(
        {
          endpoint: subJson.endpoint,
          keys: { p256dh: subJson.keys.p256dh, auth: subJson.keys.auth },
        },
        authToken
      )
      return subJson.endpoint
    }
  } catch {
    // Ignore if browser blocks push or SW registration fails
  }
  return null
}

export async function syncWebFcmToken() {
  try {
    const authToken = getCustomerToken()
    if (!authToken) return null
    if (!('Notification' in window) || window.Notification.permission !== 'granted') {
      return null
    }

    // Always subscribe via standard Web Push (works without Firebase Web App ID / Console setup)
    await syncStandardWebPush(authToken)

    // Optionally also register Firebase Web FCM if APP_ID + VAPID_KEY are configured
    if (!isWebFcmConfigured()) return null
    const messaging = await getMessagingInstance()
    if (!messaging) return null

    let swRegistration = undefined
    if ('serviceWorker' in navigator) {
      const swParams = new URLSearchParams(firebaseConfig).toString()
      swRegistration = await navigator.serviceWorker.register(
        `/firebase-messaging-sw.js?${swParams}`
      )
    }

    const fcmToken = await getToken(messaging, {
      vapidKey: FIREBASE_VAPID_KEY,
      ...(swRegistration ? { serviceWorkerRegistration: swRegistration } : {}),
    })

    if (fcmToken) {
      await customerAuthApi.registerFcmToken(
        { token: fcmToken, platform: 'web' },
        authToken
      )
      return fcmToken
    }
  } catch {
    // Graceful fallback
  }
  return null
}

export async function subscribeForegroundFcm(onPayload) {
  const cleanups = []

  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    try {
      const channel = new BroadcastChannel('outline-belle-push')
      channel.onmessage = (event) => {
        if (event?.data?.title) {
          onPayload?.({ notification: event.data, data: event.data })
        }
      }
      cleanups.push(() => channel.close())
    } catch {
      // Ignore
    }
  }

  try {
    const messaging = await getMessagingInstance()
    if (messaging) {
      const unsub = onMessage(messaging, (payload) => {
        onPayload?.(payload)
      })
      cleanups.push(unsub)
    }
  } catch {
    // Ignore
  }

  return () => {
    cleanups.forEach((fn) => {
      try {
        fn()
      } catch {}
    })
  }
}
