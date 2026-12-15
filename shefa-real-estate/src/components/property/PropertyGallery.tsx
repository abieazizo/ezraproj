'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X, Camera } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PropertyGalleryProps {
  images: string[]
  title: string
}

function Lightbox({
  images,
  title,
  initialIndex,
  onClose,
}: {
  images: string[]
  title: string
  initialIndex: number
  onClose: () => void
}) {
  const [current, setCurrent] = useState(initialIndex)

  const goNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length)
  }, [images.length])

  const goPrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
  }, [images.length])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, goNext, goPrev])

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black/95" onClick={onClose}>
      <div className="flex items-center justify-between px-4 py-3">
        <span className="text-sm text-white/70">
          {current + 1} / {images.length}
        </span>
        <button
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close gallery"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={goPrev}
          className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="relative h-[70vh] w-full max-w-5xl">
          <Image
            src={images[current]}
            alt={`${title} - Photo ${current + 1}`}
            fill
            className="object-contain"
            sizes="90vw"
            priority
          />
        </div>

        <button
          onClick={goNext}
          className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          aria-label="Next photo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4" onClick={(e) => e.stopPropagation()}>
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              'relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-md transition-all',
              i === current ? 'ring-2 ring-brand-gold' : 'opacity-50 hover:opacity-80'
            )}
          >
            <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  )
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = ''
  }

  const displayImages = images.slice(0, 5)
  const mainImage = displayImages[0]
  const gridImages = displayImages.slice(1, 5)

  return (
    <>
      {/* Desktop grid */}
      <div className="hidden gap-2 md:flex" style={{ height: 520 }}>
        <button
          onClick={() => openLightbox(0)}
          className="relative h-full w-[60%] cursor-pointer overflow-hidden rounded-l-xl"
        >
          <Image
            src={mainImage}
            alt={`${title} - Main`}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
            sizes="60vw"
            priority
          />
        </button>

        <div className="grid w-[40%] grid-cols-2 grid-rows-2 gap-2">
          {gridImages.map((img, i) => (
            <button
              key={i}
              onClick={() => openLightbox(i + 1)}
              className={cn(
                'relative cursor-pointer overflow-hidden',
                i === 1 && 'rounded-tr-xl',
                i === 3 && 'rounded-br-xl'
              )}
            >
              <Image
                src={img}
                alt={`${title} - Photo ${i + 2}`}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes="20vw"
              />
              {i === gridImages.length - 1 && images.length > 5 && (
                <div className="absolute inset-0 flex items-center justify-center bg-brand-navy/60 text-white transition-colors hover:bg-brand-navy/50">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Camera className="h-5 w-5" />
                    View All {images.length} Photos
                  </div>
                </div>
              )}
            </button>
          ))}
          {gridImages.length < 4 &&
            Array.from({ length: 4 - gridImages.length }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-brand-cream" />
            ))}
        </div>
      </div>

      {/* Mobile swiper */}
      <div className="relative md:hidden">
        <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => openLightbox(i)}
              className="relative h-[300px] w-[85vw] flex-shrink-0 snap-center overflow-hidden rounded-xl first:ml-4 last:mr-4"
            >
              <Image
                src={img}
                alt={`${title} - Photo ${i + 1}`}
                fill
                className="object-cover"
                sizes="85vw"
                priority={i === 0}
              />
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          {images.slice(0, 8).map((_, i) => (
            <div
              key={i}
              className={cn('h-1.5 rounded-full', i === 0 ? 'w-4 bg-brand-gold' : 'w-1.5 bg-brand-navy/20')}
            />
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox images={images} title={title} initialIndex={lightboxIndex} onClose={closeLightbox} />
      )}
    </>
  )
}
