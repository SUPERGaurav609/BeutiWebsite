import PolicyPageLayout from '@/components/support/PolicyPageLayout'

export const metadata = {
  title: 'Terms & Conditions | OutlineBelle',
  description: 'Terms and conditions for shopping on OutlineBelle.',
}

const SECTIONS = [
  {
    heading: 'General Terms',
    body: 'By accessing or purchasing from OutlineBelle, you agree to comply with these terms and all applicable laws in India. All product prices are listed in Indian Rupees (INR) inclusive of applicable taxes.',
  },
  {
    heading: 'Orders, Pricing & Promotions',
    body: 'Promo codes such as BELLE10 are valid on eligible orders and cannot be combined with other site-wide offers unless stated otherwise. OutlineBelle reserves the right to cancel orders in case of pricing errors or stock unavailability.',
  },
  {
    heading: 'Intellectual Property',
    body: 'All OutlineBelle logos, product formulations, imagery, and editorial content are protected by copyright and trademark laws and may not be reproduced without written permission.',
  },
]

export default function TermsPage() {
  return (
    <PolicyPageLayout
      title="Terms & Conditions"
      subtitle="Guidelines for Using OutlineBelle"
      updatedDate="December 2026"
      currentHref="/terms"
      sections={SECTIONS}
    />
  )
}
