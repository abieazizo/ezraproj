'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Bed, Bath, Maximize, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { formatPrice, formatArea, formatBeds } from '@/lib/utils'
import { useWishlist } from '@/hooks/useWishlist'
import { Heart } from 'lucide-react'
import type { Property } from '@/types'

interface PropertyCardProps {
  property: Property
  variant?: 'default' | 'compact' | 'horizontal' | 'featured'
  showAgent?: boolean
  className?: string
}

function BadgePill({ badge, badgeLabel }: { badge: Property['badge']; badgeLabel?: string }) {
  if (!badge) return null
  const styles: Record<string, string> = {
    featured: 'bg-brand-gold text-brand-navy',
    new: 'bg-brand-navy text-white',
    'hot-deal': 'bg-red-600 text-white',
    'price-reduced': 'bg-emerald-600 text-white',
    exclusive: 'bg-purple-700 text-white',
  }
  const labels: Record<string, string> = {
    featured: '⭐ Featured',
    new: '✦ New Listing',
    'hot-deal': '🔥 Hot Deal',
    'price-reduced': '↓ Price Reduced',
    exclusive: '★ Exclusive',
  }
  return (
    <span className={cn('absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-semibold', styles[badge])}>
      {badgeLabel || labels[badge]}
    </span>
  )
}

function WishlistButton({ propertyId }: { propertyId: string }) {
  const { toggle, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(propertyId)

  return (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(propertyId)
      }}
      className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-transform hover:scale-110"
      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        className={cn('h-4 w-4 transition-colors', wishlisted ? 'fill-red-500 text-red-500' : 'text-brand-navy')}
      />
    </button>
  )
}

function DealTypePill({ dealType }: { dealType: Property['dealType'] }) {
  return (
    <span className="absolute bottom-3 left-3 z-10 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-navy backdrop-blur-sm">
      {dealType === 'sale' ? 'For Sale' : 'For Rent'}
    </span>
  )
}

function SpecsRow({ property, className }: { property: Property; className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 text-xs text-brand-slate', className)}>
      <span className="flex items-center gap-1">
        <Bed className="h-3.5 w-3.5" />
        {formatBeds(property.specs.bedrooms)}
      </span>
      <span className="h-3 w-px bg-brand-navy/10" />
      <span className="flex items-center gap-1">
        <Bath className="h-3.5 w-3.5" />
        {property.specs.bathrooms}
      </span>
      <span className="h-3 w-px bg-brand-navy/10" />
      <span className="flex items-center gap-1">
        <Maximize className="h-3.5 w-3.5" />
        {formatArea(property.specs.area)}
      </span>
    </div>
  )
}

