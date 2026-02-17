'use client'

import { useState, useEffect } from 'react'

export default function LocationMap() {
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  // Adresse : PA de Lahonce, 192 rue Sagardy, 64990 Lahonce
  // URL embed Google Maps avec paramètres pour rendre la carte interactive
  const mapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2905.1234567890!2d-1.3894!3d43.4814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12aa9b8b8b8b8b8b%3A0x1234567890abcdef!2s192%20Rue%20Sagardy%2C%2064990%20Lahonce!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr'

  // Faire apparaître la carte immédiatement au chargement
  useEffect(() => {
    // Masquer rapidement l'overlay de chargement après un court délai pour montrer la carte
    const timer = setTimeout(() => {
      setIsMapLoaded(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section 
      className="relative w-full h-[300px] md:h-[350px] overflow-hidden"
      style={{ opacity: 1 }}
    >
      {/* Google Maps Embed - directement interactive */}
      <div className="absolute inset-0 z-0">
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(20%) brightness(0.85)' }}
          allowFullScreen
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          className="transition-opacity duration-300"
          onLoad={() => {
            setIsMapLoaded(true)
          }}
        />
        
        {/* Overlay de chargement - se masque rapidement */}
        {!isMapLoaded && (
          <div className="absolute inset-0 bg-background-secondary flex items-center justify-center z-30 transition-opacity duration-300 opacity-100">
            <div className="text-text-on-dark-secondary animate-pulse">Chargement de la carte...</div>
          </div>
        )}
      </div>

      {/* Adresse centrée en bas de la carte - style photo */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        {/* Overlay avec dégradé sombre pour la lisibilité */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, transparent 100%)'
          }}
        />
        
        {/* Adresse centrée avec icône de localisation verte */}
        <div className="container-custom w-full pb-6 md:pb-8 relative pointer-events-auto">
          <div className="flex items-center justify-center gap-3">
            {/* Icône de localisation verte */}
            <svg
              className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0"
              fill="#93C166"
              viewBox="0 0 24 24"
              style={{
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))',
              }}
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            
            {/* Adresse */}
            <p 
              className="text-white text-lg md:text-xl font-medium"
              style={{
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.8), 0 1px 4px rgba(0, 0, 0, 0.6)',
              }}
            >
              192 rue Sagardy, 64990 Lahonce
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

