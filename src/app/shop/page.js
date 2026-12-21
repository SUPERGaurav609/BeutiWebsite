import ShopBestSellers from '@/components/shop/ShopBestSellers'
import ShopCategoryGrid from '@/components/shop/ShopCategoryGrid'
import ShopHero from '@/components/shop/ShopHero'
import ShopNewsletter from '@/components/shop/ShopNewsletter'
import ShopPromoBanner from '@/components/shop/ShopPromoBanner'
import ShopTrustBar from '@/components/shop/ShopTrustBar'

export const metadata = {
  title: 'Shop | Outline Belle',
  description: 'Explore luxury skincare, haircare, and beauty essentials by Outline Belle.',
}

export default function ShopPage() {
  return (
    <main className="bg-[#fdf6ef]">
      <ShopHero />
      <ShopTrustBar />
      <ShopCategoryGrid />
      <ShopBestSellers />
      <ShopPromoBanner />
      <ShopNewsletter />
    </main>
  )
}
