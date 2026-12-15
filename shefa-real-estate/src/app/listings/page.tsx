'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight,
  SlidersHorizontal,
  Grid3X3,
  LayoutGrid,
  List,
  X,
  Home,
} from 'lucide-react'
import { properties as listings } from '@/data/listings'
import { PropertyCard } from '@/components/ui-custom/PropertyCard'
import { PropertyCardSkeleton } from '@/components/ui-custom/PropertyCardSkeleton'
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type { Property, PropertyType, DealType } from '@/types'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const PROPERTY_TYPES: { value: PropertyType; label: string; icon: string }[] = [
  { value: 'apartment', label: 'Apartment', icon: '🏢' },
  { value: 'villa', label: 'Villa', icon: '🏰' },
  { value: 'penthouse', label: 'Penthouse', icon: '🌆' },
  { value: 'townhouse', label: 'Townhouse', icon: '🏘️' },
  { value: 'office', label: 'Office', icon: '💼' },
  { value: 'land', label: 'Land', icon: '🌍' },
  { value: 'retail', label: 'Retail', icon: '🏪' },
]

const BEDROOM_OPTIONS = [
  { value: 0, label: 'Studio' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
  { value: 5, label: '5+' },
]

const BATHROOM_OPTIONS = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4+' },
]

const AMENITY_OPTIONS = [
  'Pool', 'Gym', 'Sea View', 'Parking', '24/7 Security', 'Private Garden',
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

const ITEMS_PER_PAGE = 12

type ViewMode = 'grid-3' | 'grid-2' | 'list'

function getTypeCount(type: PropertyType, dealFilter: string): number {
  return listings.filter(
    (p: Property) => p.type === type && (dealFilter === 'all' || p.dealType === dealFilter)
  ).length
}

function FilterSidebar({
  dealType,
  setDealType,
  selectedTypes,
  toggleType,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minBeds,
  setMinBeds,
  minBaths,
  setMinBaths,
  selectedAmenities,
  toggleAmenity,
  sortBy,
  setSortBy,
  resetFilters,
  activeFilterCount,
}: {
  dealType: string
  setDealType: (v: string) => void
  selectedTypes: PropertyType[]
  toggleType: (t: PropertyType) => void
  minPrice: number
  setMinPrice: (v: number) => void
  maxPrice: number
  setMaxPrice: (v: number) => void
  minBeds: number
  setMinBeds: (v: number) => void
  minBaths: number
  setMinBaths: (v: number) => void
  selectedAmenities: string[]
  toggleAmenity: (a: string) => void
  sortBy: string
  setSortBy: (v: string) => void
  resetFilters: () => void
  activeFilterCount: number
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-brand-navy">Filters</h3>
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-brand-navy">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs font-medium text-brand-gold hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Sort */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Sort By
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-brand-navy focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Deal Type */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Deal Type
        </label>
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-gray-100 p-1">
          {(['sale', 'rent'] as const).map((dt) => (
            <button
              key={dt}
              onClick={() => setDealType(dealType === dt ? 'all' : dt)}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium transition-all',
                dealType === dt
                  ? 'bg-brand-gold text-brand-navy shadow-sm'
                  : 'text-brand-slate hover:text-brand-navy'
              )}
            >
              For {dt === 'sale' ? 'Sale' : 'Rent'}
            </button>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Property Type
        </label>
        <div className="space-y-1.5">
          {PROPERTY_TYPES.map((pt) => {
            const count = getTypeCount(pt.value, dealType)
            return (
              <label
                key={pt.value}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-brand-cream"
              >
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(pt.value)}
                  onChange={() => toggleType(pt.value)}
                  className="h-4 w-4 rounded border-gray-300 text-brand-gold focus:ring-brand-gold"
                />
                <span className="text-sm">
                  {pt.icon} {pt.label}
                </span>
                <span className="ml-auto text-xs text-brand-slate">({count})</span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Price Range (AED)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice || ''}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
          />
          <span className="text-brand-slate">–</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice || ''}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {[
            { label: 'Any', min: 0, max: 0 },
            { label: '< 500K', min: 0, max: 500000 },
            { label: '500K–1M', min: 500000, max: 1000000 },
            { label: '1M–3M', min: 1000000, max: 3000000 },
            { label: '3M+', min: 3000000, max: 0 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setMinPrice(preset.min)
                setMaxPrice(preset.max)
              }}
              className={cn(
                'rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors',
                minPrice === preset.min && maxPrice === preset.max
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-gray-100 text-brand-slate hover:bg-gray-200'
              )}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bedrooms */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Bedrooms
        </label>
        <div className="flex flex-wrap gap-1.5">
          {BEDROOM_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setMinBeds(minBeds === opt.value ? -1 : opt.value)}
              className={cn(
                'rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                minBeds === opt.value
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-gray-100 text-brand-slate hover:bg-gray-200'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Bathrooms
        </label>
        <div className="flex flex-wrap gap-1.5">
          {BATHROOM_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setMinBaths(minBaths === opt.value ? -1 : opt.value)}
              className={cn(
                'rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                minBaths === opt.value
                  ? 'bg-brand-gold text-brand-navy'
                  : 'bg-gray-100 text-brand-slate hover:bg-gray-200'
              )}
            >
              {opt.label}+
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Amenities
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {AMENITY_OPTIONS.map((amenity) => (
            <label
              key={amenity}
              className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 hover:bg-brand-cream"
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-3.5 w-3.5 rounded border-gray-300 text-brand-gold focus:ring-brand-gold"
              />
              <span className="text-xs">{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ListingsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  // Filter state
  const [dealType, setDealType] = useState<string>(searchParams.get('deal') || 'all')
  const [selectedTypes, setSelectedTypes] = useState<PropertyType[]>(() => {
    const t = searchParams.get('type')
    return t ? (t.split(',') as PropertyType[]) : []
  })
  const [minPrice, setMinPrice] = useState<number>(Number(searchParams.get('minPrice')) || 0)
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('maxPrice')) || 0)
  const [minBeds, setMinBeds] = useState<number>(Number(searchParams.get('minBeds')) || -1)
  const [minBaths, setMinBaths] = useState<number>(Number(searchParams.get('minBaths')) || -1)
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(() => {
    const a = searchParams.get('amenities')
    return a ? a.split(',') : []
  })
  const [sortBy, setSortBy] = useState<string>(searchParams.get('sort') || 'newest')
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<ViewMode>('grid-3')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem('shefa_view_mode')
      if (saved) setViewMode(saved as ViewMode)
    } catch {}
  }, [])

  // Sync filters to URL
  useEffect(() => {
    if (!mounted) return
    const params = new URLSearchParams()
    if (dealType !== 'all') params.set('deal', dealType)
    if (selectedTypes.length) params.set('type', selectedTypes.join(','))
    if (minPrice) params.set('minPrice', String(minPrice))
    if (maxPrice) params.set('maxPrice', String(maxPrice))
    if (minBeds >= 0) params.set('minBeds', String(minBeds))
    if (minBaths >= 0) params.set('minBaths', String(minBaths))
    if (selectedAmenities.length) params.set('amenities', selectedAmenities.join(','))
    if (sortBy !== 'newest') params.set('sort', sortBy)
    const qs = params.toString()
    router.replace(qs ? `/listings?${qs}` : '/listings', { scroll: false })
  }, [dealType, selectedTypes, minPrice, maxPrice, minBeds, minBaths, selectedAmenities, sortBy, mounted, router])

  const toggleType = useCallback((t: PropertyType) => {
    setSelectedTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    )
    setCurrentPage(1)
  }, [])

  const toggleAmenity = useCallback((a: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    )
    setCurrentPage(1)
  }, [])

  const resetFilters = useCallback(() => {
    setDealType('all')
    setSelectedTypes([])
    setMinPrice(0)
    setMaxPrice(0)
    setMinBeds(-1)
    setMinBaths(-1)
    setSelectedAmenities([])
    setSortBy('newest')
    setCurrentPage(1)
  }, [])

  const activeFilterCount = useMemo(() => {
    let c = 0
    if (dealType !== 'all') c++
    c += selectedTypes.length
    if (minPrice > 0) c++
    if (maxPrice > 0) c++
    if (minBeds >= 0) c++
    if (minBaths >= 0) c++
    c += selectedAmenities.length
    return c
  }, [dealType, selectedTypes, minPrice, maxPrice, minBeds, minBaths, selectedAmenities])

  const filteredProperties = useMemo(() => {
    let result = [...listings]

    if (dealType !== 'all') {
      result = result.filter((p) => p.dealType === dealType)
    }
    if (selectedTypes.length > 0) {
      result = result.filter((p) => selectedTypes.includes(p.type))
    }
    if (minPrice > 0) {
      result = result.filter((p) => p.price >= minPrice)
    }
    if (maxPrice > 0) {
      result = result.filter((p) => p.price <= maxPrice)
    }
    if (minBeds >= 0) {
      result = result.filter((p) => p.specs.bedrooms >= minBeds)
    }
    if (minBaths >= 0) {
      result = result.filter((p) => p.specs.bathrooms >= minBaths)
    }
    if (selectedAmenities.length > 0) {
      result = result.filter((p) =>
        selectedAmenities.every((a) => p.amenities.includes(a))
      )
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'popular':
        result.sort((a, b) => b.views - a.views)
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    return result
  }, [dealType, selectedTypes, minPrice, maxPrice, minBeds, minBaths, selectedAmenities, sortBy])

  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE)
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  )

  const handleViewChange = (mode: ViewMode) => {
    setViewMode(mode)
    try {
      localStorage.setItem('shefa_view_mode', mode)
    } catch {}
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 280, behavior: 'smooth' })
  }

  const filterProps = {
    dealType,
    setDealType: (v: string) => { setDealType(v); setCurrentPage(1) },
    selectedTypes,
    toggleType,
    minPrice,
    setMinPrice: (v: number) => { setMinPrice(v); setCurrentPage(1) },
    maxPrice,
    setMaxPrice: (v: number) => { setMaxPrice(v); setCurrentPage(1) },
    minBeds,
    setMinBeds: (v: number) => { setMinBeds(v); setCurrentPage(1) },
    minBaths,
    setMinBaths: (v: number) => { setMinBaths(v); setCurrentPage(1) },
    selectedAmenities,
    toggleAmenity,
    sortBy,
    setSortBy: (v: string) => { setSortBy(v); setCurrentPage(1) },
    resetFilters,
    activeFilterCount,
  }

  const renderPageNumbers = () => {
    const pages: (number | string)[] = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      pages.push(1)
      if (currentPage > 3) pages.push('...')
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        pages.push(i)
      }
      if (currentPage < totalPages - 2) pages.push('...')
      pages.push(totalPages)
    }
    return pages
  }

  return (
    <>
      {/* Mini Hero */}
      <section className="bg-brand-navy pb-8 pt-32">
        <div className="mx-auto max-w-7xl px-4">
          <nav className="mb-4 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="flex items-center gap-1 hover:text-white/80">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-white">Listings</span>
          </nav>
          <h1 className="font-display text-4xl font-bold text-white md:text-5xl">
            Property Listings
          </h1>
          <p className="mt-2 text-white/60">
            Showing {filteredProperties.length} propert{filteredProperties.length === 1 ? 'y' : 'ies'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden w-[280px] shrink-0 lg:block">
              <div className="sticky top-[88px] rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <FilterSidebar {...filterProps} />
              </div>
            </aside>

            {/* Main Area */}
            <div className="min-w-0 flex-1">
              {/* Top Bar */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-brand-slate">
                  <span className="font-semibold text-brand-navy">{filteredProperties.length}</span>{' '}
                  Properties Found
                </p>

                <div className="flex items-center gap-2">
                  {/* Mobile Filter Button */}
                  <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                    <SheetTrigger asChild>
                      <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-brand-navy lg:hidden">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                        {activeFilterCount > 0 && (
                          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-brand-navy">
                            {activeFilterCount}
                          </span>
                        )}
                      </button>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
                      <SheetHeader>
                        <SheetTitle>Filter Properties</SheetTitle>
                      </SheetHeader>
                      <div className="mt-4 pb-6">
                        <FilterSidebar {...filterProps} />
                        <button
                          onClick={() => setMobileFiltersOpen(false)}
                          className="mt-6 w-full rounded-lg bg-brand-gold py-3 text-sm font-semibold text-brand-navy"
                        >
                          Show {filteredProperties.length} Results
                        </button>
                      </div>
                    </SheetContent>
                  </Sheet>

                  {/* View Toggles */}
                  <div className="hidden items-center gap-1 rounded-lg border border-gray-200 p-1 md:flex">
                    <button
                      onClick={() => handleViewChange('grid-3')}
                      className={cn(
                        'rounded-md p-1.5 transition-colors',
                        viewMode === 'grid-3'
                          ? 'bg-brand-navy text-white'
                          : 'text-brand-slate hover:text-brand-navy'
                      )}
                      title="Grid 3 columns"
                    >
                      <Grid3X3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleViewChange('grid-2')}
                      className={cn(
                        'rounded-md p-1.5 transition-colors',
                        viewMode === 'grid-2'
                          ? 'bg-brand-navy text-white'
                          : 'text-brand-slate hover:text-brand-navy'
                      )}
                      title="Grid 2 columns"
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleViewChange('list')}
                      className={cn(
                        'rounded-md p-1.5 transition-colors',
                        viewMode === 'list'
                          ? 'bg-brand-navy text-white'
                          : 'text-brand-slate hover:text-brand-navy'
                      )}
                      title="List view"
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Results */}
              {!mounted ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
                    <PropertyCardSkeleton key={i} />
                  ))}
                </div>
              ) : paginatedProperties.length === 0 ? (
                /* Empty State */
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 120 120"
                    fill="none"
                    className="mb-6 opacity-40"
                  >
                    <rect x="20" y="40" width="80" height="60" rx="4" stroke="#0A1628" strokeWidth="2" fill="none" />
                    <path d="M20 55L60 35L100 55" stroke="#0A1628" strokeWidth="2" fill="none" />
                    <rect x="45" y="65" width="16" height="20" rx="2" stroke="#C9A84C" strokeWidth="2" fill="none" />
                    <circle cx="90" cy="30" r="18" stroke="#C9A84C" strokeWidth="2" fill="none" />
                    <line x1="103" y1="43" x2="115" y2="55" stroke="#C9A84C" strokeWidth="2" />
                  </svg>
                  <h3 className="mb-2 text-xl font-semibold text-brand-navy">
                    No properties match your filters
                  </h3>
                  <p className="mb-6 max-w-md text-sm text-brand-slate">
                    Try adjusting your search criteria or browse all our available listings.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="rounded-lg bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className={cn(
                    'grid gap-6',
                    viewMode === 'grid-3' && 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
                    viewMode === 'grid-2' && 'grid-cols-1 md:grid-cols-2',
                    viewMode === 'list' && 'grid-cols-1'
                  )}
                >
                  <AnimatePresence mode="popLayout">
                    {paginatedProperties.map((property, i) => (
                      <motion.div
                        key={property.id}
                        variants={fadeInUp}
                        custom={i}
                        layout
                      >
                        <PropertyCard
                          property={property}
                          variant={viewMode === 'list' ? 'horizontal' : 'default'}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-1.5">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-brand-navy transition-colors hover:bg-brand-cream disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    ←
                  </button>
                  {renderPageNumbers().map((page, i) =>
                    typeof page === 'string' ? (
                      <span key={`dots-${i}`} className="px-2 text-brand-slate">
                        ...
                      </span>
                    ) : (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={cn(
                          'h-10 w-10 rounded-lg text-sm font-medium transition-colors',
                          currentPage === page
                            ? 'bg-brand-gold text-brand-navy'
                            : 'text-brand-navy hover:bg-brand-cream'
                        )}
                      >
                        {page}
                      </button>
                    )
                  )}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-brand-navy transition-colors hover:bg-brand-cream disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    →
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
