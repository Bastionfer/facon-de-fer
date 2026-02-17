'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

const navigation = [
  { name: 'Accueil', href: '/' },
  {
    name: 'Nos métiers',
    href: '/nos-metiers',
    submenu: [
      { name: 'Construction métallique', href: '/nos-metiers/construction-metallique' },
      { name: 'Clos couvert & étanchéité', href: '/nos-metiers/clos-couvert-etancheite' },
      { name: 'Métallerie & serrurerie', href: '/nos-metiers/metallerie-serrurerie' },
      { name: 'Rénovation & entretien', href: '/nos-metiers/renovation-entretien' },
      { name: 'Désamiantage', href: '/nos-metiers/desamiantage' },
      { name: 'Sous-traitance de pose', href: '/nos-metiers/sous-traitance-pose' },
    ],
  },
  { name: 'Recrutement', href: '/recrutement' },
  { name: 'Nous contacter', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMetiersOpen, setIsMetiersOpen] = useState(false)
  const [mobileMetiersOpen, setMobileMetiersOpen] = useState(false)
  const metiersRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Gestion hover avec délai anti-flicker
  const handleMetiersMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    setIsMetiersOpen(true)
  }

  const handleMetiersMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMetiersOpen(false)
    }, 100)
  }

  // Fermeture au clic outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (metiersRef.current && !metiersRef.current.contains(event.target as Node)) {
        setIsMetiersOpen(false)
      }
    }

    if (isMetiersOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('touchstart', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [isMetiersOpen])

  // Fermeture sur Escape (dropdown)
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMetiersOpen) {
        setIsMetiersOpen(false)
      }
    }

    if (isMetiersOpen) {
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMetiersOpen])

  return (
    <header className="bg-[#F5F5F5] sticky top-0 z-50">
      {/* Top bar - Coordonnées (style ELM Formations) */}
      <div className="bg-text-primary text-white py-2.5 text-xs md:text-sm">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center md:justify-center gap-x-6 gap-y-2">
            {/* Téléphone - Gauche */}
            <a 
              href="tel:+33559703386" 
              className="group flex items-center gap-2 text-white hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4 text-white group-hover:text-accent flex-shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-white group-hover:text-accent whitespace-nowrap transition-colors">05 59 70 33 86</span>
            </a>
            
            {/* Séparateur */}
            <div className="hidden md:block w-px h-4 bg-white/50" />
            
            {/* Email - Centre */}
            <a 
              href="mailto:assistante@facondefer.fr" 
              className="group flex items-center gap-2 text-white hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4 text-white group-hover:text-accent flex-shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-white group-hover:text-accent whitespace-nowrap transition-colors">assistante@facondefer.fr</span>
            </a>
            
            {/* Séparateur */}
            <div className="hidden md:block w-px h-4 bg-white/50" />
            
            {/* Adresse - Droite */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=192+Rue+Sagardy+64990+Lahonce"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-white hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4 text-white group-hover:text-accent flex-shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-white group-hover:text-accent whitespace-nowrap transition-colors">192 rue Sagardy, 64990 Lahonce</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Navigation principale - style template */}
      <nav className="bg-[#F5F5F5] border-b border-industrial-200">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20 lg:grid lg:grid-cols-[auto_1fr_auto_1fr] lg:items-center lg:justify-items-center">
            {/* Zone gauche : Logo centré dans sa zone */}
            <div className="flex items-center justify-center w-48 md:w-56 lg:w-64 flex-shrink-0 px-2 lg:col-start-1 lg:justify-self-start">
              <Link href="/" className="flex items-center justify-center w-full">
                <Image
                  src="/logo1.jpeg.png"
                  alt="Façon de Fer"
                  width={250}
                  height={75}
                  className="h-14 md:h-16 lg:h-[4.5rem] w-auto object-contain"
                  priority
                />
              </Link>
            </div>

            {/* Desktop Navigation - Centre */}
            <div className="hidden lg:flex items-center justify-center space-x-8 lg:col-start-3 lg:justify-self-center">
              {navigation.map((item) => {
                // "Nos métiers" avec dropdown premium
                if (item.name === 'Nos métiers' && item.submenu) {
                  return (
                    <div
                      key={item.name}
                      ref={metiersRef}
                      className="relative"
                      onMouseEnter={handleMetiersMouseEnter}
                      onMouseLeave={handleMetiersMouseLeave}
                    >
                      <div className="inline-flex items-center gap-1 relative group/nav">
                        <Link 
                          href={item.href}
                          className="text-text-primary hover:text-accent font-medium transition-colors"
                          aria-haspopup="menu"
                          aria-expanded={isMetiersOpen}
                        >
                          {item.name}
                        </Link>
                        <svg 
                          className={`w-4 h-4 text-text-secondary transition-transform ${isMetiersOpen ? 'rotate-180' : ''}`} 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor" 
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover/nav:w-full"></span>
                      </div>
                      {isMetiersOpen && (
                        <div 
                          className="absolute left-0 top-full mt-3 w-[320px] rounded-2xl border border-neutral-200/70 bg-white/90 shadow-[0_20px_50px_rgba(0,0,0,0.12)] backdrop-blur p-2 z-50"
                          role="menu"
                          onMouseEnter={handleMetiersMouseEnter}
                          onMouseLeave={handleMetiersMouseLeave}
                        >
                          <ul className="max-h-[320px] overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#d1d5db transparent' }}>
                            {item.submenu.map((subitem) => (
                              <li key={subitem.name} role="none">
                                <Link
                                  href={subitem.href}
                                  role="menuitem"
                                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-neutral-700 hover:bg-[#93C166]/12 hover:text-neutral-900 transition-colors group/item"
                                  onClick={() => setIsMetiersOpen(false)}
                                >
                                  <span>{subitem.name}</span>
                                  <svg 
                                    className="w-4 h-4 text-neutral-400 group-hover/item:text-[#93C166] transition-colors opacity-0 group-hover/item:opacity-100" 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor" 
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                  </svg>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )
                }
                // Autres liens (Accueil, Recrutement, Nous contacter)
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-text-primary hover:text-accent font-medium transition-colors relative inline-flex items-center group/nav"
                  >
                    {item.name}
                    <span 
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#93C166] transition-all duration-[200ms] ease-out ${
                        isActive 
                          ? 'w-full' 
                          : 'w-0 group-hover/nav:w-full'
                      }`}
                    ></span>
                  </Link>
                )
              })}
            </div>

            {/* Bouton CTA - Droite (centré dans sa zone) */}
            <div className="hidden lg:block lg:col-start-4 lg:justify-self-center">
              <Link href="/contact" className="btn-primary px-6 py-2.5 text-sm" aria-label="Demander un devis">
                Demander un devis
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-industrial-200">
              {navigation.map((item) => {
                // "Nos métiers" avec toggle sur mobile
                if (item.name === 'Nos métiers' && item.submenu) {
                  return (
                    <div key={item.name} className="py-2">
                      <button
                        type="button"
                        onClick={() => setMobileMetiersOpen(!mobileMetiersOpen)}
                        className="w-full flex items-center justify-between text-text-primary font-semibold mb-2"
                        aria-expanded={mobileMetiersOpen}
                        aria-haspopup="menu"
                      >
                        <span>{item.name}</span>
                        <svg 
                          className={`w-5 h-5 transition-transform ${mobileMetiersOpen ? 'rotate-180' : ''}`}
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor" 
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {mobileMetiersOpen && (
                        <div className="pl-4 space-y-1" role="menu">
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.name}
                              href={subitem.href}
                              role="menuitem"
                              className="block py-2 text-sm text-text-secondary hover:text-accent transition-colors"
                              onClick={() => {
                                setMobileMenuOpen(false)
                                setMobileMetiersOpen(false)
                              }}
                            >
                              {subitem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                }
                // Autres liens - inchangés
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block py-3 text-text-primary hover:text-accent font-medium transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <Link
                href="/contact"
                className="btn-primary mt-4 w-full"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Demander un devis"
              >
                Demander un devis
              </Link>
            </div>
          )}
        </div>
      </nav>

    </header>
  )
}
