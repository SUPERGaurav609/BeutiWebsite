import PolicyPageLayout from '@/components/support/PolicyPageLayout'

export const metadata = {
  title: 'Terms & Conditions | Outline Belle',
  description: 'Terms and conditions for shopping on Outline Belle.',
}

const SECTIONS = [
  {
    heading: 'General Terms',
    body: 'By accessing or purchasing from Outline Belle, you agree to comply with these terms and all applicable laws in India. All product prices are listed in Indian Rupees (INR) inclusive of applicable taxes.',
  },
  {
    heading: 'Orders, Pricing & Promotions',
    body: 'Promo codes such as BELLE10 are valid on eligible orders and cannot be combined with other site-wide offers unless stated otherwise. Outline Belle reserves the right to cancel orders in case of pricing errors or stock unavailability.',
  },
  {
    heading: 'Intellectual Property',
    body: 'All Outline Belle logos, product formulations, imagery, and editorial content are protected by copyright and trademark laws and may not be reproduced without written permission.',
  },
]

export default function TermsPage() {
  return (
    <PolicyPageLayout
      title="Terms & Conditions"
      subtitle="Guidelines for Using Outline Belle"
      updatedDate="December 2026"
      currentHref="/terms"
      sections={SECTIONS}
    />
  )
}
