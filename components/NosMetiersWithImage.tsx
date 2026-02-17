'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ScrollReveal from '@/components/ScrollReveal'
import { metiers } from '@/data/metiers'

// Mapping des images pour chaque métier (à adapter selon les images disponibles)
const metierImages: Record<string, string> = {
  'construction-metallique': '/images/metiers/contructionmétallique.jpeg.jpeg',
  'clos-couvert-etancheite': '/images/metiers/closcouvert.jpeg.jpeg',
  'metallerie-serrurerie': '/images/metiers/metallerie.jpeg',
  'renovation-entretien': '/images/metiers/rénovation.jpeg',
  'desamiantage': '/images/metiers/désamiantage.jpeg',
  'sous-traitance-pose': '/images/metiers/sous-traitance.jpeg',
}

export default function NosMetiersWithImage() {
  return (
    <ScrollReveal direction="up">
      <section className="py-8 md:py-12 lg:py-16 bg-[#F5F5F5] relative">
        <div className="container-custom">
          {/* Header centré - style template */}
          <ScrollReveal direction="fade" delay={100}>
            <div className="text-center mb-8 md:mb-10">
              {/* Badge supérieur - style template */}
              <div className="inline-block mb-3">
                <span className="text-accent text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
                  Nos Métiers
                </span>
              </div>
              
              {/* Titre principal */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-text-primary mb-3">
                Expertise technique à votre service
              </h2>
              
              {/* Sous-titre optionnel */}
              <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
                Maîtrise complète du process : études, fabrication et pose
              </p>
            </div>
          </ScrollReveal>

          {/* Grille de cartes - style template */}
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {metiers.map((metier, index) => {
              const imagePath = metierImages[metier.slug] || '/images/metiers/contructionmétallique.jpeg.jpeg'
              // Extraire la première phrase de la description
              const firstSentence = metier.description.split('.')[0] + '.'
              
              return (
                <ScrollReveal key={metier.id} direction="up" delay={100 + (index * 100)}>
                  <Link
                    href={`/nos-metiers/${metier.slug}`}
                    className="group block"
                  >
                    {/* Carte verticale - style moderne avec angles arrondis */}
                    <div className="glowCardMetier relative aspect-[3/2] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                      {/* Image plein fond */}
                      <div className="absolute inset-0 overflow-hidden">
                        <Image
                          src={imagePath}
                          alt={metier.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-110"
                          style={{
                            filter: 'brightness(0.75) contrast(1.1)',
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = 'none'
                          }}
                        />
                        
                        {/* Overlay sombre pour lisibilité - s'éclaircit au hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20 transition-opacity duration-500 group-hover:from-black/50 group-hover:via-black/30 group-hover:to-black/10" />
                      </div>

                      {/* Contenu texte en bas - style template */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
                        {/* Titre du métier */}
                        <h3 className="text-white text-xl md:text-2xl font-bold mb-2 transition-colors duration-300 group-hover:text-accent drop-shadow-lg">
                          {metier.title}
                        </h3>
                        
                        {/* Description courte */}
                        <p className="text-gray-200 text-sm md:text-base mb-4 line-clamp-2 transition-colors duration-300 group-hover:text-white drop-shadow-md">
                          {firstSentence}
                        </p>

                        {/* Lien "Voir le métier" - apparaît au hover */}
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-accent font-medium text-sm">
                            Voir le métier
                          </span>
                          <svg
                            className="w-4 h-4 text-accent transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              )
            })}
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}
