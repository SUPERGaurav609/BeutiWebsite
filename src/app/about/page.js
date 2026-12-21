import AboutHero from '@/components/about/AboutHero'
import MissionValuesSection from '@/components/about/MissionValuesSection'
import OurStorySection from '@/components/about/OurStorySection'
import OurTeamSection from '@/components/about/OurTeamSection'
import TestimonialsCtaSection from '@/components/about/TestimonialsCtaSection'
import WhyOutlineBelle from '@/components/about/WhyOutlineBelle'

export const metadata = {
  title: 'About Us | Outline Belle',
  description:
    'Discover the story behind Outline Belle — clean, luxury skincare and beauty essentials crafted with care.',
}

export default function AboutPage() {
  return (
    <main className="bg-[#fdf6ef]">
      <AboutHero />
      <OurStorySection />
      <MissionValuesSection />
      <WhyOutlineBelle />
      <OurTeamSection />
      <TestimonialsCtaSection />
    </main>
  )
}
