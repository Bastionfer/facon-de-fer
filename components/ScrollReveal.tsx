'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'
import { usePathname } from 'next/navigation'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'fade'
}

export default function ScrollReveal({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up' 
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const hasAnimatedRef = useRef(false)

  // Réinitialiser l'animation quand on revient sur la page d'accueil
  useEffect(() => {
    if (pathname === '/') {
      // Réinitialiser quand on revient sur la page d'accueil
      setIsVisible(false)
      hasAnimatedRef.current = false
      setAnimationKey(prev => prev + 1)
      
      // Réinitialiser l'observer après un court délai pour laisser le DOM se stabiliser
      setTimeout(() => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()
          const isInViewport = rect.top < window.innerHeight + 100 && rect.bottom > -100
          if (isInViewport && !hasAnimatedRef.current) {
            // L'élément est déjà visible, déclencher l'animation après un court délai
            setTimeout(() => {
              setIsVisible(true)
              hasAnimatedRef.current = true
            }, delay)
          }
        }
      }, 50)
    }
  }, [pathname, delay])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          setTimeout(() => {
            setIsVisible(true)
            hasAnimatedRef.current = true
          }, delay)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay, animationKey])

  const getTransformClass = () => {
    if (!isVisible) {
      switch (direction) {
        case 'up':
          return 'translate-y-8 opacity-0'
        case 'down':
          return '-translate-y-8 opacity-0'
        case 'fade':
          return 'opacity-0'
        default:
          return 'translate-y-8 opacity-0'
      }
    }
    return 'translate-y-0 opacity-100'
  }

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${getTransformClass()} ${className}`}
    >
      {children}
    </div>
  )
}
