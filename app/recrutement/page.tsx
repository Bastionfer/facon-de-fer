'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import ScrollReveal from '@/components/ScrollReveal'

interface Offre {
  id: string
  titre: string
  type: string
  zone: string
  duree: string
  horaires: string
  missions: string[]
  profil: string[]
  competences: string[]
}

const offres: Offre[] = [
  {
    id: '1',
    titre: 'Désamianteur Couvreur H/F',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Installation chantier',
      'Opération de retrait en milieu extérieur de couvertures, bardages',
      'Travaux de recouvrement',
    ],
    profil: [
      '1ère expérience souhaitable',
    ],
    competences: [
      'Personne motivée et sérieuse',
    ],
  },
  {
    id: '2',
    titre: 'Monteur en Charpente Métallique',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Montage d\'ossature métallique',
      'Couverture, bardage',
    ],
    profil: [
      '1ère expérience souhaitable',
    ],
    competences: [
      'Personne motivée et sérieuse',
    ],
  },
  {
    id: '3',
    titre: 'Dessinateur / Dessinatrice',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Effectuer les métrés',
      'Réaliser les plans d\'ensemble d\'exécution',
      'Réaliser les carnets de détails et plans de fabrication',
    ],
    profil: [
      'BAC +2 ou BAC +3 (BTS Bâtiment ou Constructions Métalliques)',
      'Expérience de 5 ans minimum',
    ],
    competences: [
      'Maîtrise du logiciel TEKLA',
      'Connaissances techniques',
      'Esprit d\'équipe',
      'Précision et rigueur',
    ],
  },
  {
    id: '4',
    titre: 'Serrurier Métallier H/F',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Réalisation de garde-corps, escaliers, menuiseries acier, clôtures, portails',
      'Interpréter les plans, fabriquer les éléments, ouvrages',
      'Assembler, souder',
    ],
    profil: [
      'Expérience de 5 ans minimum dans un poste similaire',
      'Maîtrise des techniques de soudure et d\'assemblage',
    ],
    competences: [
      'Rigoureux, autonome, sens du détail',
      'Travail en équipe',
    ],
  },
  {
    id: '5',
    titre: 'Ouvrier Spécialisé en Charpente Métallique',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Interprétation de plans structure métallique',
      'Fabrication, assemblage, soudure',
    ],
    profil: [
      'Maîtrise des techniques de soudure et d\'assemblage',
      'Expérience de 5 ans minimum dans un poste similaire',
    ],
    competences: [
      'Rigoureux, autonome, sens du détail',
      'Travail en équipe',
    ],
  },
  {
    id: '6',
    titre: 'Bardeur Couvreur Étancheur',
    type: 'CDI',
    zone: 'Côte Basque + Sud des Landes',
    duree: '35 heures',
    horaires: 'Lundi-Vendredi : 7h30-12h30 et 13h00-15h00',
    missions: [
      'Lire et interpréter des plans',
      'Poser et fixer des éléments de bardage',
      'Pose de couvertures (étanchéité à l\'air et à l\'eau)',
      'Travaux de rénovation de bâtiments',
    ],
    profil: [
      'Expérience de 3 ans minimum',
      'Compétences en bardage, couverture et étanchéité dans le secteur bâtiment neuf ou rénovation',
    ],
    competences: [
      'Rigoureux, autonome, sens du détail',
      'Travail en équipe',
    ],
  },
]

