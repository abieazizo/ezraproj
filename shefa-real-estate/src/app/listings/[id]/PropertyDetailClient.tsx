'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Bed,
  Bath,
  Maximize,
  Car,
  Calendar,
  MapPin,
  Heart,
  Share2,
  Printer,
  Phone,
  MessageCircle,
  Mail,
  ChevronRight,
  Star,
  Eye,
  Check,
  Home,
  Copy,
  CheckCircle2,
} from 'lucide-react'
import type { Property } from '@/types'
import { cn, formatPrice, formatArea, formatBeds } from '@/lib/utils'
import { useWishlist } from '@/hooks/useWishlist'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { PropertyGallery } from '@/components/property/PropertyGallery'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const MortgageCalculator = dynamic(
  () => import('@/components/property/MortgageCalculator').then((m) => m.MortgageCalculator),
  { ssr: false }
)

const viewingFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  date: z.string().min(1, 'Please select a date'),
  time: z.string().min(1, 'Please select a time'),
  message: z.string().optional(),
})

type ViewingFormValues = z.infer<typeof viewingFormSchema>

const TIME_SLOTS = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM']

const NEARBY_PLACES = {
  schools: [
    { name: 'International Academy', distance: '0.8 km' },
    { name: 'British School', distance: '1.2 km' },
  ],
  malls: [
    { name: 'City Centre Mall', distance: '0.5 km' },
    { name: 'The Walk Shopping', distance: '1.5 km' },
  ],
  medical: [{ name: 'Medcare Hospital', distance: '1.0 km' }],
}

function getAmenityIcon(amenity: string): string {
  const icons: Record<string, string> = {
    Pool: '🏊',
    Gym: '🏋️',
    Concierge: '🛎️',
    'Sea View': '🌊',
    'City View': '🏙️',
    Parking: '🚗',
    '24/7 Security': '🔒',
    'Kids Play Area': '🎮',
    'Retail Nearby': '🛒',
    'Smart Home System': '📱',
    'Private Garden': '🌿',
    'Rooftop Terrace': '🌇',
    'Beach Access': '🏖️',
    'Pet Friendly': '🐾',
    'EV Charging': '⚡',
    'Storage Room': '📦',
    Sauna: '🧖',
    'BBQ Area': '🍖',
  }
  return icons[amenity] || '✓'
}

