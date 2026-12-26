import ContactFormSection from '@/components/contact/ContactFormSection'
import ContactHero from '@/components/contact/ContactHero'
import OurLocationSection from '@/components/contact/OurLocationSection'

export const metadata = {
  title: 'Contact Us | OutlineBelle',
  description:
    'Get in touch with OutlineBelle for product inquiries, order support, or feedback.',
}

export default function ContactPage() {
  return (
    <main className="bg-[#fdf6ef]">
      <ContactHero />
      <ContactFormSection />
      <OurLocationSection />
    </main>
  )
}
