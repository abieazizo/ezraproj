'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { MapPin, Building2, DollarSign, Search, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const propertyTypes = [
  { value: '', label: 'All Types' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'villa', label: 'Villa' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'townhouse', label: 'Townhouse' },
  { value: 'office', label: 'Office' },
  { value: 'land', label: 'Land' },
  { value: 'retail', label: 'Retail' },
]

const budgetOptions = [
  { value: '', label: 'Any Budget' },
  { value: '0-500000', label: '< 500K' },
  { value: '500000-1000000', label: '500K – 1M' },
  { value: '1000000-3000000', label: '1M – 3M' },
  { value: '3000000-5000000', label: '3M – 5M' },
  { value: '5000000-999999999', label: '5M+' },
]

const floatingDots = [
  { top: '15%', left: '10%', delay: 0, size: 6 },
  { top: '25%', left: '80%', delay: 0.5, size: 4 },
  { top: '60%', left: '15%', delay: 1.0, size: 5 },
  { top: '45%', left: '85%', delay: 1.5, size: 3 },
  { top: '75%', left: '50%', delay: 2.0, size: 4 },
  { top: '35%', left: '45%', delay: 0.8, size: 5 },
]

export default function HeroSection() {
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [dealType, setDealType] = useState<'sale' | 'rent'>('sale')
  const [budget, setBudget] = useState('')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (location) params.set('search', location)
    if (propertyType) params.set('type', propertyType)
    params.set('deal', dealType)
    if (budget) {
      const [min, max] = budget.split('-')
      if (min) params.set('minPrice', min)
      if (max) params.set('maxPrice', max)
    }
    router.push(`/listings?${params.toString()}`)
  }

  return (
    <section className="relative h-[100svh] min-h-[700px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&auto=format&q=80"
        alt="Luxury property"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-hero-gradient" />

      {floatingDots.map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-brand-gold animate-float"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            opacity: 0.3,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-4 font-sans text-[13px] uppercase tracking-[0.15em] text-brand-gold"
        >
          Welcome to Shefa Real Estate
        </motion.p>

        <motion.h1
          className="font-display text-[40px] font-bold leading-[1.1] md:text-[64px]"
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="block text-white"
          >
            Find Your Dream
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="block text-brand-gold"
          >
            Property Today
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-[560px] text-lg text-white/80"
        >
          Discover premium residential and commercial properties across the UAE&apos;s most sought-after locations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 w-full max-w-[720px]"
        >
          <div className="rounded-xl bg-white p-1.5 shadow-card-lg">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-0">
              <div className="flex flex-1 items-center gap-2 px-3 py-2 md:border-r md:border-brand-navy/10">
                <MapPin className="h-[18px] w-[18px] shrink-0 text-brand-gold" />
                <div className="flex-1">
                  <label className="block text-[10px] font-medium uppercase tracking-wider text-brand-slate">
                    Location
                  </label>
                  <input
                    type="text"
                    placeholder="City, neighborhood, or building"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-transparent text-sm text-brand-navy placeholder:text-brand-slate/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-1 items-center gap-2 px-3 py-2 md:border-r md:border-brand-navy/10">
                <Building2 className="h-[18px] w-[18px] shrink-0 text-brand-gold" />
                <div className="flex-1">
                  <label className="block text-[10px] font-medium uppercase tracking-wider text-brand-slate">
                    Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-transparent text-sm text-brand-navy focus:outline-none"
                  >
                    {propertyTypes.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-1 px-3 py-2 md:border-r md:border-brand-navy/10">
                <div className="flex rounded-lg bg-brand-cream p-0.5">
                  <button
                    onClick={() => setDealType('sale')}
                    className={cn(
                      'rounded-md px-3 py-1.5 text-xs font-medium transition-all',
                      dealType === 'sale'
                        ? 'bg-brand-navy text-white'
                        : 'text-brand-navy/60 hover:text-brand-navy'
                    )}
                  >
                    For Sale
                  </button>
                  <button
                    onClick={() => setDealType('rent')}
                    className={cn(
                      'rounded-md px-3 py-1.5 text-xs font-medium transition-all',
                      dealType === 'rent'
                        ? 'bg-brand-navy text-white'
                        : 'text-brand-navy/60 hover:text-brand-navy'
                    )}
                  >
                    For Rent
                  </button>
                </div>
              </div>

              <div className="flex flex-1 items-center gap-2 px-3 py-2">
                <DollarSign className="h-[18px] w-[18px] shrink-0 text-brand-gold" />
                <div className="flex-1">
                  <label className="block text-[10px] font-medium uppercase tracking-wider text-brand-slate">
                    Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-transparent text-sm text-brand-navy focus:outline-none"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleSearch}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 font-semibold text-brand-navy transition-all hover:-translate-y-0.5 hover:bg-brand-gold/90 hover:shadow-gold md:w-[180px]"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 animate-bounce text-white/60" />
      </motion.div>
    </section>
  )
}
