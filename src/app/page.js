import BestSellers from '@/components/home/BestSellers'
import CategoryStrip from '@/components/home/CategoryStrip'
import HeroBanner from '@/components/home/HeroBanner'
import NewsletterSection from '@/components/home/NewsletterSection'
import PromoBanners from '@/components/home/PromoBanners'
import ShopByCategory from '@/components/home/ShopByCategory'
import TrustStrip from '@/components/home/TrustStrip'

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <CategoryStrip />
      <BestSellers />
      <PromoBanners />
      <ShopByCategory />
      <TrustStrip />
      <NewsletterSection />
    </main>
  )
}
