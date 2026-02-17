import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import NeonCard from '@/components/NeonCard'
import LocationMap from '@/components/LocationMap'
import HighlightTitle from '@/components/HighlightTitle'
import ScrollReveal from '@/components/ScrollReveal'
import NosMetiersWithImage from '@/components/NosMetiersWithImage'
import CountUp from '@/components/CountUp'
import ProcessStepper from '@/components/ProcessStepper'
import { metiers } from '@/data/metiers'

export const metadata: Metadata = {
  title: 'Accueil',
  description: 'Façon de Fer - Spécialiste de la construction métallique, clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest.',
  openGraph: {
    title: 'Façon de Fer - Construction Métallique Côte Basque & Sud-Ouest',
    description: 'Spécialiste de la construction métallique, clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest.',
  },
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main data-homepage="true">
        {/* Hero */}
        <Hero
          title="Façon de Fer"
          subtitle=""
          primaryCta={{ text: 'Découvrir nos métiers', href: '/nos-metiers' }}
          secondaryCta={{ text: 'Contacter', href: '/contact' }}
          showFilament={false}
        />

        {/* Notre expertise à votre service */}
        <ScrollReveal direction="up">
          <section className="py-16 md:py-20 lg:py-24 bg-[radial-gradient(1200px_circle_at_50%_0%,rgba(147,193,102,0.08),transparent_55%)]">
            <div className="container-custom">
              <div className="mx-auto max-w-6xl px-6 lg:px-8">
                <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
                  {/* Colonne gauche - Texte */}
                  <div className="flex flex-col">
                    {/* Badge "À savoir" */}
                    <div className="inline-flex items-center rounded-full bg-[#93C166]/15 px-3 py-1 text-xs font-medium text-[#326C4A] mb-4 w-fit">
                      À savoir
                    </div>
                    
                    {/* Titre principal */}
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-900 mb-5">
                      Une expertise reconnue en construction métallique
                    </h2>
                    
                    {/* Paragraphe */}
                    <p className="mt-5 text-base leading-7 text-neutral-600 max-w-xl">
                      <strong className="font-semibold text-text-primary">Façon de Fer</strong> est une entreprise certifiée Qualibat spécialisée en construction métallique, 
                      clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest. 
                      Nous accompagnons les professionnels dans la réalisation de leurs projets : 
                      conception sur-mesure, fabrication en atelier et pose par des équipes qualifiées.
                    </p>
                    
                    {/* Liste d'avantages avec checkmarks */}
                    <div className="mt-8 space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#93C166]/20 text-[#326C4A] flex-shrink-0">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-base text-neutral-700">Traçabilité</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#93C166]/20 text-[#326C4A] flex-shrink-0">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-base text-neutral-700">Contrôle qualité</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#93C166]/20 text-[#326C4A] flex-shrink-0">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-base text-neutral-700">Pose qualifiée</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Colonne droite - Vignette avec stats */}
                  <div className="lg:justify-self-end w-full max-w-[560px]">
                    <ScrollReveal direction="up" delay={200}>
                      <div className="glowCard rounded-3xl border border-neutral-200/70 bg-white/70 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm">
                        {/* Header avec icône et nom */}
                        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-neutral-200/50">
                          <div className="w-12 h-12 bg-text-primary rounded-lg flex items-center justify-center flex-shrink-0 p-2">
                            <Image
                              src="/logo1.jpeg.png"
                              alt="Façon de Fer"
                              width={40}
                              height={40}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <h3 className="text-xl md:text-2xl font-bold text-text-primary">Façon de Fer</h3>
                            <p className="text-sm text-text-secondary">Expert en construction métallique • Qualibat</p>
                          </div>
                        </div>
                        
                        {/* 3 indicateurs clés */}
                        <div className="grid grid-cols-3 gap-3 mb-8">
                          {/* Années d'expérience */}
                          <div className="bg-white/50 border border-neutral-200 rounded-3xl p-4 text-center">
                            <svg className="w-6 h-6 text-accent mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <CountUp 
                              value={20} 
                              suffix="+" 
                              durationMs={1800}
                              className="text-2xl md:text-3xl font-bold text-text-primary mb-1 block"
                            />
                            <div className="text-xs text-text-secondary leading-tight">Années<br />d'expérience</div>
                          </div>
                          
                          {/* Projets réalisés */}
                          <div className="bg-white/50 border border-neutral-200 rounded-3xl p-4 text-center">
                            <svg className="w-6 h-6 text-accent mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <CountUp 
                              value={500} 
                              suffix="+" 
                              durationMs={2000}
                              className="text-2xl md:text-3xl font-bold text-text-primary mb-1 block"
                            />
                            <div className="text-xs text-text-secondary leading-tight">Projets<br />réalisés</div>
                          </div>
                          
                          {/* Acteurs locaux */}
                          <div className="bg-white/50 border border-neutral-200 rounded-3xl p-4 text-center">
                            <svg className="w-6 h-6 text-accent mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <CountUp 
                              value="—" 
                              className="text-lg md:text-xl font-bold text-text-primary mb-1 block"
                            />
                            <div className="text-xs text-text-secondary leading-tight">Acteurs<br />locaux</div>
                          </div>
                        </div>
                        
                        {/* Logo Qualibat - intégré */}
                        <div className="pt-8 border-t border-neutral-200/50 text-center">
                          <div className="mb-4">
                            <Image
                              src="/logoqualibat1.jpeg"
                              alt="Certification Qualibat"
                              width={120}
                              height={60}
                              className="mx-auto object-contain"
                            />
                          </div>
                          <div className="flex items-center justify-center gap-2 text-xs text-text-secondary">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>RÉPUBLIQUE FRANÇAISE</span>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Métiers - avec image dynamique au survol */}
        <NosMetiersWithImage />

        {/* Process - Stepper Premium */}
        <ProcessStepper />

        {/* Localisation */}
        <LocationMap />
      </main>
      <Footer />
    </>
  )
}
