'use client'

import { useEffect, useRef, useState } from 'react'
import ProofCard from './ProofCard'

interface Preuve {
  title: string
  description: string
  icon: 'calendar' | 'engineering' | 'factory' | 'team' | 'certification'
}

interface ScrollingCardsProps {
  items: Preuve[]
}

export default function ScrollingCards({ items }: ScrollingCardsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [autoScrollPosition, setAutoScrollPosition] = useState(0)

  // Défilement automatique accéléré
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let scrollPosition = autoScrollPosition
    const scrollSpeed = 1.2 // Vitesse accélérée (augmentée de 0.3 à 1.2)
    let animationFrameId: number

    const scroll = () => {
      if (!isPaused && !isDragging) {
        scrollPosition += scrollSpeed
        
        // Calculer la largeur d'un set d'items
        const firstItem = container.querySelector('.scroll-item') as HTMLElement
        if (firstItem) {
          const itemWidth = firstItem.offsetWidth
          const gap = 24
          const setWidth = (itemWidth + gap) * items.length
          
          // Réinitialiser la position quand on arrive à la fin d'un set
          if (scrollPosition >= setWidth) {
            scrollPosition = 0
          }
          
          container.scrollLeft = scrollPosition
          setAutoScrollPosition(scrollPosition)
        }
      }
      
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [items, isPaused, isDragging, autoScrollPosition])

  // Gestion du drag & drop
  const handleMouseDown = (e: React.MouseEvent) => {
    // Ne pas activer le drag si on clique sur un lien ou un bouton
    const target = e.target as HTMLElement
    if (target.closest('a') || target.closest('button')) {
      return
    }

    const container = scrollContainerRef.current
    if (!container) return

    setIsDragging(true)
    setIsPaused(true)
    setStartX(e.pageX - container.offsetLeft)
    setScrollLeft(container.scrollLeft)
    container.style.cursor = 'grabbing'
    container.style.userSelect = 'none'
  }

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false)
      setIsPaused(false)
      const container = scrollContainerRef.current
      if (container) {
        container.style.cursor = 'grab'
        container.style.userSelect = 'auto'
        setAutoScrollPosition(container.scrollLeft)
      }
    }
  }

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false)
      const container = scrollContainerRef.current
      if (container) {
        container.style.cursor = 'grab'
        container.style.userSelect = 'auto'
        // Reprendre le défilement automatique depuis la position actuelle
        setAutoScrollPosition(container.scrollLeft)
        // Réactiver le défilement automatique après un court délai
        setTimeout(() => setIsPaused(false), 100)
      }
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    
    const container = scrollContainerRef.current
    if (!container) return

    e.preventDefault()
    const x = e.pageX - container.offsetLeft
    const walk = (x - startX) * 2.5 // Multiplicateur pour un défilement plus rapide et fluide
    container.scrollLeft = scrollLeft - walk
  }

  // Dupliquer les items pour un défilement infini (3 sets)
  const duplicatedItems = [...items, ...items, ...items]

  return (
    <div className="relative -mx-4 px-4 py-4">
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-hidden scrollbar-hide cursor-grab active:cursor-grabbing select-none py-2"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {duplicatedItems.map((item, index) => (
          <div 
            key={index} 
            className="scroll-item flex-shrink-0 pointer-events-auto"
            style={{
              width: '100%',
              minWidth: '320px',
              maxWidth: '320px',
            }}
          >
            <ProofCard
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          </div>
        ))}
      </div>
      
      {/* Masques pour un effet de fondu sur les bords latéraux uniquement */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background-light via-background-light to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background-light via-background-light to-transparent pointer-events-none z-10" />
    </div>
  )
}

