'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface RealisationsCarouselProps {
  images: string[]
  title: string
}

export default function RealisationsCarousel({ images, title }: RealisationsCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <div className="p-8 md:p-10">
      {/* Header identique à Description */}
      <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold bg-[#93C166]/12 text-[#326C4A] border border-[#93C166]/25 mb-5">
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-6 6.75h.008v.008H12v-.008zM12 18.75h.008v.008H12v-.008zm-6 0h.008v.008H6v-.008zm-2.25 0h.008v.008H3.75v-.008z" />
        </svg>
        Réalisations
      </div>
      <h3 className="text-2xl font-semibold text-black/90 tracking-tight mb-4">Nos réalisations</h3>
      
      {images.length > 0 ? (
        <div className="realisationsCarouselWrapper">
            {/* Flèche précédente */}
            <button
              className="realisationsCarouselNavButton realisationsCarouselNavButtonPrev"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Slide précédente"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>

            {/* Carrousel Swiper */}
            <div className="realisationsCarouselContainer">
              <Swiper
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                }}
                modules={[Navigation, Pagination, A11y, Keyboard]}
                centeredSlides={true}
                slidesPerView="auto"
                spaceBetween={24}
                loop={images.length > 1}
                speed={450}
                grabCursor
                keyboard={{ enabled: true }}
                a11y={{ enabled: true }}
                pagination={{ el: '.realisationsCarouselPagination', clickable: true }}
                className="realisationsSwiper"
                breakpoints={{
                  320: {
                    spaceBetween: 12,
                  },
                  768: {
                    spaceBetween: 16,
                  },
                  1024: {
                    spaceBetween: 20,
                  },
                }}
              >
                {images.map((image, index) => (
                  <SwiperSlide key={index} className="realisationsSwiperSlide">
                    <div className="realisationsCarouselCard">
                      <div className="realisationsCarouselImageWrapper">
                        <Image
                          src={image}
                          alt={`Réalisation ${index + 1} - ${title}`}
                          fill
                          className="realisationsCarouselImage"
                          sizes="(max-width: 768px) 85vw, (max-width: 1024px) 70vw, 820px"
                          quality={90}
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Pagination (bullets premium) */}
            <div className="realisationsCarouselPagination"></div>

            {/* Flèche suivante */}
            <button
              className="realisationsCarouselNavButton realisationsCarouselNavButtonNext"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Slide suivante"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="metierGalleryGrid">
            <div className="metierGalleryCard metierGalleryPlaceholder">
              <div className="metierGalleryPlaceholderContent">
                <svg className="metierGalleryPlaceholderIcon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-6 6.75h.008v.008H12v-.008zM12 18.75h.008v.008H12v-.008zm-6 0h.008v.008H6v-.008zm-2.25 0h.008v.008H3.75v-.008z" />
                </svg>
                <p className="metierGalleryPlaceholderText">Réalisations à venir</p>
              </div>
            </div>
          </div>
        )}
    </div>
  )
}
