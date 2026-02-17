'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

type PreviewVariant = 'home' | 'recruitment' | 'contact'
type PreviewAlign = 'center' | 'end'

interface NavHoverPreviewProps {
  label: string
  href: string
  variant: PreviewVariant
  align?: PreviewAlign
}

export default function NavHoverPreview({ label, href, variant, align = 'center' }: NavHoverPreviewProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const openTimerRef = useRef<NodeJS.Timeout | null>(null)
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setMounted(true)
    
    // Détection desktop uniquement
    const checkDesktop = () => {
      if (typeof window === 'undefined') return
      return window.innerWidth >= 1024 // lg breakpoint
    }

    // Fermeture au clic outside
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    // Fermeture sur Escape
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen && checkDesktop()) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      openTimerRef.current = setTimeout(() => {
        setIsOpen(true)
      }, 100) // Delay 100ms
    }
  }

  const handleMouseLeave = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
      openTimerRef.current = null
    }
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 140) // Delay 140ms
  }

  const handleFocus = () => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      setIsOpen(true)
    }
  }

  const handleBlur = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 140)
  }

  // Rendu du sketch selon le variant
  const renderSketch = () => {
    switch (variant) {
      case 'home':
        return (
          <div className="p-3 space-y-2.5">
            {/* Grande zone "image" simplifiée (gradient soft) */}
            <div className="h-16 rounded-lg bg-gradient-to-br from-neutral-100 via-[#93C166]/8 to-neutral-50 border border-neutral-200/40 relative overflow-hidden">
              {/* Badge capsule en haut */}
              <div className="absolute top-2 left-2 h-3.5 w-20 rounded-full bg-white/90 border border-neutral-200/60 flex items-center gap-1 px-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#93C166]/40"></div>
                <div className="h-1 w-12 bg-neutral-300/50 rounded"></div>
              </div>
              {/* Titre en barres */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1">
                <div className="h-2 w-24 bg-neutral-800/60 rounded"></div>
              </div>
            </div>
            {/* 2 CTAs (vert + gris) */}
            <div className="flex gap-2 justify-center">
              <div className="h-4 w-20 rounded-md bg-[#93C166] flex items-center justify-center">
                <div className="h-1 w-12 bg-white/90 rounded"></div>
              </div>
              <div className="h-4 w-14 rounded-md border border-neutral-300/50 bg-white/80"></div>
            </div>
          </div>
        )
      
      case 'recruitment':
        return (
          <div className="p-3 space-y-2.5">
            {/* Titre large en barres */}
            <div className="space-y-1">
              <div className="h-3 w-32 bg-neutral-800/70 rounded"></div>
              <div className="h-1.5 w-40 bg-neutral-400/40 rounded"></div>
            </div>
            {/* CTA long vert + bloc carte à droite */}
            <div className="flex gap-2 items-start">
              <div className="flex-1 h-4.5 rounded-md bg-[#93C166] flex items-center justify-center">
                <div className="h-1 w-16 bg-white/90 rounded"></div>
              </div>
              <div className="w-12 h-16 rounded-md border border-neutral-200/50 bg-white/60"></div>
            </div>
          </div>
        )
      
      case 'contact':
        return (
          <div className="p-3 space-y-2.5">
            {/* Bloc formulaire simplifié (lignes) */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded border border-neutral-300/50 bg-white/80"></div>
              <div className="h-2.5 w-full rounded border border-neutral-300/50 bg-white/80"></div>
              <div className="h-2.5 w-3/4 rounded border border-neutral-300/50 bg-white/80"></div>
            </div>
            {/* CTA */}
            <div className="h-4 w-20 rounded-md bg-[#93C166] flex items-center justify-center mx-auto">
              <div className="h-1 w-14 bg-white/90 rounded"></div>
            </div>
            {/* Mini zone "map" */}
            <div className="h-8 rounded-md bg-neutral-100/80 border border-neutral-200/50"></div>
          </div>
        )
      
      default:
        return null
    }
  }

  // Données texte selon variant
  const previewData = {
    home: { title: 'Page d\'accueil', subtitle: 'Découvrir Façon de Fer' },
    recruitment: { title: 'Recrutement', subtitle: 'Voir les offres' },
    contact: { title: 'Nous contacter', subtitle: 'Demander un devis' },
  }

  const { title, subtitle } = previewData[variant]

  if (!mounted) return null

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={href}
        className="text-text-primary hover:text-accent font-medium transition-colors relative group/nav"
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        {label}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover/nav:w-full"></span>
      </Link>

      {/* Preview card - uniquement sur desktop */}
      {isOpen && typeof window !== 'undefined' && window.innerWidth >= 1024 && (
        <div
          className={`absolute top-full mt-3 w-[280px] max-w-[min(280px,calc(100vw-24px))] ${
            align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2'
          } z-50`}
          role="tooltip"
          aria-live="polite"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Card premium */}
          <div className="rounded-2xl border border-black/6 bg-white/92 backdrop-blur-sm shadow-xl animate-preview-in overflow-hidden">
            {/* Sketch */}
            <div className="bg-gradient-to-br from-white via-neutral-50/20 to-white">
              {renderSketch()}
            </div>
            
            {/* Texte sous le sketch */}
            <div className="px-4 pb-4 pt-3 space-y-0.5 border-t border-neutral-200/40 bg-white/60">
              <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
              <p className="text-xs text-neutral-500">{subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
