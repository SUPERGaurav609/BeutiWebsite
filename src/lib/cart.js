'use client'

import { openAuthModal } from '@/components/auth/AuthModal'
import { useMemo, useSyncExternalStore } from 'react'
import { getCustomerToken } from './customerAuth'

const CART_STORAGE_KEY = 'outline_belle_cart'
const COUPON_STORAGE_KEY = 'outline_belle_cart_coupon'
const CART_EVENT = 'outline-belle-cart-updated'
const memoryImageMap = new Map()

function emitCartChange() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CART_EVENT))
  }
}

export function getCartItems() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []
    return parsed.map((item) => ({
      ...item,
      image: item.image || memoryImageMap.get(String(item.id)) || '/images/products/cat1.png',
    }))
  } catch {
    return []
  }
}

function toStorageSafeItems(items) {
  return items.map((item) => {
    const img = item.image || ''
    if (img.startsWith('data:')) {
      memoryImageMap.set(String(item.id), img)
      return { ...item, image: '' }
    }
    return item
  })
}

function saveCartItems(items) {
  if (typeof window === 'undefined') return
  const safeItems = toStorageSafeItems(items)
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(safeItems))
  } catch {
    // Fallback: ensure no large strings remain and retry
    const minimal = safeItems.map((i) => ({ ...i, image: '' }))
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(minimal))
    } catch {
      // Ignore if browser storage is completely blocked/full
    }
  }
  emitCartChange()
}

export function getSavedCoupon() {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(COUPON_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setSavedCoupon(coupon) {
  if (typeof window === 'undefined') return
  if (coupon) {
    localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon))
  } else {
    localStorage.removeItem(COUPON_STORAGE_KEY)
  }
  emitCartChange()
}

export function normalizeCartProduct(product) {
  const id = String(product._id || product.productId || product.id || '')
  const image =
    product.image ||
    (Array.isArray(product.images) && product.images[0]) ||
    '/images/products/cat1.png'
  const category =
    typeof product.category === 'object'
      ? product.category?.name || 'Skincare'
      : product.category || product.categoryName || 'Skincare'
  const size = product.size || product.netQuantity || 'Standard'
  const price = Number(product.price) || 0
  const originalPrice = Number(product.mrp || product.originalPrice) || price
  const stock =
    typeof product.stock === 'number' ? Math.max(0, product.stock) : 99
  const shippingType = product.shippingType === 'paid' ? 'paid' : 'free'
  const shippingCharge =
    shippingType === 'paid' ? Math.max(0, Number(product.shippingCharge) || 0) : 0

  return {
    id,
    productId: id,
    name: product.name || 'Outline Belle Product',
    category,
    size,
    price,
    originalPrice,
    image,
    stock,
    shippingType,
    shippingCharge,
  }
}

export function addToCart(product, qty = 1) {
  if (!getCustomerToken()) {
    openAuthModal('Please login or register to add items to your cart')
    return {
      ok: false,
      requiresAuth: true,
      message: 'Please login to add items to your cart.',
    }
  }
  const normalized = normalizeCartProduct(product)
  if (!normalized.id) {
    return { ok: false, message: 'Invalid product' }
  }
  if (normalized.stock <= 0) {
    return { ok: false, message: `"${normalized.name}" is currently out of stock.` }
  }

  const items = getCartItems()
  const existingIndex = items.findIndex((item) => item.id === normalized.id)
  const addQty = Math.max(1, Math.floor(Number(qty) || 1))

  if (existingIndex >= 0) {
    const existing = items[existingIndex]
    const maxStock = normalized.stock || existing.stock || 99
    const nextQty = Math.min(maxStock, existing.qty + addQty)
    const updated = [...items]
    updated[existingIndex] = {
      ...existing,
      ...normalized,
      qty: nextQty,
    }
    saveCartItems(updated)
    return {
      ok: true,
      capped: existing.qty + addQty > maxStock,
      maxStock,
      qty: nextQty,
    }
  }

  const initialQty = Math.min(normalized.stock, addQty)
  saveCartItems([...items, { ...normalized, qty: initialQty }])
  return { ok: true, capped: addQty > normalized.stock, maxStock: normalized.stock, qty: initialQty }
}

export function updateCartQty(productId, nextQty) {
  const items = getCartItems()
  const id = String(productId)
  const updated = items.map((item) => {
    if (item.id !== id) return item
    const maxStock = typeof item.stock === 'number' ? item.stock : 99
    const clamped = Math.max(1, Math.min(maxStock, Math.floor(Number(nextQty) || 1)))
    return { ...item, qty: clamped }
  })
  saveCartItems(updated)
}

export function removeFromCart(productId) {
  const id = String(productId)
  const items = getCartItems().filter((item) => item.id !== id)
  saveCartItems(items)
}

export function clearCart() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(CART_STORAGE_KEY)
  localStorage.removeItem(COUPON_STORAGE_KEY)
  emitCartChange()
}

const EMPTY_ARRAY = []
const SERVER_SNAPSHOT = JSON.stringify({ items: [], coupon: null })

function getCartStoreSnapshot() {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT
  const itemsRaw = localStorage.getItem(CART_STORAGE_KEY) || '[]'
  const couponRaw = localStorage.getItem(COUPON_STORAGE_KEY) || 'null'
  return `${itemsRaw}|${couponRaw}`
}

function subscribeCartStore(callback) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(CART_EVENT, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(CART_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

export function useCart() {
  const rawSnapshot = useSyncExternalStore(
    subscribeCartStore,
    getCartStoreSnapshot,
    () => SERVER_SNAPSHOT
  )

  const hydrated = rawSnapshot !== SERVER_SNAPSHOT

  const { items, appliedCoupon } = useMemo(() => {
    if (!hydrated || !rawSnapshot) {
      return { items: EMPTY_ARRAY, appliedCoupon: null }
    }
    return {
      items: getCartItems(),
      appliedCoupon: getSavedCoupon(),
    }
  }, [hydrated, rawSnapshot])

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.qty) || 0), 0),
    [items]
  )

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0), 0),
    [items]
  )

  const mrpTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + (Number(item.originalPrice) || Number(item.price) || 0) * (Number(item.qty) || 0),
        0
      ),
    [items]
  )

  const shippingTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum +
          (item.shippingType === 'paid' && Number(item.shippingCharge) > 0
            ? Number(item.shippingCharge)
            : 0),
        0
      ),
    [items]
  )

  return {
    items,
    hydrated,
    totalCount,
    subtotal,
    mrpTotal,
    shippingTotal,
    appliedCoupon,
    addItem: addToCart,
    updateQty: updateCartQty,
    removeItem: removeFromCart,
    clear: clearCart,
    setCoupon: setSavedCoupon,
  }
}
