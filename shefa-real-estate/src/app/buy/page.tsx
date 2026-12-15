import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Home, Shield, TrendingUp, Handshake } from 'lucide-react'
import { properties } from '@/data/listings'
import type { Property } from '@/types'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'

export const metadata: Metadata = {
  title: 'Buy Property | Shefa Real Estate',
  description:
    'Browse verified properties for sale across Dubai and the UAE. From luxury villas to modern apartments, find your perfect home with Shefa Real Estate.',
  openGraph: {
    title: 'Buy Property | Shefa Real Estate',
    description:
      'Browse verified properties for sale across Dubai and the UAE.',
  },
}

const WHY_BUY = [
  {
    icon: Shield,
    title: 'Verified & Inspected',
    description:
      'Every property in our portfolio has been personally inspected and verified by our expert team. We ensure complete transparency on property conditions, legal status, and ownership history.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Growth',
    description:
      'Dubai property continues to deliver some of the highest rental yields globally. Our market analysts help you identify properties with the strongest appreciation potential.',
  },
  {
    icon: Handshake,
    title: 'End-to-End Support',
    description:
      'From property viewings to mortgage pre-approval, legal documentation, and handover — our dedicated team guides you through every step of the buying process.',
  },
]

export default function BuyPage() {
  const saleListings = properties.filter((p: Property) => p.dealType === 'sale')

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&auto=format&q=80"
          alt="Luxury villa"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/70 via-brand-navy/40 to-brand-navy/80" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="flex items-center gap-1 hover:text-white/80">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">Buy</span>
          </nav>
          <h1 className="font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Find Your Perfect Home to Buy
          </h1>
          <p className="mt-4 max-w-lg text-lg text-white/70">
            Browse {saleListings.length} verified properties for sale across Dubai&apos;s most prestigious locations
          </p>
          <Link
            href="/listings?deal=sale"
            className="mt-6 rounded-lg bg-brand-gold px-8 py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
          >
            View All For Sale
          </Link>
        </div>
      </section>

      {/* Why Buy with Shefa */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&q=80"
                  alt="Modern home"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold">
                Why Choose Us
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy md:text-4xl">
                Why Buy with Shefa?
              </h2>
              <div className="mt-2 h-[3px] w-10 bg-brand-gold" />
              <div className="mt-8 space-y-8">
                {WHY_BUY.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10">
                      <item.icon className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-brand-navy">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-brand-slate">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            eyebrow="For Sale"
            title="Properties Available to Buy"
            subtitle={`Explore our curated selection of ${saleListings.length} properties for sale`}
            action={{ label: 'View All Listings →', href: '/listings?deal=sale' }}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saleListings.slice(0, 9).map((property: Property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          {saleListings.length > 9 && (
            <div className="mt-10 text-center">
              <Link
                href="/listings?deal=sale"
                className="inline-block rounded-lg bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-800"
              >
                See All {saleListings.length} Properties for Sale
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