export function PropertyDetailClient({
  property,
  similarProperties,
}: {
  property: Property
  similarProperties: Property[]
}) {
  const { isWishlisted, toggle } = useWishlist()
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [viewingSubmitted, setViewingSubmitted] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ViewingFormValues>({
    resolver: zodResolver(viewingFormSchema),
  })

  const onSubmitViewing = async (_data: ViewingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setViewingSubmitted(true)
  }

  const handleShare = useCallback(async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    } catch {
      // fallback
    }
  }, [])

  const handlePrint = useCallback(() => {
    window.print()
  }, [])

  const daysAgo = Math.floor(
    (Date.now() - new Date(property.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  )

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <>
      {/* Breadcrumb */}
      <section className="border-b border-gray-100 bg-white pt-24">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-brand-slate">
            <Link href="/" className="flex items-center gap-1 hover:text-brand-navy">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/listings" className="hover:text-brand-navy">
              Properties
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="capitalize">{property.type}s</span>
            <ChevronRight className="h-3 w-3" />
            <span className="max-w-[200px] truncate text-brand-navy">{property.title}</span>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-brand-slate transition-colors hover:bg-brand-cream hover:text-brand-navy"
            >
              {linkCopied ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Share2 className="h-4 w-4" />}
              {linkCopied ? 'Copied!' : 'Share'}
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-brand-slate transition-colors hover:bg-brand-cream hover:text-brand-navy"
            >
              <Printer className="h-4 w-4" />
              Print
            </button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl">
          <PropertyGallery images={property.images} title={property.title} />
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Left Column */}
            <div className="min-w-0 flex-1 lg:w-[65%]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Header */}
                <div className="mb-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-xs font-semibold',
                        property.status === 'available'
                          ? 'bg-green-100 text-green-700'
                          : property.status === 'under-offer'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                      )}
                    >
                      {property.status.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                    </span>
                    <span className="rounded-full bg-brand-navy px-3 py-1 text-xs font-semibold text-white">
                      For {property.dealType === 'sale' ? 'Sale' : 'Rent'}
                    </span>
                    {property.badge && (
                      <span
                        className={cn(
                          'rounded-full px-3 py-1 text-xs font-semibold',
                          property.badge === 'featured' && 'bg-brand-gold/20 text-brand-gold',
                          property.badge === 'new' && 'bg-blue-100 text-blue-700',
                          property.badge === 'hot-deal' && 'bg-red-100 text-red-700',
                          property.badge === 'price-reduced' && 'bg-green-100 text-green-700'
                        )}
                      >
                        {property.badge_label || property.badge.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                    )}
                    <button
                      onClick={() => toggle(property.id)}
                      className="ml-auto flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-brand-cream"
                    >
                      <Heart
                        className={cn(
                          'h-5 w-5 transition-colors',
                          isWishlisted(property.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-brand-slate'
                        )}
                      />
                      {isWishlisted(property.id) ? 'Saved' : 'Save'}
                    </button>
                  </div>

                  <h1 className="font-display text-3xl font-bold text-brand-navy md:text-4xl">
                    {property.title}
                  </h1>

                  <div className="mt-2 flex items-center gap-1.5 text-brand-slate">
                    <MapPin className="h-4 w-4 text-brand-gold" />
                    <span className="text-sm">
                      {property.location.address}, {property.location.neighborhood},{' '}
                      {property.location.city}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                  <p className="font-display text-3xl font-bold text-brand-navy md:text-4xl">
                    {formatPrice(property.price, property.currency, property.priceUnit)}
                  </p>
                  {property.serviceFee && (
                    <p className="mt-1 text-sm text-brand-slate">
                      AED {property.serviceFee.toLocaleString()}/yr service charge
                    </p>
                  )}
                </div>

                {/* Quick Specs */}
                <div className="mb-8 grid grid-cols-3 gap-4 rounded-xl bg-white p-6 shadow-sm md:grid-cols-5">
                  {[
                    { icon: Bed, value: formatBeds(property.specs.bedrooms), label: 'Bedrooms' },
                    { icon: Bath, value: `${property.specs.bathrooms}`, label: 'Bathrooms' },
                    { icon: Maximize, value: formatArea(property.specs.area), label: 'Area' },
                    { icon: Car, value: `${property.specs.parking}`, label: 'Parking' },
                    { icon: Calendar, value: property.specs.yearBuilt ? `${property.specs.yearBuilt}` : 'N/A', label: 'Year Built' },
                  ].map((spec) => (
                    <div key={spec.label} className="text-center">
                      <spec.icon className="mx-auto mb-1.5 h-5 w-5 text-brand-gold" />
                      <p className="text-lg font-semibold text-brand-navy">{spec.value}</p>
                      <p className="text-xs text-brand-slate">{spec.label}</p>
                    </div>
                  ))}
                </div>

                {/* Description */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                  <h2 className="mb-4 font-display text-xl font-bold text-brand-navy">
                    About This Property
                  </h2>
                  <div
                    className={cn(
                      'relative text-brand-slate',
                      !showFullDescription && property.description.length > 400 && 'max-h-32 overflow-hidden'
                    )}
                  >
                    <p className="whitespace-pre-line leading-relaxed">{property.description}</p>
                    {!showFullDescription && property.description.length > 400 && (
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
                    )}
                  </div>
                  {property.description.length > 400 && (
                    <button
                      onClick={() => setShowFullDescription(!showFullDescription)}
                      className="mt-2 text-sm font-semibold text-brand-gold hover:underline"
                    >
                      {showFullDescription ? 'Read Less' : 'Read More'}
                    </button>
                  )}
                </div>

                {/* Features */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                  <h2 className="mb-4 font-display text-xl font-bold text-brand-navy">
                    Features & Highlights
                  </h2>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {property.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                        <span className="text-sm text-brand-navy">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                  <h2 className="mb-4 font-display text-xl font-bold text-brand-navy">
                    Amenities
                  </h2>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
                    {property.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 rounded-lg bg-brand-cream px-3 py-2.5"
                      >
                        <span className="text-sm">{getAmenityIcon(amenity)}</span>
                        <span className="text-sm font-medium text-brand-navy">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
                  <h2 className="mb-4 font-display text-xl font-bold text-brand-navy">
                    Location
                  </h2>
                  <p className="mb-4 text-sm text-brand-slate">
                    Located in {property.location.neighborhood}, one of {property.location.city}&apos;s
                    most sought-after areas. This property offers convenient access to major
                    transportation links, shopping, dining, and entertainment.
                  </p>
                  <div className="mb-6 h-[400px] overflow-hidden rounded-xl bg-brand-cream">
                    <div className="flex h-full items-center justify-center">
                      <div className="text-center">
                        <MapPin className="mx-auto mb-2 h-8 w-8 text-brand-gold" />
                        <p className="font-semibold text-brand-navy">
                          {property.location.neighborhood}
                        </p>
                        <p className="text-sm text-brand-slate">{property.location.address}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-brand-navy">
                        🏫 Schools
                      </h4>
                      {NEARBY_PLACES.schools.map((place) => (
                        <p key={place.name} className="text-xs text-brand-slate">
                          {place.name} — {place.distance}
                        </p>
                      ))}
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-brand-navy">
                        🛒 Malls
                      </h4>
                      {NEARBY_PLACES.malls.map((place) => (
                        <p key={place.name} className="text-xs text-brand-slate">
                          {place.name} — {place.distance}
                        </p>
                      ))}
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-brand-navy">
                        🏥 Medical
                      </h4>
                      {NEARBY_PLACES.medical.map((place) => (
                        <p key={place.name} className="text-xs text-brand-slate">
                          {place.name} — {place.distance}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Similar Properties */}
                {similarProperties.length > 0 && (
                  <div>
                    <SectionHeader
                      title="Similar Properties"
                      subtitle="Properties you might also like"
                      align="left"
                    />
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                    >
                      {similarProperties.map((p, i) => (
                        <motion.div key={p.id} variants={fadeInUp} custom={i}>
                          <PropertyCard property={p} />
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="w-full shrink-0 lg:w-[35%]">
              <div className="sticky top-24 space-y-6">
                {/* Agent Card */}
                <div className="rounded-xl bg-white p-6 shadow-card-lg">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-full">
                      <Image
                        src={property.agent.photo}
                        alt={property.agent.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-brand-navy">
                        {property.agent.name}
                      </h3>
                      <p className="text-sm text-brand-gold">{property.agent.title}</p>
                      <div className="mt-1 flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-brand-gold text-brand-gold" />
                        <span className="text-sm font-medium text-brand-navy">
                          {property.agent.rating}
                        </span>
                        <span className="text-xs text-brand-slate">
                          ({property.agent.reviews} reviews)
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mb-4 text-sm text-brand-slate">
                    {property.agent.bio.substring(0, 80)}...
                  </p>
                  <div className="space-y-2">
                    <a
                      href={`tel:${property.agent.phone}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-brand-navy py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                    >
                      <Phone className="h-4 w-4" />
                      Call Agent
                    </a>
                    <a
                      href={`https://wa.me/${property.agent.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%2C%20I%20am%20interested%20in%20${encodeURIComponent(property.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#20BD5A]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                    <a
                      href={`mailto:${property.agent.email}?subject=Inquiry about ${property.title}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-navy py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-800"
                    >
                      <Mail className="h-4 w-4" />
                      Send Email
                    </a>
                  </div>
                  <Link
                    href={`/about#agent-${property.agent.id}`}
                    className="mt-3 block text-center text-xs font-medium text-brand-gold hover:underline"
                  >
                    View Full Profile →
                  </Link>
                </div>

                {/* Schedule Viewing */}
                <div className="rounded-xl bg-white p-6 shadow-card-lg">
                  <h3 className="mb-4 text-lg font-semibold text-brand-navy">
                    Schedule a Viewing
                  </h3>

                  {viewingSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-8 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      >
                        <CheckCircle2 className="mx-auto mb-3 h-14 w-14 text-green-500" />
                      </motion.div>
                      <h4 className="mb-1 text-lg font-semibold text-brand-navy">
                        Viewing Booked!
                      </h4>
                      <p className="text-sm text-brand-slate">
                        We&apos;ll confirm your viewing within 2 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmitViewing)} className="space-y-4">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-brand-navy">
                          Your Name *
                        </label>
                        <input
                          {...register('name')}
                          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          placeholder="Full name"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-brand-navy">
                          Phone Number *
                        </label>
                        <input
                          {...register('phone')}
                          type="tel"
                          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          placeholder="+971 50 XXX XXXX"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-brand-navy">
                          Preferred Date *
                        </label>
                        <input
                          {...register('date')}
                          type="date"
                          min={todayStr}
                          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        />
                        {errors.date && (
                          <p className="mt-1 text-xs text-red-500">{errors.date.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-brand-navy">
                          Preferred Time *
                        </label>
                        <select
                          {...register('time')}
                          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                        >
                          <option value="">Select a time</option>
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        {errors.time && (
                          <p className="mt-1 text-xs text-red-500">{errors.time.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-brand-navy">
                          Message (Optional)
                        </label>
                        <textarea
                          {...register('message')}
                          rows={3}
                          className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                          placeholder="Any specific requirements..."
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-lg bg-brand-gold py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400 disabled:opacity-60"
                      >
                        {isSubmitting ? 'Booking...' : 'Book Viewing'}
                      </button>
                    </form>
                  )}
                </div>

                {/* Mortgage Calculator */}
                {property.dealType === 'sale' && (
                  <div className="rounded-xl bg-white p-6 shadow-card-lg">
                    <h3 className="mb-4 text-lg font-semibold text-brand-navy">
                      Mortgage Calculator
                    </h3>
                    <MortgageCalculator propertyPrice={property.price} />
                  </div>
                )}

                {/* Quick Info */}
                <div className="rounded-xl bg-white p-6 shadow-card-lg">
                  <h3 className="mb-4 text-lg font-semibold text-brand-navy">Quick Info</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-brand-slate">Property ID</span>
                      <span className="font-medium text-brand-navy">SHEFA-{property.id}</span>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-brand-slate">Listed</span>
                      <span className="font-medium text-brand-navy">
                        {daysAgo === 0 ? 'Today' : `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`}
                      </span>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-brand-slate">
                        <Eye className="h-3.5 w-3.5" /> Views
                      </span>
                      <span className="font-medium text-brand-navy">
                        {property.views.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-brand-slate">Status</span>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-xs font-medium',
                          property.status === 'available'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-amber-100 text-amber-700'
                        )}
                      >
                        {property.status.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                      </span>
                    </div>
                    <div className="h-px bg-gray-100" />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-brand-slate">Furnishing</span>
                      <span className="font-medium capitalize text-brand-navy">
                        {property.specs.furnished.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