function DefaultCard({ property, className }: { property: Property; className?: string }) {
  return (
    <Link href={`/listings/${property.id}`} className={cn('group block', className)}>
      <div className="h-[380px] overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
        <div className="relative h-[55%] overflow-hidden">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <BadgePill badge={property.badge} badgeLabel={property.badge_label} />
          <WishlistButton propertyId={property.id} />
          <DealTypePill dealType={property.dealType} />
        </div>

        <div className="flex h-[45%] flex-col justify-between p-4">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-bold text-brand-navy">
              {formatPrice(property.price, property.currency, property.priceUnit)}
            </p>
            {property.serviceFee && (
              <p className="text-[11px] text-brand-slate">
                AED {property.serviceFee.toLocaleString()}/yr service charge
              </p>
            )}
            <h3 className="line-clamp-2 text-base font-semibold leading-snug text-brand-navy">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-xs text-brand-slate">
              <MapPin className="h-3 w-3 text-brand-gold" />
              <span>{property.location.neighborhood}, {property.location.city}</span>
            </div>
          </div>

          <div>
            <SpecsRow property={property} />
            <div className="mt-3 flex items-center justify-between">
              <span className="rounded-full bg-brand-cream px-2.5 py-0.5 text-[11px] font-medium capitalize text-brand-navy">
                {property.type}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-brand-gold transition-colors group-hover:text-brand-gold-400">
                View Details
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

function FeaturedCard({ property, className }: { property: Property; className?: string }) {
  return (
    <Link href={`/listings/${property.id}`} className={cn('group block', className)}>
      <div className="h-[480px] overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
        <div className="relative h-[65%] overflow-hidden">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <BadgePill badge={property.badge} badgeLabel={property.badge_label} />
          <WishlistButton propertyId={property.id} />
          <DealTypePill dealType={property.dealType} />
        </div>

        <div className="flex h-[35%] flex-col justify-between p-4">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-bold text-brand-navy">
              {formatPrice(property.price, property.currency, property.priceUnit)}
            </p>
            <h3 className="line-clamp-2 text-base font-semibold leading-snug text-brand-navy">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-xs text-brand-slate">
              <MapPin className="h-3 w-3 text-brand-gold" />
              <span>{property.location.neighborhood}, {property.location.city}</span>
            </div>
          </div>

          <div>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {property.amenities.slice(0, 3).map((amenity) => (
                <span
                  key={amenity}
                  className="rounded-full bg-brand-cream px-2 py-0.5 text-[10px] font-medium text-brand-navy"
                >
                  {amenity}
                </span>
              ))}
            </div>
            <SpecsRow property={property} />
            <div className="mt-2 flex items-center justify-between">
              <span className="rounded-full bg-brand-cream px-2.5 py-0.5 text-[11px] font-medium capitalize text-brand-navy">
                {property.type}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-brand-gold transition-colors group-hover:text-brand-gold-400">
                View Details
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

function HorizontalCard({ property, className }: { property: Property; className?: string }) {
  return (
    <Link href={`/listings/${property.id}`} className={cn('group block', className)}>
      <div className="flex overflow-hidden rounded-xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-lg">
        <div className="relative w-[40%] min-w-[200px] overflow-hidden">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
          <BadgePill badge={property.badge} badgeLabel={property.badge_label} />
          <WishlistButton propertyId={property.id} />
          <DealTypePill dealType={property.dealType} />
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-2xl font-bold text-brand-navy">
                  {formatPrice(property.price, property.currency, property.priceUnit)}
                </p>
                {property.serviceFee && (
                  <p className="text-xs text-brand-slate">
                    AED {property.serviceFee.toLocaleString()}/yr service charge
                  </p>
                )}
              </div>
              <span className="rounded-full bg-brand-cream px-2.5 py-0.5 text-[11px] font-medium capitalize text-brand-navy">
                {property.type}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-brand-navy">{property.title}</h3>
            <div className="flex items-center gap-1 text-sm text-brand-slate">
              <MapPin className="h-3.5 w-3.5 text-brand-gold" />
              <span>{property.location.address}</span>
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-brand-slate">
              {property.description}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <SpecsRow property={property} className="text-sm" />
            <span className="flex items-center gap-1 text-sm font-semibold text-brand-gold transition-colors group-hover:text-brand-gold-400">
              View Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

function CompactCard({ property, className }: { property: Property; className?: string }) {
  return (
    <Link href={`/listings/${property.id}`} className={cn('group block', className)}>
      <div className="flex h-[100px] overflow-hidden rounded-lg bg-white shadow-card transition-all duration-300 hover:shadow-card-lg">
        <div className="relative h-full w-[100px] flex-shrink-0 overflow-hidden">
          <Image
            src={property.coverImage}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="100px"
          />
        </div>

        <div className="flex flex-1 flex-col justify-center px-3 py-2">
          <h3 className="line-clamp-1 text-sm font-semibold text-brand-navy">{property.title}</h3>
          <p className="mt-0.5 font-display text-sm font-bold text-brand-navy">
            {formatPrice(property.price, property.currency, property.priceUnit)}
          </p>
          <div className="mt-1 flex items-center gap-2 text-xs text-brand-slate">
            <span className="flex items-center gap-0.5">
              <Bed className="h-3 w-3" />
              {formatBeds(property.specs.bedrooms)}
            </span>
            <span className="flex items-center gap-0.5">
              <Bath className="h-3 w-3" />
              {property.specs.bathrooms}
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function PropertyCard({ property, variant = 'default', className }: PropertyCardProps) {
  switch (variant) {
    case 'featured':
      return <FeaturedCard property={property} className={className} />
    case 'horizontal':
      return <HorizontalCard property={property} className={className} />
    case 'compact':
      return <CompactCard property={property} className={className} />
    default:
      return <DefaultCard property={property} className={className} />
  }
}
