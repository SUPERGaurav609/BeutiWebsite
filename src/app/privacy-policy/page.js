import PolicyPageLayout from '@/components/support/PolicyPageLayout'

export const metadata = {
  title: 'Privacy Policy | Outline Belle',
  description: 'How Outline Belle collects, protects, and uses your personal information.',
}

const SECTIONS = [
  {
    heading: 'Information We Collect',
    body: 'When you browse, create an account, or place an order with Outline Belle, we collect only the details required to fulfill your order and personalize your experience, such as your name, email, phone number, and delivery address.',
  },
  {
    heading: 'How We Protect Your Data',
    body: 'All payments are processed over 256-bit SSL-encrypted gateways. Outline Belle never stores your full card number, CVV, or UPI PIN.',
    bullets: [
      'We never sell or rent your personal information to third parties.',
      'Order updates and offers are sent only with your consent.',
      'You may request account deletion anytime via hello@outlinebelle.com.',
    ],
  },
  {
    heading: 'Cookies & Preferences',
    body: 'We use essential cookies to keep your shopping bag, wishlist, and login session active across visits.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      title="Privacy Policy"
      subtitle="Your Trust & Data Security Come First"
      updatedDate="December 2026"
      currentHref="/privacy-policy"
      sections={SECTIONS}
    />
  )
}
