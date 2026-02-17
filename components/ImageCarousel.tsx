'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

interface ImageCarouselProps {
  images: string[]
  className?: string
  autoScrollSpeed?: number
}

export default function ImageCarousel({ 
  images, 
  className = '',
  autoScrollSpeed = 1.5 
}: ImageCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const scrollPositionRef = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container || images.length === 0) return

    let scrollPosition = scrollPositionRef.current
    let animationFrameId: number

    const scroll = () => {
      if (!isPaused && container) {
        scrollPosition += autoScrollSpeed
        
        const firstImage = container.querySelector('.carousel-image') as HTMLElement
        if (firstImage) {
          const imageWidth = firstImage.offsetWidth
          const gap = 16 // gap-4 = 16px
          const totalWidth = (imageWidth + gap) * images.length
          
          if (scrollPosition >= totalWidth) {
            scrollPosition = 0
          }
          
          container.scrollLeft = scrollPosition
          scrollPositionRef.current = scrollPosition
        }
      }
      
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [images, isPaused, autoScrollSpeed])

  const handleImageHover = (index: number) => {
    setIsPaused(true)
    setSelectedIndex(index)
  }

  const handleImageLeave = () => {
    setIsPaused(false)
    setSelectedIndex(null)
  }

  const handleImageClick = (index: number) => {
    setSelectedIndex(index)
    setIsPaused(true)
    // Optionnel : ouvrir l'image en grand ou faire une action
  }

  // Dupliquer les images pour un effet infini
  const duplicatedImages = [...images, ...images, ...images]

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-hidden scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {duplicatedImages.map((image, index) => {
          const originalIndex = index % images.length
          const isSelected = selectedIndex === originalIndex
          
          return (
            <div
              key={`${image}-${index}`}
              className="carousel-image flex-shrink-0 relative group cursor-pointer transition-all duration-300"
              style={{
                width: '400px',
                height: '300px',
              }}
              onMouseEnter={() => handleImageHover(originalIndex)}
              onMouseLeave={handleImageLeave}
              onClick={() => handleImageClick(originalIndex)}
            >
              <div
                className={`relative w-full h-full rounded-lg overflow-hidden transition-all duration-300 ${
                  isSelected ? 'ring-4 ring-accent scale-105 shadow-2xl z-20' : 'ring-2 ring-transparent hover:ring-accent/50'
                }`}
              >
                <Image
                  src={image}
                  alt={`Image ${originalIndex + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                  sizes="400px"
                  unoptimized
                />
                
                {/* Overlay au survol */}
                <div
                  className={`absolute inset-0 bg-black/0 transition-all duration-300 ${
                    isSelected ? 'bg-black/20' : 'group-hover:bg-black/10'
                  }`}
                />
                
                {/* Indicateur de sélection */}
                {isSelected && (
                  <div className="absolute top-2 right-2 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Sélectionné
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Masques pour effet de fondu sur les bords */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white to-transparent pointer-events-none z-10" />
    </div>
  )
}

