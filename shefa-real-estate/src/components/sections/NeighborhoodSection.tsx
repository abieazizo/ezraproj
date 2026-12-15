'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { properties as listings } from '@/data/listings'
import type { Property } from '@/types'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const neighborhoods = [
  {
    name: 'Downtown Dubai',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&auto=format&q=80',
    slug: 'Downtown Dubai',
  },
  {
    name: 'Palm Jumeirah',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&q=80',
    slug: 'Palm Jumeirah',
  },
  {
    name: 'Dubai Marina',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&q=80',
    slug: 'Dubai Marina',
  },
  {
    name: 'Business Bay',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&auto=format&q=80',
    slug: 'Business Bay',
  },
  {
    name: 'JVC',
    city: 'Dubai',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&q=80',
    slug: 'JVC',
  },
]

export default function NeighborhoodSection() {
  return (
    <section className="bg-brand-cream py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Explore Areas"
          title="Popular Neighborhoods"
          align="center"
          subtitle="Discover the UAE's most sought-after locations"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-12 flex gap-5 overflow-x-auto pb-4 md:overflow-visible"
        >
          {neighborhoods.map((area, i) => {
            const count = listings.filter(
              (p: Property) => p.location.neighborhood === area.slug
            ).length

            return (
              <motion.div
                key={area.name}
                variants={fadeInUp}
                custom={i}
                className="flex-shrink-0"
              >
                <Link
                  href={`/listings?search=${encodeURIComponent(area.slug)}`}
                  className="group relative block h-[380px] w-[300px] overflow-hidden rounded-xl border-2 border-transparent transition-all hover:border-brand-gold"
                >
                  <Image
                    src={area.image}
                    alt={area.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-[22px] font-semibold text-white">
                      {area.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-brand-gold">
                      {area.city}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {count} {count === 1 ? 'Property' : 'Properties'}
                    </span>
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
