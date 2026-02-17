'use client'

import { useEffect, useState, useRef } from 'react'
import { createPortal } from 'react-dom'
import HomeHeroPreviewSkeleton from './nav/HomeHeroPreviewSkeleton'
import RecruitmentPreviewSkeleton from './nav/RecruitmentPreviewSkeleton'
import ContactPreviewSkeleton from './nav/ContactPreviewSkeleton'

if (typeof window === 'undefined') {
  // SSR: retourner null
}

interface NavPreviewPortalProps {
  isOpen: boolean
  anchorElement: HTMLElement | null
  title: string
  subtitle: string
  previewType: 'Accueil' | 'Recrutement' | 'Nous contacter'
  onMouseEnter: () => void
  onMouseLeave: () => void
}

export default function NavPreviewPortal({
  isOpen,
  anchorElement,
  title,
  subtitle,
  previewType,
  onMouseEnter,
  onMouseLeave,
}: NavPreviewPortalProps) {
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const [mounted, setMounted] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen || !anchorElement || !mounted) return

    const updatePosition = () => {
      const rect = anchorElement.getBoundingClientRect()
      const scrollY = window.scrollY
      const scrollX = window.scrollX

      // Positionner la preview sous le lien, centré
      const previewWidth = 260
      const left = Math.max(8, Math.min(
        rect.left + scrollX + rect.width / 2 - previewWidth / 2,
        window.innerWidth - previewWidth - 8
      ))
      const top = rect.bottom + scrollY + 10 // 10px de marge

      setPosition({ top, left })
    }

    updatePosition()
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)

    return () => {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
    }
  }, [isOpen, anchorElement, mounted])

  if (!isOpen || !mounted || typeof window === 'undefined' || !document.body) return null

  // Rendu selon le type de preview - wireframes luxe (skeletons stylisés)
  const renderPreview = () => {
    switch (previewType) {
      case 'Accueil':
        return (
          <div className="relative w-[260px] h-[145px] overflow-hidden rounded-xl border border-neutral-200/60 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <HomeHeroPreviewSkeleton />
          </div>
        )
      
      case 'Recrutement':
        return (
          <div className="relative w-[260px] h-[112px] overflow-hidden rounded-xl border border-neutral-200/60 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <RecruitmentPreviewSkeleton />
          </div>
        )
      
      case 'Nous contacter':
        return (
          <div className="relative w-[260px] h-[112px] overflow-hidden rounded-xl border border-neutral-200/60 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <ContactPreviewSkeleton />
          </div>
        )
      
      default:
        return null
    }
  }

  const previewContent = (
    <div
      ref={previewRef}
      className="fixed z-[9999] pointer-events-auto"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="tooltip"
      aria-live="polite"
    >
      <div className="w-[260px] rounded-2xl border border-neutral-200/60 bg-white/95 shadow-[0_12px_32px_rgba(0,0,0,0.12)] p-3.5 animate-preview-in">
        {/* Preview content selon type - miniature fidèle */}
        {renderPreview()}

        {/* Title and subtitle - plus discrets */}
        <div className="mt-3 space-y-0.5 text-center">
          <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
          <p className="text-xs text-neutral-500">{subtitle}</p>
        </div>
      </div>
    </div>
  )

  return createPortal(previewContent, document.body)
}
