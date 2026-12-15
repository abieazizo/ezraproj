'use client'

import Link from 'next/link'
import { useWishlist } from '@/hooks/useWishlist'
import { properties } from '@/data/listings'
import type { Property } from '@/types'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { Heart, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeInUp } from '@/lib/animations'

export default function WishlistPage() {
  const { wishlist } = useWishlist()
  const savedProperties = properties.filter((p: Property) => wishlist.includes(p.id))

  return (
    <main>
      {/* Hero */}
      <section className="bg-brand-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl text-white mb-3">
            Your Saved Properties
          </h1>
          {savedProperties.length > 0 && (
            <p className="text-white/60">
              {savedProperties.length} propert{savedProperties.length === 1 ? 'y' : 'ies'} saved
            </p>
          )}
        </div>
      </section>

      <section className="py-16 bg-brand-cream min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {savedProperties.length === 0 ? (
            <div className="text-center py-16">
              {/* Empty State SVG */}
              <svg
                className="w-32 h-32 mx-auto mb-6 text-brand-slate/30"
                viewBox="0 0 128 128"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="24"
                  y="48"
                  width="80"
                  height="60"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  d="M24 56L64 32L104 56"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="48"
                  y="72"
                  width="16"
                  height="20"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <rect
                  x="72"
                  y="72"
                  width="12"
                  height="12"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M64 50C64 50 54 56 54 62C54 66 58 69 64 69C70 69 74 66 74 62C74 56 64 50 64 50Z"
                  stroke="#C9A84C"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
              <h2 className="font-display text-2xl text-brand-navy mb-3">
                No saved properties yet
              </h2>
              <p className="text-brand-slate mb-8 max-w-md mx-auto">
                Start exploring properties and tap the heart icon to save your favorites here.
              </p>
              <Link
                href="/listings"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-brand-navy rounded-lg font-semibold hover:bg-brand-gold-400 transition-colors"
              >
                Browse Listings
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {savedProperties.map((property: Property, i: number) => (
                <motion.div key={property.id} variants={fadeInUp} custom={i}>
                  <PropertyCard property={property} variant="default" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </main>
  )
}
