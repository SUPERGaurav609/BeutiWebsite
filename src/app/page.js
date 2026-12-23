import BestSellers from '@/components/home/BestSellers'
import CategoryStrip from '@/components/home/CategoryStrip'
import HeroBanner from '@/components/home/HeroBanner'
import NewsletterSection from '@/components/home/NewsletterSection'
import PromoBanners from '@/components/home/PromoBanners'
import ShopByCategory from '@/components/home/ShopByCategory'
import TopProducts from '@/components/home/TopProducts'
import TrendingProducts from '@/components/home/TrendingProducts'
import TrustStrip from '@/components/home/TrustStrip'

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <CategoryStrip />
      <ShopByCategory />
      <PromoBanners />
      <BestSellers />
      <TopProducts />
      <TrendingProducts />
      <TrustStrip />
      <NewsletterSection />
    </main>
  )
}
