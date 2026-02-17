'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import ScrollReveal from '@/components/ScrollReveal'

interface PageHeroProps {
  title: string
  subtitle: string
  variant: 'metiers' | 'realisations' | 'recrutement' | 'contact'
  backgroundImageSrc?: string
}

export default function PageHero({ title, subtitle, variant, backgroundImageSrc }: PageHeroProps) {
  const pathname = usePathname()
  const isContactPage = pathname === '/contact'

  // Contenu du bloc droit selon le variant
  const renderRightBlock = () => {
    switch (variant) {
      case 'recrutement':
        return (
          <div className="rounded-2xl border border-black/8 bg-white p-5" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">Candidature</h3>
            <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
              Vous ne trouvez pas votre poste ? Envoyez une candidature spontanée.
            </p>
            <Link
              href="/recrutement"
              className="inline-block w-full text-center px-4 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent-hover transition-colors duration-200"
            >
              Candidature spontanée
            </Link>
          </div>
        )

      case 'contact':
        return (
          <div className="rounded-2xl border border-black/8 bg-white p-5" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">Contact rapide</h3>
            <p className="text-sm text-neutral-600 mb-4 leading-relaxed">
              {isContactPage ? 'Parlons de votre projet. Réponse rapide.' : 'Parlons de votre projet et recevez une réponse rapide.'}
            </p>
            <div className="flex flex-col gap-2">
              {isContactPage ? (
                <>
                  <a
                    href="tel:+33559703386"
                    className="inline-block w-full text-center px-4 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent-hover transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                    aria-label="Appeler Façon de Fer"
                  >
                    Appeler maintenant
                  </a>
                  <a
                    href="mailto:assistante@facondefer.fr?subject=Demande%20de%20devis%20-%20Façon%20de%20Fer"
                    className="inline-block w-full text-center px-4 py-2.5 border border-neutral-300 text-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                    aria-label="Envoyer un email à Façon de Fer"
                  >
                    Envoyer un email
                  </a>
                </>
              ) : (
                <>
                  <Link
                    href="/contact"
                    className="inline-block w-full text-center px-4 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent-hover transition-colors duration-200"
                  >
                    Demander un devis
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-block w-full text-center px-4 py-2.5 border border-neutral-300 text-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-50 transition-colors duration-200"
                  >
                    Nous écrire
                  </Link>
                </>
              )}
            </div>
            {isContactPage && (
              <div className="mt-5 pt-5 border-t border-black/5 space-y-2">
                <p className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">Horaires d'ouverture</p>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    Lun–Ven : 09h00–12h00 • 13h30–17h30
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                  <p className="text-sm text-neutral-600 leading-relaxed flex-1">
                    Réponse par email sous 48h ouvrées
                  </p>
                </div>
              </div>
            )}
          </div>
        )

      case 'metiers':
        return (
          <div className="rounded-2xl border border-black/8 bg-white p-5" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
            <h3 className="text-lg font-semibold text-neutral-900 mb-3">Notre méthode</h3>
            <ul className="space-y-2.5 mb-4">
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Études & plans
              </li>
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Fabrication atelier
              </li>
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Pose sur chantier
              </li>
            </ul>
            <p className="text-xs text-neutral-500 italic">Une maîtrise complète du process.</p>
          </div>
        )

      case 'realisations':
        return (
          <div className="rounded-2xl border border-black/8 bg-white p-5" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.06)' }}>
            <h3 className="text-lg font-semibold text-neutral-900 mb-3">Savoir-faire</h3>
            <ul className="space-y-2.5 mb-4">
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Conception & étude
              </li>
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Fabrication
              </li>
              <li className="flex items-center gap-2.5 text-sm text-neutral-700">
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                Pose
              </li>
            </ul>
            <Link
              href="/realisations"
              className="inline-block w-full text-center px-4 py-2.5 border border-neutral-300 text-neutral-700 rounded-full text-sm font-medium hover:bg-neutral-50 transition-colors duration-200"
            >
              Voir nos projets
            </Link>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <section
      className="relative py-14 md:py-20 border-b border-black/5 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, rgba(147,193,102,0.10) 0%, rgba(147,193,102,0.04) 35%, rgba(255,255,255,1) 100%)',
      }}
    >
      {/* Photo de fond discrète */}
      {backgroundImageSrc && (
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <Image
              src={backgroundImageSrc}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              style={{
                filter: 'grayscale(1) blur(1.5px)',
                opacity: 0.15,
              }}
              priority={false}
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {/* Overlay blanc pour lisibilité */}
      <div className="absolute inset-0 bg-white/40 z-0" />

      {/* Contenu */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] items-start">
          {/* Colonne gauche - Texte */}
          <ScrollReveal direction="up">
            <div>
              <h1 className="heroTitleUnified text-neutral-900">
                {title}
              </h1>

              {/* Accent line */}
              <ScrollReveal direction="fade" delay={100}>
                <div className="mt-6 h-[2px] w-14 bg-accent rounded-full" />
              </ScrollReveal>

              <p className="mt-4 text-base md:text-lg text-neutral-600 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            </div>
          </ScrollReveal>

          {/* Colonne droite - Bloc variant */}
          <ScrollReveal direction="up" delay={200}>
            {renderRightBlock()}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
