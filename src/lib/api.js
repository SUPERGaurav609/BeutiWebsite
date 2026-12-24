const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(
  /\/+$/,
  ''
)
const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '')

export function resolveMediaUrl(src) {
  if (!src) return '/images/products/cat6.png'
  if (/^(https?:\/\/|data:)/i.test(src)) return src
  if (src.startsWith('/images/')) return src
  const normalized = src.startsWith('/') ? src : `/${src}`
  return BACKEND_ORIGIN ? `${BACKEND_ORIGIN}${normalized}` : normalized
}

export async function apiRequest(endpoint, { method = 'GET', body, token } = {}) {
  if (!API_BASE_URL) {
    throw new Error('API base URL is not configured in environment variables.')
  }

  const headers = {
    'Content-Type': 'application/json',
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })

  const payload = await res.json().catch(() => null)

  if (!res.ok || payload?.success === false) {
    const err = new Error(payload?.message || 'Request failed. Please try again.')
    err.status = res.status
    throw err
  }

  return payload
}

export const customerAuthApi = {
  register: (data) =>
    apiRequest('/auth/register', { method: 'POST', body: data }),
  login: (data) =>
    apiRequest('/auth/login', { method: 'POST', body: data }),
  sendOtp: (data) =>
    apiRequest('/auth/otp/send', { method: 'POST', body: data }),
  verifyOtp: (data) =>
    apiRequest('/auth/otp/verify', { method: 'POST', body: data }),
  getProfile: (token) =>
    apiRequest('/auth/profile', { method: 'GET', token }),
  updateProfile: (data, token) =>
    apiRequest('/auth/profile', { method: 'PUT', body: data, token }),
  changePassword: (data, token) =>
    apiRequest('/auth/change-password', { method: 'PUT', body: data, token }),
  getOrders: (token) =>
    apiRequest('/auth/orders', { method: 'GET', token }),
  createRazorpayOrder: (data, token) =>
    apiRequest('/auth/razorpay/order', { method: 'POST', body: data, token }),
  placeOrder: (data, token) =>
    apiRequest('/auth/orders', { method: 'POST', body: data, token }),
  requestOrderAction: (orderNumber, data, token) =>
    apiRequest(`/auth/orders/${encodeURIComponent(orderNumber)}/request`, {
      method: 'POST',
      body: data,
      token,
    }),
  addAddress: (data, token) =>
    apiRequest('/auth/addresses', { method: 'POST', body: data, token }),
  updateAddress: (addressId, data, token) =>
    apiRequest(`/auth/addresses/${addressId}`, { method: 'PUT', body: data, token }),
  deleteAddress: (addressId, token) =>
    apiRequest(`/auth/addresses/${addressId}`, { method: 'DELETE', token }),
  setDefaultAddress: (addressId, token) =>
    apiRequest(`/auth/addresses/${addressId}/default`, { method: 'PUT', token }),
  getNotifications: (token) =>
    apiRequest('/auth/notifications', { method: 'GET', token }),
  markNotificationRead: (id, token) =>
    apiRequest(`/auth/notifications/${id}/read`, { method: 'PATCH', token }),
  markAllNotificationsRead: (token) =>
    apiRequest('/auth/notifications/read-all', { method: 'PATCH', token }),
  registerFcmToken: (data, token) =>
    apiRequest('/auth/notifications/token', { method: 'POST', body: data, token }),
  removeFcmToken: (data, token) =>
    apiRequest('/auth/notifications/token', { method: 'DELETE', body: data, token }),
  registerWebPush: (data, token) =>
    apiRequest('/auth/notifications/webpush/subscribe', {
      method: 'POST',
      body: data,
      token,
    }),
  addWishlistItem: (data, token) =>
    apiRequest('/auth/wishlist', { method: 'POST', body: data, token }),
  removeWishlistItem: (productId, token) =>
    apiRequest(`/auth/wishlist/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
      token,
    }),
}

const storeMemoryCache = new Map()
const storeInflight = new Map()
const CLIENT_CACHE_TTL_MS = 60 * 1000

async function cachedStoreGet(endpoint) {
  const now = Date.now()
  const hit = storeMemoryCache.get(endpoint)
  if (hit && now < hit.expiresAt) {
    return hit.payload
  }
  if (storeInflight.has(endpoint)) {
    return storeInflight.get(endpoint)
  }
  const promise = apiRequest(endpoint, { method: 'GET' })
    .then((payload) => {
      storeMemoryCache.set(endpoint, {
        payload,
        expiresAt: Date.now() + CLIENT_CACHE_TTL_MS,
      })
      storeInflight.delete(endpoint)
      return payload
    })
    .catch((err) => {
      storeInflight.delete(endpoint)
      throw err
    })
  storeInflight.set(endpoint, promise)
  return promise
}

export const storeApi = {
  getCategories: () => cachedStoreGet('/store/categories'),
  getProducts: (options) => {
    const params = new URLSearchParams()
    if (typeof options === 'string') {
      if (options && options !== 'all') params.set('category', options)
    } else if (options && typeof options === 'object') {
      if (options.category && options.category !== 'all') {
        params.set('category', options.category)
      }
      if (options.bestSeller) {
        params.set('bestSeller', 'true')
      }
      if (options.limit) {
        params.set('limit', String(options.limit))
      }
    }
    const qs = params.toString()
    return cachedStoreGet(`/store/products${qs ? `?${qs}` : ''}`)
  },
  getProductById: (id) =>
    cachedStoreGet(`/store/products/${encodeURIComponent(id)}`),
  getOffers: () => cachedStoreGet('/store/offers'),
  getCoupons: () => apiRequest('/store/coupons', { method: 'GET' }),
  validateCoupon: (code, subtotal) =>
    apiRequest('/store/coupons/validate', {
      method: 'POST',
      body: { code, subtotal },
    }),
  trackOrder: (orderId, contact = '') => {
    const params = new URLSearchParams({ orderId: String(orderId || '') })
    if (contact && String(contact).trim()) {
      params.set('contact', String(contact).trim())
    }
    return apiRequest(`/store/orders/track?${params.toString()}`, { method: 'GET' })
  },
  submitEnquiry: (data) =>
    apiRequest('/store/enquiries', { method: 'POST', body: data }),
}
