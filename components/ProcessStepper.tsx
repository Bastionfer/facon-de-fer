'use client'

import { useState, useEffect, useRef } from 'react'
import ScrollReveal from './ScrollReveal'

interface Step {
  id: number
  title: string
  description: string
}

const steps: Step[] = [
  {
    id: 1,
    title: 'Étude',
    description: 'Analyse de votre besoin. Proposition claire et chiffrée.',
  },
  {
    id: 2,
    title: 'Fabrication',
    description: 'Atelier & contrôle qualité. Finitions soignées.',
  },
  {
    id: 3,
    title: 'Pose',
    description: 'Organisation chantier. Réception finale avec vous.',
  },
]

export default function ProcessStepper() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null)
  const [focusedStep, setFocusedStep] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const activeStep = hoveredStep || focusedStep

  return (
    <section
      ref={sectionRef}
      className="processStepperSection relative overflow-hidden"
      aria-label="Notre processus"
    >
      <div className="processStepperBackground" aria-hidden="true"></div>
      <div className="container-custom relative z-10">
        <ScrollReveal direction="fade" delay={100}>
          <div className="processStepperHeader text-center mb-8 md:mb-10">
            {/* Pill "Comment ça marche" */}
            <div className="processStepperPillWrapper">
              <span className="processStepperPill">Comment ça marche</span>
            </div>

            {/* Titre */}
            <h2 className="processStepperMainTitle text-text-primary text-3xl md:text-4xl lg:text-5xl font-bold">
              Notre processus
            </h2>

            {/* Sous-titre */}
            <p className="processStepperSubtitle text-base md:text-lg text-text-secondary max-w-2xl mx-auto">
              De l'étude à la pose, un accompagnement complet pour votre projet
            </p>
          </div>
        </ScrollReveal>

        {/* Stepper Desktop - Horizontal */}
        <div className="hidden md:block">
          <div className="processStepperDesktop">
            {/* Ligne continue */}
            <div className="processStepperLine" aria-hidden="true">
              {steps.map((step, index) => {
                if (index === steps.length - 1) return null
                const isActive = activeStep !== null && (activeStep === step.id || activeStep === steps[index + 1].id)
                return (
                  <div
                    key={`line-${step.id}`}
                    className={`processStepperLineSegment ${isActive ? 'processStepperLineSegmentActive' : ''}`}
                  />
                )
              })}
            </div>

            {/* Étapes */}
            <div className="processStepperSteps">
              {steps.map((step, index) => {
                const isActive = activeStep === step.id
                const animationDelay = index * 100

                return (
                  <div
                    key={step.id}
                    className="processStepperStep"
                    style={{
                      transitionDelay: isVisible ? `${animationDelay}ms` : '0ms',
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
                    }}
                  >
                    <button
                      type="button"
                      className="processStepperStepButton"
                      onMouseEnter={() => setHoveredStep(step.id)}
                      onMouseLeave={() => setHoveredStep(null)}
                      onFocus={() => setFocusedStep(step.id)}
                      onBlur={() => setFocusedStep(null)}
                      aria-label={`Étape ${step.id} : ${step.title}`}
                    >
                      {/* Cercle numéroté */}
                      <div className={`processStepperCircle ${isActive ? 'processStepperCircleActive' : ''}`}>
                        <span className="processStepperNumber">{step.id}</span>
                      </div>

                      {/* Contenu texte */}
                      <div className="processStepperContent">
                        <h3 className="processStepperTitle">{step.title}</h3>
                        <p className="processStepperDescription">{step.description}</p>
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Stepper Mobile - Vertical */}
        <div className="md:hidden">
          <div className="processStepperMobile">
            {steps.map((step, index) => {
              const isActive = activeStep === step.id
              const animationDelay = index * 100

              return (
                <div
                  key={step.id}
                  className="processStepperMobileStep"
                  style={{
                    transitionDelay: isVisible ? `${animationDelay}ms` : '0ms',
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(16px)',
                  }}
                >
                  {/* Ligne verticale (sauf dernière étape) */}
                  {index < steps.length - 1 && (
                    <div className="processStepperMobileLine" aria-hidden="true">
                      <div
                        className={`processStepperMobileLineSegment ${isActive && activeStep === steps[index + 1].id ? 'processStepperMobileLineSegmentActive' : ''}`}
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    className="processStepperMobileButton"
                    onMouseEnter={() => setHoveredStep(step.id)}
                    onMouseLeave={() => setHoveredStep(null)}
                    onFocus={() => setFocusedStep(step.id)}
                    onBlur={() => setFocusedStep(null)}
                    aria-label={`Étape ${step.id} : ${step.title}`}
                  >
                    {/* Cercle numéroté */}
                    <div className={`processStepperMobileCircle ${isActive ? 'processStepperMobileCircleActive' : ''}`}>
                      <span className="processStepperMobileNumber">{step.id}</span>
                    </div>

                    {/* Contenu texte */}
                    <div className="processStepperMobileContent">
                      <h3 className="processStepperMobileTitle">{step.title}</h3>
                      <p className="processStepperMobileDescription">{step.description}</p>
                    </div>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
