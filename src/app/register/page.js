import LoginSection from '@/components/auth/LoginSection'

export const metadata = {
  title: 'Register | Outline Belle',
  description: 'Create your Outline Belle account.',
}

export default function RegisterPage() {
  return (
    <main className="bg-[#fdf6ef]">
      <LoginSection initialMode="register" />
    </main>
  )
}
