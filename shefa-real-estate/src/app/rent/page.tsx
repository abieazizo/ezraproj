import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Home, ShieldCheck, Clock, FileCheck } from 'lucide-react'
import { properties } from '@/data/listings'
import type { Property } from '@/types'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'

export const metadata: Metadata = {
  title: 'Rent Property | Shefa Real Estate',
  description:
    'Discover premium rental properties across Dubai. From furnished apartments to spacious villas, find your ideal rental with Shefa Real Estate.',
  openGraph: {
    title: 'Rent Property | Shefa Real Estate',
    description: 'Discover premium rental properties across Dubai.',
  },
}

const RENTAL_PROMISES = [
  {
    icon: ShieldCheck,
    title: 'Tenant Protection',
    description:
      'All our rental agreements comply with RERA regulations. We ensure transparent terms, fair deposits, and clear maintenance responsibilities, so you can rent with complete confidence.',
  },
  {
    icon: Clock,
    title: 'Fast Move-In',
    description:
      'Our streamlined process means you can go from viewing to move-in within 48 hours. We handle all paperwork, Ejari registration, and utility transfers for you.',
  },
  {
    icon: FileCheck,
    title: 'Flexible Terms',
    description:
      'Choose from annual contracts, monthly rentals, or short-term leases. We negotiate the best terms on your behalf, including payment plans of up to 12 cheques.',
  },
]

export default function RentPage() {
  const rentListings = properties.filter((p: Property) => p.dealType === 'rent')

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&auto=format&q=80"
          alt="Modern apartment interior"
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
            <span className="text-white">Rent</span>
          </nav>
          <h1 className="font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Discover Your Ideal Rental
          </h1>
          <p className="mt-4 max-w-lg text-lg text-white/70">
            Browse {rentListings.length} premium rental properties across Dubai&apos;s finest communities
          </p>
          <Link
            href="/listings?deal=rent"
            className="mt-6 rounded-lg bg-brand-gold px-8 py-3 font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
          >
            View All Rentals
          </Link>
        </div>
      </section>

      {/* The Shefa Rental Promise */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-12 lg:flex-row-reverse">
            <div className="lg:w-1/2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&q=80"
                  alt="Rental living"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold">
                Our Commitment
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-brand-navy md:text-4xl">
                The Shefa Rental Promise
              </h2>
              <div className="mt-2 h-[3px] w-10 bg-brand-gold" />
              <p className="mt-4 text-brand-slate">
                Renting a home should be seamless. At Shefa, we take the complexity out of the
                process and ensure you find the perfect place — with full support before, during,
                and after your lease.
              </p>
              <div className="mt-8 space-y-8">
                {RENTAL_PROMISES.map((item) => (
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

      {/* Rental Properties Grid */}
      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            eyebrow="For Rent"
            title="Available Rental Properties"
            subtitle={`Browse ${rentListings.length} curated rental properties in top locations`}
            action={{ label: 'View All Rentals →', href: '/listings?deal=rent' }}
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rentListings.slice(0, 9).map((property: Property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          {rentListings.length > 9 && (
            <div className="mt-10 text-center">
              <Link
                href="/listings?deal=rent"
                className="inline-block rounded-lg bg-brand-navy px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-navy-800"
              >
                See All {rentListings.length} Rental Properties
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
