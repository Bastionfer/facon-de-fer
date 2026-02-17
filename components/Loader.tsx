'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true)
  const [shouldRender, setShouldRender] = useState(true)

  useEffect(() => {
    // Détecter quand la page est chargée
    const handleLoad = () => {
      // Attendre que l'animation des segments soit terminée (0.8s)
      // puis faire disparaître le loader
      setTimeout(() => {
        setIsVisible(false)
        // Attendre la fin de la transition de disparition
        setTimeout(() => {
          setShouldRender(false)
        }, 200)
      }, 800)
    }

    // Vérifier si la page est déjà chargée
    if (document.readyState === 'complete') {
      handleLoad()
    } else {
      window.addEventListener('load', handleLoad)
      return () => window.removeEventListener('load', handleLoad)
    }
  }, [])

  if (!shouldRender) return null

  return (
    <div 
      className={`fixed inset-0 bg-white z-[9999] flex items-center justify-center transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        {/* Logo au centre - taille réduite pour plus de discrétion */}
        <div className="relative w-24 h-24 md:w-28 md:h-28 opacity-90">
          <Image
            src="/logo1.jpeg.png"
            alt="Façon de Fer"
            fill
            className="object-contain"
            priority
          />
        </div>
        
        {/* Loader circulaire minimaliste - deux segments verts */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          className="loader-circle"
        >
          <defs>
            <style>{`
              .loader-circle {
                animation: loaderFadeOut 0.2s ease-out 0.8s forwards;
              }
              .segment-1 {
                stroke: #93C166;
                stroke-width: 2.5;
                stroke-linecap: round;
                fill: none;
                stroke-dasharray: 40 84;
                stroke-dashoffset: 0;
                animation: segmentConnect1 0.8s ease-out forwards;
                transform-origin: 12px 12px;
              }
              .segment-2 {
                stroke: #93C166;
                stroke-width: 2.5;
                stroke-linecap: round;
                fill: none;
                stroke-dasharray: 40 84;
                stroke-dashoffset: -40;
                animation: segmentConnect2 0.8s ease-out forwards;
                transform-origin: 12px 12px;
              }
              @keyframes segmentConnect1 {
                0% {
                  stroke-dashoffset: 0;
                  transform: rotate(0deg);
                }
                100% {
                  stroke-dashoffset: -20;
                  transform: rotate(180deg);
                }
              }
              @keyframes segmentConnect2 {
                0% {
                  stroke-dashoffset: -40;
                  transform: rotate(180deg);
                }
                100% {
                  stroke-dashoffset: -20;
                  transform: rotate(360deg);
                }
              }
              @keyframes loaderFadeOut {
                to {
                  opacity: 0;
                }
              }
            `}</style>
          </defs>
          {/* Premier segment - commence en haut */}
          <circle
            cx="12"
            cy="12"
            r="10"
            className="segment-1"
          />
          {/* Deuxième segment - commence en bas */}
          <circle
            cx="12"
            cy="12"
            r="10"
            className="segment-2"
          />
        </svg>
      </div>
    </div>
  )
}

