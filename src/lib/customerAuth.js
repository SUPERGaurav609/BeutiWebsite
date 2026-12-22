const USER_STORAGE_KEY = 'outline_belle_customer'
const TOKEN_STORAGE_KEY = 'outline_belle_customer_token'
const AUTH_EVENT = 'outline-belle-customer-auth-change'

export function subscribeCustomerAuth(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(AUTH_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(AUTH_EVENT, callback)
  }
}

export function getCustomerSnapshot() {
  try {
    return localStorage.getItem(USER_STORAGE_KEY)
  } catch {
    return null
  }
}

export function getParsedCustomer() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function getCustomerServerSnapshot() {
  return null
}

export function getCustomerToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function saveCustomerSession(customer, token) {
  try {
    if (customer) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(customer))
    }
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    }
    window.dispatchEvent(new Event(AUTH_EVENT))
  } catch {
    // Ignore storage write errors
  }
}

export function updateStoredCustomer(customer) {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(customer))
    window.dispatchEvent(new Event(AUTH_EVENT))
  } catch {
    // Ignore storage write errors
  }
}

export function updateStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token)
    }
  } catch {
    // Ignore storage write errors
  }
}

export function clearCustomerSession() {
  try {
    localStorage.removeItem(USER_STORAGE_KEY)
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    window.dispatchEvent(new Event(AUTH_EVENT))
  } catch {
    // Ignore storage remove errors
  }
}
