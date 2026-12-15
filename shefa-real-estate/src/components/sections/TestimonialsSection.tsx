'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeader } from '@/components/ui-custom/SectionHeader'
import { testimonials } from '@/data/testimonials'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function TestimonialsSection() {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Client Stories"
          title="What Our Clients Say"
          align="center"
          subtitle="Hear from those who found their dream property with Shefa"
        />

        <div className="relative mt-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{
              clickable: true,
              bulletActiveClass: 'swiper-pagination-bullet-active !bg-brand-gold',
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="relative rounded-xl bg-white p-8 shadow-card">
                  <span className="absolute left-6 top-4 font-display text-[80px] leading-none text-brand-gold/15">
                    &ldquo;
                  </span>

                  <div className="mb-4 flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-brand-gold text-brand-gold"
                      />
                    ))}
                  </div>

                  <p className="relative z-10 font-display text-base italic leading-relaxed text-brand-navy">
                    &ldquo;{t.content}&rdquo;
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={t.photo}
                        alt={t.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-brand-navy">
                        {t.name}
                      </p>
                      <p className="text-xs text-brand-slate">
                        {t.role} · {t.propertyType} in {t.location}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-brand-navy/10 bg-white p-2 shadow-card transition-all hover:border-brand-gold hover:shadow-gold lg:flex"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-brand-navy" />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-brand-navy/10 bg-white p-2 shadow-card transition-all hover:border-brand-gold hover:shadow-gold lg:flex"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-brand-navy" />
          </button>
        </div>
      </div>
    </section>
  )
}
