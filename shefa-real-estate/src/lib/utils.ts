import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Property, FilterState } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, currency: string, priceUnit: string): string {
  const formatted = new Intl.NumberFormat('en-US').format(price)
  const suffix = priceUnit === 'per-year' ? '/yr' : priceUnit === 'per-month' ? '/mo' : ''
  return `${currency} ${formatted}${suffix}`
}

export function formatArea(sqm: number): string {
  return `${new Intl.NumberFormat('en-US').format(sqm)} sqm`
}

export function formatBeds(n: number): string {
  return n === 0 ? 'Studio' : `${n} Bed${n > 1 ? 's' : ''}`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

let _listings: Property[] | null = null

function getListings(): Property[] {
  if (!_listings) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    _listings = require('@/data/listings').listings as Property[]
  }
  return _listings!
}

export function getPropertyById(id: string): Property | undefined {
  return getListings().find(p => p.id === id || p.slug === id)
}

export function getPropertiesByFilter(filters: Partial<FilterState>): Property[] {
  let results = [...getListings()]

  if (filters.dealType && filters.dealType !== 'all') {
    results = results.filter(p => p.dealType === filters.dealType)
  }
  if (filters.type && filters.type.length > 0) {
    results = results.filter(p => filters.type!.includes(p.type))
  }
  if (filters.minPrice) {
    results = results.filter(p => p.price >= filters.minPrice!)
  }
  if (filters.maxPrice) {
    results = results.filter(p => p.price <= filters.maxPrice!)
  }
  if (filters.minBeds) {
    results = results.filter(p => p.specs.bedrooms >= filters.minBeds!)
  }
  if (filters.minBaths) {
    results = results.filter(p => p.specs.bathrooms >= filters.minBaths!)
  }
  if (filters.minArea) {
    results = results.filter(p => p.specs.area >= filters.minArea!)
  }
  if (filters.maxArea) {
    results = results.filter(p => p.specs.area <= filters.maxArea!)
  }
  if (filters.amenities && filters.amenities.length > 0) {
    results = results.filter(p =>
      filters.amenities!.every(a => p.amenities.includes(a))
    )
  }
  if (filters.furnished && filters.furnished.length > 0) {
    results = results.filter(p => filters.furnished!.includes(p.specs.furnished))
  }
  if (filters.city) {
    results = results.filter(p =>
      p.location.city.toLowerCase().includes(filters.city!.toLowerCase()) ||
      p.location.neighborhood.toLowerCase().includes(filters.city!.toLowerCase())
    )
  }

  switch (filters.sortBy) {
    case 'price-asc':
      results.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      results.sort((a, b) => b.price - a.price)
      break
    case 'popular':
      results.sort((a, b) => b.views - a.views)
      break
    case 'newest':
    default:
      results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      break
  }

  return results
}

export function getFeaturedProperties(limit = 6): Property[] {
  return getListings().filter(p => p.featured).slice(0, limit)
}

export function getRelatedProperties(property: Property): Property[] {
  if (property.similarIds && property.similarIds.length > 0) {
    return property.similarIds
      .map(id => getPropertyById(id))
      .filter((p): p is Property => p !== undefined)
  }
  return getListings()
    .filter(p => p.id !== property.id && p.type === property.type)
    .slice(0, 3)
}

export function searchProperties(query: string): Property[] {
  const q = query.toLowerCase()
  return getListings().filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.location.neighborhood.toLowerCase().includes(q) ||
    p.location.city.toLowerCase().includes(q) ||
    p.location.address.toLowerCase().includes(q) ||
    p.type.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  )
}
