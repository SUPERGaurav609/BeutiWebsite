/* eslint-disable no-undef */
self.addEventListener('push', (event) => {
  let payload = {}
  try {
    payload = event.data ? event.data.json() : {}
  } catch {
    payload = { title: 'Outline Belle', body: event.data?.text() || '' }
  }

  const title = payload.title || 'Outline Belle'
  const body = payload.body || ''
  const image = payload.imageUrl || undefined

  try {
    const channel = new BroadcastChannel('outline-belle-push')
    channel.postMessage({ title, body, type: payload.type || 'system', imageUrl: image || '' })
    channel.close()
  } catch {
    // Ignore BroadcastChannel unavailability
  }

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/images/logo.png',
      badge: '/images/logo.png',
      ...(image ? { image } : {}),
      data: payload.data || {},
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const targetUrl = event.notification?.data?.url || '/account'
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.focus()
          return
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl)
      }
    })
  )
})
