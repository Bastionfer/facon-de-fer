'use client'

import Link from 'next/link'
import Image from 'next/image'
import AnimatedGreenFilament from './AnimatedGreenFilament'
import { bodoniModa, heroTitleFont, spaceGrotesk } from '@/app/fonts'
import { useState, useEffect } from 'react'

interface HeroProps {
  title: string
  subtitle?: string
  primaryCta?: { text: string; href: string }
  secondaryCta?: { text: string; href: string }
  className?: string
  showFilament?: boolean
  compact?: boolean // Mode compact pour les pages internes
  filamentVariant?: 'metiers' | 'realisations' | 'contact' | 'recrutement' | 
                   'construction-metallique' | 'clos-couvert-etancheite' | 
                   'metallerie-serrurerie' | 'renovation-entretien' | 
                   'desamiantage' | 'sous-traitance-pose' | 'default'
}

export default function Hero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  className = '',
  showFilament = true,
  compact = false,
  filamentVariant = 'default',
}: HeroProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Animation d'apparition luxe (600-900ms)
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  // Classes conditionnelles pour le mode compact
  const sectionClasses = compact
    ? `relative overflow-hidden w-full h-auto min-h-[200px] md:h-[30vh] md:max-h-[350px] ${className}`
    : `relative overflow-hidden w-full h-auto min-h-[500px] md:h-[70vh] md:max-h-[700px] ${className}`
  
  const contentClasses = compact
    ? 'relative z-10 h-full flex items-center min-h-[200px] md:min-h-0'
    : 'relative z-10 h-full flex items-center justify-center min-h-[500px] md:min-h-0'
  
  const containerPadding = compact
    ? 'container-custom w-full py-6 md:py-8'
    : 'container-custom w-full py-16 md:py-20 lg:py-24'
  
  const titleClasses = compact
    ? 'heroTitleUnified mb-3 md:mb-4 text-white text-center'
    : 'heroTitleUnified mb-6 md:mb-8 text-white text-center'

  return (
    <section className={`${sectionClasses} w-full overflow-hidden ${compact ? 'bg-gradient-to-br from-[#93C166] to-[#7FB054]' : ''}`}>
      {/* Image en arrière-plan - style SIMON SPARKS */}
      {!compact && (
        <div className="absolute inset-0 z-0 w-full h-full">
          <img
            src="/images/Font.jpeg.jpeg"
            alt="Fond"
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
              width: '100%',
              height: '100%',
              minWidth: '100%',
              minHeight: '100%',
            }}
          />
          
          {/* Overlay premium (dégradé + vignette) - plus léger pour voir l'image */}
          <div 
            className="absolute inset-0 pointer-events-none w-full h-full"
            style={{
              background: `
                linear-gradient(to bottom, rgba(5,8,16,0.25) 0%, rgba(5,8,16,0.40) 55%, rgba(5,8,16,0.55) 100%),
                radial-gradient(ellipse at center, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.30) 70%, rgba(0,0,0,0.50) 100%)
              `,
            }}
          />
        </div>
      )}

      {/* Fil vert animé - uniquement si pas en mode compact */}
      {showFilament && !compact && <AnimatedGreenFilament variant={filamentVariant} />}

      {/* Contenu - Centré style SIMON SPARKS */}
      <div className={contentClasses}>
        <div className={containerPadding}>
          <div 
            className={`max-w-4xl w-full mx-auto ${compact ? 'text-left' : 'text-center'} transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {!compact ? (
              <div className="flex flex-col items-center text-center gap-4 md:gap-6">
                {/* Badge certification Qualibat - style "ILLUSTRATION" */}
                <div style={{ fontFamily: spaceGrotesk.style.fontFamily }}>
                  <div 
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border backdrop-blur-md"
                    style={{
                      background: 'rgba(10, 14, 22, 0.55)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    {/* Icône shield/checkmark en accent vert */}
                    <svg className="w-4 h-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span 
                      className="text-white text-xs md:text-sm font-medium uppercase"
                      style={{
                        letterSpacing: '0.28em',
                        fontFamily: spaceGrotesk.style.fontFamily,
                      }}
                    >
                      Organisme certifié Qualibat
                    </span>
                  </div>
                </div>
                
                {/* Titre principal : "Façon de Fer" - Bodoni Moda italique luxe */}
                <h1 
                  className={`heroTitle text-white text-center m-0 ${heroTitleFont.className}`}
                  style={{ 
                    fontFamily: `${heroTitleFont.style.fontFamily}, serif`,
                    fontWeight: 400,
                    fontSize: 'clamp(48px, 7vw, 96px)',
                    lineHeight: '0.95',
                    letterSpacing: '-0.015em',
                    textShadow: '0 10px 30px rgba(0,0,0,0.32)',
                    fontKerning: 'normal',
                    fontFeatureSettings: '"kern" 1, "liga" 1',
                  }}
                >
                  Façon de Fer
                </h1>

                {/* Micro ornement (triangle/chevron) - style SIMON SPARKS */}
                <div className="flex justify-center">
                  <svg className="w-2.5 h-2.5 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                  </svg>
                </div>
                
                {/* Bloc narratif : Sous-titre + Badge géographique - style SIMON SPARKS */}
                <div className="flex flex-col items-center gap-3 md:gap-4" style={{ fontFamily: spaceGrotesk.style.fontFamily }}>
                  {/* Sous-titre "Bureau d'études..." - style "GENERATIVE DESIGN" */}
                  <p 
                    className="text-white max-w-2xl mx-auto font-medium uppercase m-0"
                    style={{ 
                      fontSize: 'clamp(14px, 1.8vw, 18px)',
                      letterSpacing: '0.08em',
                      color: 'rgba(255,255,255,0.92)',
                      fontFamily: spaceGrotesk.style.fontFamily,
                      fontWeight: 500,
                      lineHeight: '1.5',
                    }}
                  >
                    Bureau d'études • Fabrication • Équipes de pose intégrées
                  </p>
                  
                  {/* Badge géographique "ENTREPRISE DE CONSTRUCTION..." - style micro-label */}
                  <div 
                    className="text-white/85 uppercase font-medium max-w-2xl mx-auto m-0"
                    style={{
                      fontSize: 'clamp(11px, 1.2vw, 13px)',
                      letterSpacing: '0.22em',
                      fontFamily: spaceGrotesk.style.fontFamily,
                      fontWeight: 500,
                      lineHeight: '1.5',
                    }}
                  >
                    ENTREPRISE DE CONSTRUCTION MÉTALLIQUE • PAYS BASQUE & SUD-OEST
                  </div>
                </div>
                
                {/* Boutons CTA premium - style glass SIMON SPARKS */}
                {(primaryCta || secondaryCta) && (
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-center justify-center" style={{ fontFamily: spaceGrotesk.style.fontFamily }}>
                    {primaryCta && (
                      <Link 
                        href={primaryCta.href} 
                        className="text-white px-6 md:px-8 py-3 md:py-3.5 font-semibold text-sm md:text-base transition-all duration-300 hover:-translate-y-1"
                        style={{
                          background: 'linear-gradient(135deg, rgba(147,193,102,0.95) 0%, rgba(127,176,84,0.95) 100%)',
                          borderRadius: '16px',
                          border: '1px solid rgba(147,193,102,0.3)',
                          boxShadow: '0 4px 16px rgba(147,193,102,0.2), 0 2px 8px rgba(0,0,0,0.15)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(147,193,102,0.3), 0 3px 10px rgba(0,0,0,0.2)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = '0 4px 16px rgba(147,193,102,0.2), 0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        {primaryCta.text}
                      </Link>
                    )}
                    {secondaryCta && (
                      <Link 
                        href={secondaryCta.href} 
                        className="text-white px-6 md:px-8 py-3 md:py-3.5 font-semibold text-sm md:text-base transition-all duration-300 backdrop-blur-md hover:-translate-y-1"
                        style={{
                          background: 'rgba(255,255,255,0.10)',
                          borderRadius: '16px',
                          border: '1px solid rgba(255,255,255,0.18)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.16)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.10)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'
                          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        {secondaryCta.text}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Titre principal pour mode compact */}
                <h1 
                  className={titleClasses}
                  style={compact ? { 
                    letterSpacing: '-0.02em',
                    lineHeight: '1.1',
                  } : {}}
                >
                  {title}
                </h1>
                
                {/* Sous-titre pour les pages internes (mode compact) */}
                {subtitle && (
                  <p className="text-white/95 text-base md:text-lg font-normal mb-4 md:mb-5">
                    {subtitle}
                  </p>
                )}
                
                {/* Boutons CTA premium - style glass SIMON SPARKS */}
                {(primaryCta || secondaryCta) && (
                  <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-center justify-center" style={{ fontFamily: spaceGrotesk.style.fontFamily }}>
                    {primaryCta && (
                      <Link 
                        href={primaryCta.href} 
                        className="text-white px-6 md:px-8 py-3 md:py-3.5 font-semibold text-sm md:text-base transition-all duration-300 hover:-translate-y-1"
                        style={{
                          background: 'linear-gradient(135deg, rgba(147,193,102,0.95) 0%, rgba(127,176,84,0.95) 100%)',
                          borderRadius: '16px',
                          border: '1px solid rgba(147,193,102,0.3)',
                          boxShadow: '0 4px 16px rgba(147,193,102,0.2), 0 2px 8px rgba(0,0,0,0.15)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(147,193,102,0.3), 0 3px 10px rgba(0,0,0,0.2)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = '0 4px 16px rgba(147,193,102,0.2), 0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        {primaryCta.text}
                      </Link>
                    )}
                    {secondaryCta && (
                      <Link 
                        href={secondaryCta.href} 
                        className="text-white px-6 md:px-8 py-3 md:py-3.5 font-semibold text-sm md:text-base transition-all duration-300 backdrop-blur-md hover:-translate-y-1"
                        style={{
                          background: 'rgba(255,255,255,0.10)',
                          borderRadius: '16px',
                          border: '1px solid rgba(255,255,255,0.18)',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.16)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255,255,255,0.10)'
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'
                          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)'
                        }}
                      >
                        {secondaryCta.text}
                      </Link>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
