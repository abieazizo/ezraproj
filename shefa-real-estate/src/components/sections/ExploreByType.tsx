'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { properties as listings } from '@/data/listings'
import type { Property } from '@/types'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const propertyTypes = [
  {
    type: 'apartment',
    label: 'Apartments',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&q=80',
  },
  {
    type: 'villa',
    label: 'Villas',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&q=80',
  },
  {
    type: 'penthouse',
    label: 'Penthouses',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&q=80',
  },
  {
    type: 'townhouse',
    label: 'Townhouses',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&auto=format&q=80',
  },
  {
    type: 'office',
    label: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&auto=format&q=80',
  },
  {
    type: 'land',
    label: 'Land',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&auto=format&q=80',
  },
]

export default function ExploreByType() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          title="Browse by Property Type"
          align="center"
          subtitle="Explore our diverse portfolio across residential and commercial categories"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-6"
        >
          {propertyTypes.map((item, i) => {
            const count = listings.filter(
              (p: Property) =>
                item.type === 'office'
                  ? p.type === 'office' || p.type === 'retail'
                  : p.type === item.type
            ).length

            return (
              <motion.div key={item.type} variants={fadeInUp} custom={i}>
                <Link
                  href={`/listings?type=${item.type}`}
                  className="group relative block h-[220px] w-[180px] flex-shrink-0 overflow-hidden rounded-xl md:w-full"
                >
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 180px, (max-width: 1024px) 33vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/70">
                      {count} {count === 1 ? 'Property' : 'Properties'}
                    </p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
