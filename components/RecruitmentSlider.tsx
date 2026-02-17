'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

export default function RecruitmentSlider() {
  const [open, setOpen] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [showLabel, setShowLabel] = useState(false)
  const [isPulse, setIsPulse] = useState(false)
  const [isSpotlight, setIsSpotlight] = useState(false)
  const [hasClicked, setHasClicked] = useState(false)
  const drawerRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Vérifier localStorage au montage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const dismissedUntil = localStorage.getItem('recruitmentSliderDismissedUntil')
      if (dismissedUntil) {
        const timestamp = parseInt(dismissedUntil, 10)
        if (Date.now() < timestamp) {
          setIsDismissed(true)
        } else {
          // Le délai est expiré, nettoyer
          localStorage.removeItem('recruitmentSliderDismissedUntil')
        }
      }
    }
  }, [])

  // Fermer avec ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    if (open) {
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  // Focus trap: focus sur le CTA principal à l'ouverture
  useEffect(() => {
    if (open) {
      // Petit délai pour s'assurer que le drawer est rendu
      setTimeout(() => {
        const ctaElement = document.querySelector('[data-cta-primary]') as HTMLAnchorElement
        if (ctaElement) {
          ctaElement.focus()
        }
      }, 100)
    }
  }, [open])

  // Timed reveal de la bulle (premium, discret)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open || prefersReduced) return

    const showTimer = setTimeout(() => {
      setShowLabel(true)
    }, 3000) // attente 3s
    const hideTimer = setTimeout(() => {
      setShowLabel(false)
    }, 3000 + 2500) // visible ~2.5s

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [open])

  // Animation pulse régulière toutes les 5s, désactivée si open ou prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open || prefersReduced) {
      setIsPulse(false)
      return
    }

    let pulseTimeout: ReturnType<typeof setTimeout> | null = null
    const interval = setInterval(() => {
      setIsPulse(true)
      pulseTimeout = setTimeout(() => {
        setIsPulse(false)
      }, 1100) // durée anim ~1.1s
    }, 5000) // toutes 5s

    return () => {
      clearInterval(interval)
      if (pulseTimeout) clearTimeout(pulseTimeout)
    }
  }, [open])

  // Animation spotlight : 12s après chargement, puis toutes les 25s (désactivée si open, hasClicked ou prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (open || hasClicked || prefersReduced) {
      setIsSpotlight(false)
      return
    }

    let spotlightTimeout: ReturnType<typeof setTimeout> | null = null
    let spotlightInterval: ReturnType<typeof setInterval> | null = null

    // Première animation après 12s
    const firstTimeout = setTimeout(() => {
      setIsSpotlight(true)
      spotlightTimeout = setTimeout(() => {
        setIsSpotlight(false)
      }, 2000) // durée anim ~2.0s
    }, 12000)

    // Puis répétition toutes les 25s
    spotlightInterval = setInterval(() => {
      setIsSpotlight(true)
      spotlightTimeout = setTimeout(() => {
        setIsSpotlight(false)
      }, 2000)
    }, 25000)

    return () => {
      clearTimeout(firstTimeout)
      if (spotlightTimeout) clearTimeout(spotlightTimeout)
      if (spotlightInterval) clearInterval(spotlightInterval)
    }
  }, [open, hasClicked])

  const handleClose = () => {
    setOpen(false)
  }

  const handleDismiss = () => {
    if (typeof window !== 'undefined') {
      // Masquer pour 7 jours
      const dismissedUntil = Date.now() + 7 * 24 * 60 * 60 * 1000
      localStorage.setItem('recruitmentSliderDismissedUntil', dismissedUntil.toString())
      setIsDismissed(true)
      setOpen(false)
    }
  }

  const handleLauncherClick = () => {
    setOpen(true)
    setIsDismissed(false)
  }

  const handleBubbleClick = () => {
    setHasClicked(true) // Arrêter spotlight après clic
    setOpen(true)
    setIsDismissed(false)
  }

  const handleLabelShow = () => setShowLabel(true)
  const handleLabelHide = () => setShowLabel(false)

  // Click outside pour fermer
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) {
      setOpen(false)
    }
  }

  return (
    <>
      {/* Pill "Nous recrutons" (seul élément, luxe, cliquable) */}
      <div className="fixed bottom-6 right-6 z-[100]">
        <button
          onClick={handleBubbleClick}
          onMouseEnter={handleLabelShow}
          onMouseLeave={handleLabelHide}
          onFocus={handleLabelShow}
          onBlur={handleLabelHide}
          className={`recruitPill group/bubble relative transition-all duration-250 ease-out ${
            showLabel ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-1 md:opacity-70'
          } ${isPulse ? 'pulse' : ''} ${isSpotlight ? 'spotlight' : ''}`}
          aria-label="Recrutement — Nous recrutons"
        >
          <div
            className="flex items-center gap-2 relative rounded-full transition-all duration-200 hover:shadow-xl hover:border-black/12"
            style={{
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.10)',
              maxWidth: '160px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            <span className="text-[13.5px] md:text-[14px] font-semibold text-neutral-800 leading-none">
              Nous recrutons
            </span>
            <span className="recruitDot" aria-hidden="true" />
          </div>
        </button>
      </div>

      {/* Overlay léger (optionnel) */}
      {open && (
        <div
          ref={overlayRef}
          onClick={handleOverlayClick}
          className="recruitModalOverlay fixed inset-0 z-[90] pointer-events-auto transition-opacity duration-180 ease-out"
          aria-hidden="true"
        />
      )}

      {/* Panneau compact bas-droite */}
      {open && (
        <div
          ref={drawerRef}
          role="dialog"
          aria-label="Recrutement"
          onClick={(e) => e.stopPropagation()}
          className={`recruitModalPanel fixed right-6 bottom-[92px] z-[100] w-full max-w-[400px] max-h-[calc(100vh-160px)] transition-all duration-180 ease-out flex flex-col ${
            open
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-[0.98] pointer-events-none'
          }`}
        >
        {/* Header avec bouton fermer */}
        <div className="recruitPanelHeader">
          <div className="recruitPanelHeaderText">
            <p className="recruitPanelLabel">
              RECRUTEMENT
            </p>
            <h2 className="recruitPanelTitle">Nous recrutons</h2>
          </div>
          <button
            onClick={handleClose}
            aria-label="Fermer"
            className="recruitPanelClose"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Contenu scrollable */}
        <div className="recruitPanelBody flex-1 overflow-y-auto">
          <div className="recruitPanelInfo recruitPanelInfoAnimated">
            <p className="recruitPanelInfoMain">6 CDI • Postes ouverts</p>
            <p className="recruitPanelInfoSub">Postulez en 1 minute</p>
          </div>

          <div className="recruitPanelButtons">
            {/* CTA Principal */}
            <Link
              data-cta-primary
              href="/recrutement"
              onClick={handleClose}
              className="recruitPanelBtnPrimary block w-full text-center font-semibold focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Voir les offres →
            </Link>

            {/* CTA Secondaire (bouton outline) */}
            <Link
              href="/recrutement"
              onClick={handleClose}
              className="recruitPanelBtnSecondary block w-full text-center text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
            >
              Candidature spontanée
            </Link>
          </div>
        </div>
        </div>
      )}

      {/* Animation CSS pour pulse + spotlight premium sur le pill */}
      <style jsx>{`
        .recruitPill {
          position: relative;
          overflow: visible;
        }

        /* Pulse ring (toutes les 5s) - ::after */
        .recruitPill::after {
          content: '';
          position: absolute;
          inset: -7px;
          border-radius: 999px;
          border: 1px solid rgba(147, 193, 102, 0.55);
          opacity: 0;
          transform: scale(0.98);
          pointer-events: none;
          z-index: -1;
        }
        .recruitPill.pulse::after {
          animation: ringPulse 1.1s ease-out 1;
        }
        @keyframes ringPulse {
          0% {
            opacity: 0;
            transform: scale(0.98);
          }
          25% {
            opacity: 0.65;
          }
          100% {
            opacity: 0;
            transform: scale(1.12);
          }
        }

        /* Spotlight shimmer (::before) */
        .recruitPill::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.4) 40%,
            rgba(255, 255, 255, 0.5) 50%,
            rgba(255, 255, 255, 0.4) 60%,
            transparent 100%
          );
          opacity: 0;
          pointer-events: none;
          z-index: 1;
          mix-blend-mode: overlay;
        }
        .recruitPill.spotlight::before {
          animation: shimmerSweep 2.0s ease-in-out 1;
        }
        @keyframes shimmerSweep {
          0% {
            transform: translateX(-120%);
            opacity: 0;
          }
          20% {
            opacity: 0.35;
          }
          60% {
            opacity: 0.22;
          }
          100% {
            transform: translateX(120%);
            opacity: 0;
          }
        }

        /* Spotlight sur le pill lui-même (glow + scale + tilt) */
        .recruitPill.spotlight > div {
          animation: spotlightPop 2.0s ease-out 1;
          filter: drop-shadow(0 14px 34px rgba(147, 193, 102, 0.35));
        }
        @keyframes spotlightPop {
          0% {
            transform: scale(1) rotate(0deg);
            filter: drop-shadow(0 0 0 rgba(147, 193, 102, 0));
          }
          30% {
            transform: scale(1.06) rotate(-1.5deg);
            filter: drop-shadow(0 14px 34px rgba(147, 193, 102, 0.35));
          }
          100% {
            transform: scale(1) rotate(0deg);
            filter: drop-shadow(0 0 0 rgba(147, 193, 102, 0));
          }
        }

        /* Dot breath (pulse) */
        .recruitPill.pulse .recruitDot {
          animation: dotBreath 1.1s ease-in-out 1;
        }
        @keyframes dotBreath {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        /* prefers-reduced-motion : désactiver animations */
        @media (prefers-reduced-motion: reduce) {
          .recruitPill.pulse::after,
          .recruitPill.spotlight::before {
            animation: none !important;
          }
          .recruitPill.spotlight > div {
            animation: none !important;
            filter: none !important;
          }
          .recruitPill.pulse .recruitDot {
            animation: none !important;
          }
          .recruitPill {
            transition: opacity 200ms ease-out !important;
          }
        }
      `}</style>
    </>
  )
}
