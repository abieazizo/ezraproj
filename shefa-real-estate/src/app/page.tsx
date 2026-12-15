import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import StatsBar from '@/components/sections/StatsBar'
import FeaturedProperties from '@/components/sections/FeaturedProperties'
import ExploreByType from '@/components/sections/ExploreByType'
import WhyChooseSection from '@/components/sections/WhyChooseSection'
import NeighborhoodSection from '@/components/sections/NeighborhoodSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import LatestInsights from '@/components/sections/LatestInsights'
import CtaBanner from '@/components/sections/CtaBanner'

export const metadata: Metadata = {
  title: 'Shefa Real Estate | Premium Properties in the UAE',
  description:
    'Discover premium residential and commercial properties across the UAE. Shefa Real Estate offers verified listings, expert agents, and seamless transactions for buyers, sellers, and investors.',
  openGraph: {
    title: 'Shefa Real Estate | Premium Properties in the UAE',
    description:
      'Discover premium residential and commercial properties across the UAE.',
    type: 'website',
    siteName: 'Shefa Real Estate',
  },
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <FeaturedProperties />
      <ExploreByType />
      <WhyChooseSection />
      <NeighborhoodSection />
      <TestimonialsSection />
      <LatestInsights />
      <CtaBanner />
    </main>
  )
}
