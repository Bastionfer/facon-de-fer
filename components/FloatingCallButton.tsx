'use client'

import { useState, useEffect, useRef } from 'react'
import Lottie from 'lottie-react'

export default function FloatingCallButton() {
  const phoneNumber = '0659295456' // Format sans espaces pour tel:
  const phoneDisplay = '06 59 29 54 56' // Format affiché avec espaces

  const [isPulsing, setIsPulsing] = useState(false)
  const [lottieData, setLottieData] = useState<any>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Charger les données Lottie au mount
  useEffect(() => {
    fetch('/lottie/phone-ring.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch Lottie file')
        return res.json()
      })
      .then((data) => {
        setLottieData(data)
      })
      .catch((err) => {
        console.warn('Lottie file not found:', err)
      })

    // Détecter prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      setPrefersReducedMotion(mediaQuery.matches)

      const handleChange = (e: MediaQueryListEvent) => {
        setPrefersReducedMotion(e.matches)
      }

      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  // Gérer l'animation automatique toutes les 5 secondes
  useEffect(() => {
    if (prefersReducedMotion || isHovered || !lottieData) return

    const triggerPulse = () => {
      setIsPulsing(true)
      setAnimationKey((prev) => prev + 1)

      // Repasser à false après ~1200ms
      timeoutRef.current = setTimeout(() => {
        setIsPulsing(false)
      }, 1200)
    }

    // Démarrer l'intervalle toutes les 5 secondes
    intervalRef.current = setInterval(triggerPulse, 5000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [prefersReducedMotion, isHovered, lottieData])

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-6 left-6 z-50 group"
      aria-label={`Appeler le numéro ${phoneDisplay}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cercle minimaliste avec icône */}
      <div className="relative w-[49.5px] h-[49.5px] bg-white rounded-full shadow-md flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:scale-105 border border-gray-100">
        {/* Overlay Lottie (animation) */}
        {lottieData && isPulsing && (
          <div
            className="absolute pointer-events-none call-lottie-overlay"
            style={{
              width: '88px',
              height: '88px',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.6,
            }}
          >
            <Lottie
              animationData={lottieData}
              loop={false}
              autoplay={true}
              key={animationKey}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        )}

        {/* Halo CSS (effet ring discret) */}
        {isPulsing && (
          <div
            className="call-pulse absolute rounded-full pointer-events-none"
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          ></div>
        )}
        <svg
          className="w-[20.7px] h-[20.7px] text-text-secondary transition-colors duration-300 group-hover:text-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </div>

      {/* Tooltip discret au hover (desktop uniquement) */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block">
        Appeler
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </a>
  )
}

