'use client'

import { openAuthModal } from '@/components/auth/AuthModal'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function RegisterPage() {
  const router = useRouter()

  useEffect(() => {
    openAuthModal('Login or register with your mobile number')
    router.replace('/')
  }, [router])

  return null
}
