import PolicyPageLayout from '@/components/support/PolicyPageLayout'

export const metadata = {
  title: 'Shipping & Returns | Outline Belle',
  description: 'Learn about Outline Belle shipping timelines, free delivery, and 7-day easy returns.',
}

const SECTIONS = [
  {
    heading: 'Free Express Shipping',
    body: 'We offer complimentary Express Shipping across India on all orders of ₹999 and above. For orders below ₹999, a standard delivery fee of ₹79 applies.',
    bullets: [
      'Metro Cities: Delivered in 2–4 business days.',
      'Rest of India: Delivered in 4–6 business days.',
      'Orders placed before 2 PM are dispatched the same business day.',
    ],
  },
  {
    heading: 'Order Tracking',
    body: 'Once your Outline Belle package is dispatched, you will receive an SMS and email with your tracking ID. You can also track shipments anytime on our Track Order page.',
  },
  {
    heading: '7-Day Easy Returns',
    body: 'Your satisfaction matters to us. If you receive a damaged, leaked, expired, or incorrect product, you may request a free return or replacement within 7 days of delivery.',
    bullets: [
      'Keep the original packaging and invoice intact.',
      'Share an unboxing photo or short video with hello@outlinebelle.com.',
      'Reverse pickup is arranged within 48 hours of approval.',
    ],
  },
]

export default function ShippingReturnsPage() {
  return (
    <PolicyPageLayout
      title="Shipping & Returns"
      subtitle="Fast Pan-India Delivery & Hassle-Free Returns"
      updatedDate="December 2026"
      currentHref="/shipping-returns"
      sections={SECTIONS}
    />
  )
}
