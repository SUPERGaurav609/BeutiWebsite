import LoginSection from '@/components/auth/LoginSection'

export const metadata = {
  title: 'Login | Outline Belle',
  description: 'Log in to your Outline Belle account.',
}

export default function LoginPage() {
  return (
    <main className="bg-[#fdf6ef]">
      <LoginSection />
    </main>
  )
}
