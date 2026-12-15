'use client'

import { useCallback, useMemo } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import type { FilterState, PropertyType, DealType } from '@/types'
import { getPropertiesByFilter } from '@/lib/utils'

const defaultFilters: FilterState = {
  dealType: 'all',
  type: [],
  minPrice: 0,
  maxPrice: 0,
  minBeds: 0,
  minBaths: 0,
  minArea: 0,
  maxArea: 0,
  amenities: [],
  furnished: [],
  city: '',
  sortBy: 'newest',
}

function parseFiltersFromParams(params: URLSearchParams): FilterState {
  return {
    dealType: (params.get('deal') as DealType | 'all') || 'all',
    type: params.get('type') ? params.get('type')!.split(',') as PropertyType[] : [],
    minPrice: Number(params.get('minPrice')) || 0,
    maxPrice: Number(params.get('maxPrice')) || 0,
    minBeds: Number(params.get('minBeds')) || 0,
    minBaths: Number(params.get('minBaths')) || 0,
    minArea: Number(params.get('minArea')) || 0,
    maxArea: Number(params.get('maxArea')) || 0,
    amenities: params.get('amenities') ? params.get('amenities')!.split(',') : [],
    furnished: params.get('furnished') ? params.get('furnished')!.split(',') : [],
    city: params.get('city') || '',
    sortBy: (params.get('sortBy') as FilterState['sortBy']) || 'newest',
  }
}

function filtersToParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.dealType !== 'all') params.set('deal', filters.dealType)
  if (filters.type.length > 0) params.set('type', filters.type.join(','))
  if (filters.minPrice > 0) params.set('minPrice', String(filters.minPrice))
  if (filters.maxPrice > 0) params.set('maxPrice', String(filters.maxPrice))
  if (filters.minBeds > 0) params.set('minBeds', String(filters.minBeds))
  if (filters.minBaths > 0) params.set('minBaths', String(filters.minBaths))
  if (filters.minArea > 0) params.set('minArea', String(filters.minArea))
  if (filters.maxArea > 0) params.set('maxArea', String(filters.maxArea))
  if (filters.amenities.length > 0) params.set('amenities', filters.amenities.join(','))
  if (filters.furnished.length > 0) params.set('furnished', filters.furnished.join(','))
  if (filters.city) params.set('city', filters.city)
  if (filters.sortBy !== 'newest') params.set('sortBy', filters.sortBy)
  return params
}

export function useFilters() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const filters = useMemo(() => parseFiltersFromParams(searchParams), [searchParams])

  const setFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    const updated = { ...parseFiltersFromParams(searchParams), [key]: value }
    const params = filtersToParams(updated)
    const qs = params.toString()
    router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false })
  }, [searchParams, router, pathname])

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false })
  }, [router, pathname])

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.dealType !== 'all') count++
    if (filters.type.length > 0) count++
    if (filters.minPrice > 0) count++
    if (filters.maxPrice > 0) count++
    if (filters.minBeds > 0) count++
    if (filters.minBaths > 0) count++
    if (filters.minArea > 0) count++
    if (filters.maxArea > 0) count++
    if (filters.amenities.length > 0) count++
    if (filters.furnished.length > 0) count++
    if (filters.city) count++
    return count
  }, [filters])

  const filteredProperties = useMemo(() => getPropertiesByFilter(filters), [filters])

  return {
    filters,
    setFilter,
    resetFilters,
    activeFilterCount,
    filteredProperties,
    totalCount: filteredProperties.length,
    hasActiveFilters: activeFilterCount > 0,
  }
}