export default function RecrutementPage() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null)

  function toggleAccordion(id: string) {
    setOpenAccordion(openAccordion === id ? null : id)
  }

  function handlePostuler(offre: Offre) {
    const subject = encodeURIComponent(`Candidature - ${offre.titre}`)
    const body = encodeURIComponent(
      `Bonjour,\n\nJe souhaite postuler pour le poste de ${offre.titre}.\n\nCordialement`
    )
    window.location.href = `mailto:assistante@facondefer.fr?subject=${subject}&body=${body}`
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        {/* Hero */}
        <PageHero
          title="Recrutement"
          subtitle="Notre souhait premier : La transmission de notre savoir-faire et l'évolution continue de nos collaborateurs."
          variant="recrutement"
        />

        {/* Offres */}
        <ScrollReveal direction="up">
          <section className="section-padding bg-white pb-16 md:pb-24">
            <div className="container-custom">
              <ScrollReveal direction="fade" delay={100}>
                <div className="mb-12 text-center">
                  <h2 className="mb-4">Nos offres d'emploi</h2>
                  <p className="text-lg text-text-secondary">
                    Découvrez les postes disponibles au sein de notre entreprise
                  </p>
                </div>
              </ScrollReveal>
              <div className="space-y-6 max-w-4xl mx-auto">
                {offres.map((offre, index) => (
                <ScrollReveal key={offre.id} direction="up" delay={150 + (index * 100)}>
                  <article className="glowCard rounded-2xl transition-all duration-200 ease-out hover:-translate-y-[1px]">
                  <div className="p-5 md:p-6">
                    {/* Header: Titre + CTA */}
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-5 md:mb-6">
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-semibold tracking-tight text-neutral-900 leading-tight mb-3">
                          {offre.titre}
                        </h3>
                        {/* Chips uniformisés */}
                        <div className="flex flex-wrap gap-2">
                          {/* Chip Type */}
                          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-full text-sm font-medium border border-neutral-200 bg-neutral-50 text-neutral-700">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>{offre.type}</span>
                          </div>
                          {/* Chip Durée */}
                          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-full text-sm font-medium border border-neutral-200 bg-neutral-50 text-neutral-700">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{offre.duree}</span>
                          </div>
                          {/* Chip Horaires */}
                          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-full text-sm font-medium border border-neutral-200 bg-neutral-50 text-neutral-700">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="hidden sm:inline">{offre.horaires}</span>
                            <span className="sm:hidden">Horaires</span>
                          </div>
                        </div>
                      </div>
                      {/* CTA Desktop - Positionné à droite */}
                      <div className="md:flex-shrink-0">
                        <button
                          onClick={() => handlePostuler(offre)}
                          className="w-full md:w-auto h-10 rounded-full px-5 font-semibold bg-accent text-white hover:bg-accent-hover shadow-sm hover:shadow-md transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/35 focus-visible:ring-offset-2 whitespace-nowrap"
                          aria-label={`Postuler pour le poste ${offre.titre}`}
                        >
                          Je postule
                        </button>
                      </div>
                    </div>

                    {/* Accordéons */}
                    <div className="space-y-1.5">
                      {/* Accordéon Missions */}
                      <div className="rounded-lg border border-neutral-200 overflow-hidden">
                        <button
                          onClick={() => toggleAccordion(`missions-${offre.id}`)}
                          aria-expanded={openAccordion === `missions-${offre.id}`}
                          aria-controls={`missions-content-${offre.id}`}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-neutral-50/40 hover:bg-neutral-50 transition-colors duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/35 focus-visible:ring-inset"
                        >
                          <div className="flex items-center gap-2.5">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-semibold text-sm text-neutral-800">Missions</span>
                          </div>
                          <svg
                            className={`w-4 h-4 text-neutral-500 transition-transform duration-200 flex-shrink-0 ${
                              openAccordion === `missions-${offre.id}` ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <div
                          id={`missions-content-${offre.id}`}
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            openAccordion === `missions-${offre.id}` 
                              ? 'max-h-[1000px] opacity-100' 
                              : 'max-h-0 opacity-0'
                          }`}
                          aria-hidden={openAccordion !== `missions-${offre.id}`}
                        >
                          <div className="px-3.5 pt-2.5 pb-3.5 bg-white">
                            <ul className="space-y-2">
                              {offre.missions.map((mission, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  <span className="text-sm text-neutral-700 leading-relaxed">{mission}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Accordéon Profil recherché */}
                      <div className="rounded-lg border border-neutral-200 overflow-hidden">
                        <button
                          onClick={() => toggleAccordion(`profil-${offre.id}`)}
                          aria-expanded={openAccordion === `profil-${offre.id}`}
                          aria-controls={`profil-content-${offre.id}`}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-neutral-50/40 hover:bg-neutral-50 transition-colors duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/35 focus-visible:ring-inset"
                        >
                          <div className="flex items-center gap-2.5">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="font-semibold text-sm text-neutral-800">Profil recherché</span>
                          </div>
                          <svg
                            className={`w-4 h-4 text-neutral-500 transition-transform duration-200 flex-shrink-0 ${
                              openAccordion === `profil-${offre.id}` ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <div
                          id={`profil-content-${offre.id}`}
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            openAccordion === `profil-${offre.id}` 
                              ? 'max-h-[1000px] opacity-100' 
                              : 'max-h-0 opacity-0'
                          }`}
                          aria-hidden={openAccordion !== `profil-${offre.id}`}
                        >
                          <div className="px-3.5 pt-2.5 pb-3.5 bg-white">
                            <ul className="space-y-2">
                              {offre.profil.map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  <span className="text-sm text-neutral-700 leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Accordéon Compétences requises */}
                      <div className="rounded-lg border border-neutral-200 overflow-hidden">
                        <button
                          onClick={() => toggleAccordion(`competences-${offre.id}`)}
                          aria-expanded={openAccordion === `competences-${offre.id}`}
                          aria-controls={`competences-content-${offre.id}`}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 bg-neutral-50/40 hover:bg-neutral-50 transition-colors duration-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/35 focus-visible:ring-inset"
                        >
                          <div className="flex items-center gap-2.5">
                            <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                            <span className="font-semibold text-sm text-neutral-800">Compétences requises</span>
                          </div>
                          <svg
                            className={`w-4 h-4 text-neutral-500 transition-transform duration-200 flex-shrink-0 ${
                              openAccordion === `competences-${offre.id}` ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        <div
                          id={`competences-content-${offre.id}`}
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            openAccordion === `competences-${offre.id}` 
                              ? 'max-h-[1000px] opacity-100' 
                              : 'max-h-0 opacity-0'
                          }`}
                          aria-hidden={openAccordion !== `competences-${offre.id}`}
                        >
                          <div className="px-3.5 pt-2.5 pb-3.5 bg-white">
                            <ul className="space-y-2">
                              {offre.competences.map((competence, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                  <span className="text-sm text-neutral-700 leading-relaxed">{competence}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {/* Candidature spontanée */}
            <div className="mt-9 md:mt-10 lg:mt-14 py-9 md:py-10 lg:py-14 text-center">
              <div className="container-custom max-w-[880px] mx-auto px-4 md:px-5">
                <div className="glowCard rounded-2xl p-4 md:p-5 lg:p-7 xl:p-9">
                  <h2 className="text-lg md:text-xl font-semibold mb-2.5 md:mb-4 text-text-primary tracking-tight">
                    Candidature spontanée
                  </h2>
                  <p className="text-xs md:text-sm text-text-secondary mb-4 md:mb-5 lg:mb-7 leading-relaxed max-w-[60ch] mx-auto">
                    Vous ne trouvez pas le poste qui vous correspond ? N'hésitez pas à nous envoyer une candidature spontanée.
                  </p>
                  <a
                    href="mailto:assistante@facondefer.fr?subject=Candidature spontanée"
                    className="group inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-white border border-industrial-300 rounded-full text-text-primary font-medium text-xs md:text-sm shadow-sm hover:shadow-md hover:border-industrial-400 hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 w-full md:w-auto justify-center"
                    aria-label="Envoyer une candidature spontanée"
                  >
                    <svg 
                      className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent flex-shrink-0 transition-transform duration-300 group-hover:scale-110" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor" 
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Envoyer ma candidature
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  )
}
