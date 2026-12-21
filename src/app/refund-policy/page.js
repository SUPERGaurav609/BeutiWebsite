import PolicyPageLayout from '@/components/support/PolicyPageLayout'

export const metadata = {
  title: 'Refund Policy | Outline Belle',
  description: 'Read the Outline Belle refund and cancellation policy.',
}

const SECTIONS = [
  {
    heading: 'Eligibility for Refunds',
    body: 'Full refunds are issued for orders cancelled prior to dispatch, or for returned items that arrive damaged, defective, or different from what you ordered.',
  },
  {
    heading: 'Refund Timelines',
    body: 'Once your returned package passes quality inspection at our warehouse, your refund is initiated immediately:',
    bullets: [
      'UPI / Wallets: Credited within 1–2 business days.',
      'Credit / Debit Cards & Net Banking: Credited within 3–5 business days.',
      'Cash on Delivery (COD): Transferred via UPI or bank NEFT within 3 business days.',
    ],
  },
  {
    heading: 'Non-Returnable Items',
    body: 'For hygiene and safety reasons, opened or used skincare, lipsticks, and fragrance bottles cannot be returned unless damaged on arrival.',
  },
]

export default function RefundPolicyPage() {
  return (
    <PolicyPageLayout
      title="Refund Policy"
      subtitle="Transparent & Fast Refund Processing"
      updatedDate="December 2026"
      currentHref="/refund-policy"
      sections={SECTIONS}
    />
  )
}
