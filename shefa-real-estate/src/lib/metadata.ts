import type { Metadata } from 'next'
import type { Property } from '@/types'

export function generatePropertyMeta(property: Property): Metadata {
  const title = `${property.specs.bedrooms === 0 ? 'Studio' : `${property.specs.bedrooms}BR`} ${property.type.charAt(0).toUpperCase() + property.type.slice(1)} in ${property.location.neighborhood} | Shefa Real Estate`
  const description = property.description.slice(0, 155) + (property.description.length > 155 ? '...' : '')

  return {
    title,
    description,
    keywords: [
      property.type,
      property.location.neighborhood,
      property.location.city,
      property.dealType === 'sale' ? 'for sale' : 'for rent',
      ...property.amenities.slice(0, 5),
    ],
    openGraph: {
      title,
      description,
      images: [{ url: property.coverImage, width: 1200, height: 630, alt: property.title }],
      type: 'website',
      siteName: 'Shefa Real Estate',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [property.coverImage],
    },
  }
}

export function generatePageMeta(page: string, description: string): Metadata {
  return {
    title: page,
    description,
    openGraph: {
      title: `${page} | Shefa Real Estate`,
      description,
      type: 'website',
      siteName: 'Shefa Real Estate',
    },
  }
}
