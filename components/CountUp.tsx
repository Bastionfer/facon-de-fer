'use client'

import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  value: number | string
  suffix?: string
  durationMs?: number
  className?: string
}

// Easing function: easeOutCubic
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export default function CountUp({ 
  value, 
  suffix = '', 
  durationMs = 2800,
  className = '' 
}: CountUpProps) {
  // Gestion des valeurs non numériques
  const isNumeric = typeof value === 'number'
  const numericValue = isNumeric ? value : 0
  
  const [displayValue, setDisplayValue] = useState<string | number>(isNumeric ? 0 : value)
  const [showSuffix, setShowSuffix] = useState(false)
  const [entranceOpacity, setEntranceOpacity] = useState(0)
  const [entranceTransform, setEntranceTransform] = useState('translateY(8px)')
  const [entranceBlur, setEntranceBlur] = useState('blur(6px)')
  
  const containerRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>()
  const hasAnimatedRef = useRef(false)

  useEffect(() => {
    // IntersectionObserver pour déclencher une seule fois
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true
            
            if (!isNumeric) {
              // Pour les valeurs non numériques, juste l'animation d'entrée
              setDisplayValue(value)
              setShowSuffix(!!suffix)
              
              const entranceStartTime = performance.now()
              const entranceDuration = 800
              
              const animateEntrance = (currentTime: number) => {
                const elapsed = currentTime - entranceStartTime
                const progress = Math.min(elapsed / entranceDuration, 1)
                const eased = easeOutCubic(progress)
                
                setEntranceOpacity(eased)
                setEntranceTransform(`translateY(${8 * (1 - eased)}px)`)
                setEntranceBlur(`blur(${6 * (1 - eased)}px)`)
                
                if (progress < 1) {
                  animationFrameRef.current = requestAnimationFrame(animateEntrance)
                } else {
                  // Stabiliser à la fin
                  setEntranceOpacity(1)
                  setEntranceTransform('translateY(0)')
                  setEntranceBlur('blur(0)')
                }
              }
              
              animationFrameRef.current = requestAnimationFrame(animateEntrance)
              return
            }

            // Pour les valeurs numériques : animation d'entrée + count-up en parallèle
            const startTime = performance.now()
            const entranceDuration = 800
            const countStartDelay = 200
            
            const animate = (currentTime: number) => {
              const elapsed = currentTime - startTime
              
              // Animation d'entrée (800ms) - en parallèle avec le count-up
              if (elapsed < entranceDuration) {
                const entranceProgress = elapsed / entranceDuration
                const entranceEased = easeOutCubic(entranceProgress)
                
                setEntranceOpacity(entranceEased)
                setEntranceTransform(`translateY(${8 * (1 - entranceEased)}px)`)
                setEntranceBlur(`blur(${6 * (1 - entranceEased)}px)`)
              } else {
                // Une fois l'entrée terminée, stabiliser les styles
                setEntranceOpacity(1)
                setEntranceTransform('translateY(0)')
                setEntranceBlur('blur(0)')
              }
              
              // Count-up (démarre après 200ms, dure durationMs)
              if (elapsed >= countStartDelay) {
                const countElapsed = elapsed - countStartDelay
                const countProgress = Math.min(countElapsed / durationMs, 1)
                const countEased = easeOutCubic(countProgress)
                
                const currentCount = Math.floor(countEased * numericValue)
                setDisplayValue(currentCount)
                
                // Quand le count est terminé, afficher le suffixe
                if (countProgress >= 1) {
                  setDisplayValue(numericValue)
                  
                  // Délai très court avant d'afficher le suffixe
                  setTimeout(() => {
                    setShowSuffix(true)
                  }, 150)
                  
                  return // Arrêter l'animation
                }
              }
              
              // Continuer l'animation tant que le count n'est pas terminé
              if (elapsed < countStartDelay + durationMs + 200) {
                animationFrameRef.current = requestAnimationFrame(animate)
              }
            }
            
            animationFrameRef.current = requestAnimationFrame(animate)
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px',
      }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [value, suffix, durationMs, numericValue, isNumeric])

  return (
    <div ref={containerRef} className={className}>
      <span
        style={{
          opacity: entranceOpacity || 1,
          transform: entranceTransform || 'translateY(0)',
          filter: entranceBlur || 'blur(0)',
          display: 'inline-block',
          willChange: hasAnimatedRef.current ? 'auto' : 'opacity, transform, filter',
        }}
      >
        {displayValue}
      </span>
      {suffix && (
        <span
          style={{
            opacity: showSuffix ? 1 : 0,
            transform: showSuffix ? 'translateY(0)' : 'translateY(2px)',
            transition: 'opacity 0.25s ease-out, transform 0.25s ease-out',
            display: 'inline-block',
          }}
        >
          {suffix}
        </span>
      )}
    </div>
  )
}