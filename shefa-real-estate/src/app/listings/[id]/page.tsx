import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { properties } from '@/data/listings'
import type { Property } from '@/types'
import { formatPrice } from '@/lib/utils'
import { PropertyDetailClient } from './PropertyDetailClient'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return properties.map((property: Property) => ({
    id: property.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const property = properties.find((p: Property) => p.id === id)
  if (!property) return { title: 'Property Not Found' }

  const title = `${property.title} | Shefa Real Estate`
  const description = property.description.substring(0, 155)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: property.coverImage, width: 1200, height: 630 }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [property.coverImage],
    },
    keywords: [
      property.type,
      property.location.neighborhood,
      property.location.city,
      property.dealType === 'sale' ? 'for sale' : 'for rent',
      ...property.amenities.slice(0, 5),
    ],
  }
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params
  const property = properties.find((p: Property) => p.id === id)

  if (!property) {
    notFound()
  }

  const similarProperties = (property.similarIds || [])
    .map((sid: string) => properties.find((p: Property) => p.id === sid))
    .filter(Boolean) as Property[]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: `https://shefa.ae/listings/${property.id}`,
    image: property.images,
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: property.currency,
      availability: property.status === 'available' ? 'InStock' : 'SoldOut',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location.address,
      addressLocality: property.location.neighborhood,
      addressRegion: property.location.city,
      addressCountry: property.location.country,
    },
    numberOfRooms: property.specs.bedrooms,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.specs.area,
      unitCode: 'MTK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: property.location.lat,
      longitude: property.location.lng,
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PropertyDetailClient
        property={property}
        similarProperties={similarProperties}
      />
    </>
  )
}
