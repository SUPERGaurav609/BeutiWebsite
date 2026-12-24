'use client'

import { openAuthModal } from '@/components/auth/AuthModal'
import { customerAuthApi } from './api'
import { getCustomerToken, getParsedCustomer, updateStoredCustomer } from './customerAuth'

const GUEST_WISHLIST_KEY = 'outline_belle_guest_wishlist'

export function getGuestWishlist() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(GUEST_WISHLIST_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveGuestWishlist(items) {
  if (typeof window === 'undefined') return
  const safeItems = (Array.isArray(items) ? items : []).map((item) =>
    item?.image && String(item.image).startsWith('data:')
      ? { ...item, image: '/images/products/cat1.png' }
      : item
  )
  try {
    localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify(safeItems))
  } catch {
    // Ignore storage quota errors
  }
}

export function normalizeWishlistItem(raw) {
  if (!raw) return null
  const id = String(raw.productId || raw._id || raw.id || '')
  if (!id) return null
  const price = Number(raw.price || 0)
  const originalPrice = Number(raw.originalPrice || raw.mrp || price)
  return {
    id,
    productId: id,
    name: raw.name || 'Outline Belle Product',
    category:
      typeof raw.category === 'object'
        ? raw.category?.name || 'Skincare'
        : raw.category || raw.categoryName || 'Skincare',
    size: raw.size || raw.netQuantity || 'Standard',
    badge: raw.badge || '',
    rating: Number(raw.rating || 4.8),
    reviews: raw.reviews || 'Verified Formula',
    price,
    originalPrice: originalPrice >= price ? originalPrice : price,
    image:
      raw.image ||
      (Array.isArray(raw.images) && raw.images[0]) ||
      '/images/products/cat1.png',
    stock: typeof raw.stock === 'number' ? raw.stock : 99,
  }
}

export async function toggleWishlistProduct(product) {
  const token = getCustomerToken()
  if (!token) {
    openAuthModal('Please login or register to save items to your wishlist')
    return { wishlisted: false, requiresAuth: true, items: [] }
  }

  const item = normalizeWishlistItem(product)
  if (!item) return { wishlisted: false, items: [] }

  if (token) {
    const cached = getParsedCustomer()
    const currentList = Array.isArray(cached?.wishlist) ? cached.wishlist : []
    const exists = currentList.some((w) => String(w.productId || w.id) === item.id)
    try {
      const res = exists
        ? await customerAuthApi.removeWishlistItem(item.id, token)
        : await customerAuthApi.addWishlistItem(
            {
              productId: item.id,
              name: item.name,
              size: item.size,
              price: item.price,
              originalPrice: item.originalPrice,
              image: item.image,
            },
            token
          )
      if (res?.data?.customer) {
        updateStoredCustomer(res.data.customer)
        const nextItems = (res.data.customer.wishlist || [])
          .map(normalizeWishlistItem)
          .filter(Boolean)
        return { wishlisted: !exists, items: nextItems }
      }
    } catch {
      // fallback to guest storage
    }
  }

  const current = getGuestWishlist()
  const exists = current.some((w) => String(w.productId || w.id) === item.id)
  const next = exists
    ? current.filter((w) => String(w.productId || w.id) !== item.id)
    : [item, ...current]
  saveGuestWishlist(next)
  return { wishlisted: !exists, items: next }
}
