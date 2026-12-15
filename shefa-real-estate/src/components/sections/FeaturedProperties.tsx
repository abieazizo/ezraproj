'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { properties as listings } from '@/data/listings'
import type { Property } from '@/types'
import { cn } from '@/lib/utils'
import { staggerContainer, fadeInUp } from '@/lib/animations'

type TabFilter = 'all' | 'sale' | 'rent' | 'featured'

const tabs: { value: TabFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'sale', label: 'For Sale' },
  { value: 'rent', label: 'For Rent' },
  { value: 'featured', label: 'Featured' },
]

export default function FeaturedProperties() {
  const [activeTab, setActiveTab] = useState<TabFilter>('all')

  const featured = listings.filter((p: Property) => p.featured)

  const filtered =
    activeTab === 'all'
      ? featured
      : activeTab === 'featured'
        ? featured
        : featured.filter((p: Property) => p.dealType === activeTab)

  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Our Portfolio"
          title="Featured Properties"
          align="center"
          action={{ label: 'View All Listings →', href: '/listings' }}
        />

        <div className="mt-8 flex justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-all',
                activeTab === tab.value
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-white text-brand-slate hover:bg-brand-gold/10 hover:text-brand-navy'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((property: Property, i: number) => (
            <motion.div key={property.id} variants={fadeInUp} custom={i}>
              <PropertyCard property={property} variant="featured" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
