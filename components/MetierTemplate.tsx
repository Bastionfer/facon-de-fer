'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Metier } from '@/data/metiers'
import { metiers } from '@/data/metiers'
import RealisationsCarousel from './RealisationsCarousel'

interface MetierTemplateProps {
  metier: Metier
  images: string[]
}

// Mapping des images de fond pour chaque métier
const metierHeroImages: Record<string, string> = {
  'construction-metallique': '/images/metiers/contructionmétallique.jpeg.jpeg',
  'clos-couvert-etancheite': '/images/metiers/closcouvert.jpeg.jpeg',
  'metallerie-serrurerie': '/images/metiers/metallerie.jpeg',
  'renovation-entretien': '/images/metiers/rénovation.jpeg',
  'desamiantage': '/images/metiers/désamiantage.jpeg',
  'sous-traitance-pose': '/images/metiers/sous-traitance.jpeg',
}

export default function MetierTemplate({ metier, images }: MetierTemplateProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)
  const heroImage = metierHeroImages[metier.id] || null
  const showcaseImage = '/images/metiers/reference-interior-design.jpg'
  const fallbackImage = images[0] || heroImage || '/logoqualibat1.jpeg'
  const mainShowcaseImage = showcaseImage || fallbackImage

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  // Icônes pour les avantages (simple SVG inline)
  const benefitIcons = [
    <svg key="0" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>,
    <svg key="1" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 3.75 13.5z" />
    </svg>,
    <svg key="2" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>,
  ]

  return (
    <>
      {/* Hero compact premium */}
      <section className="metierHeroCompact">
        <div className="metierHeroCompactContainer">
          <h1 className="heroTitleUnified metierHeroCompactTitle">{metier.title}</h1>
          {metier.heroSubtitle && (
            <p className="metierHeroCompactSubtitle">{metier.heroSubtitle}</p>
          )}
          <div className="metierHeroCompactCTA">
            <Link href="/contact" className="metierHeroCompactBtn">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* Section métier inspirée du template référence (image + services + description + avantages + formulaire) */}
      <section className="relative mx-auto max-w-6xl px-6 py-16 md:py-20 lg:py-24 soft-section-bg">
        <div className="soft-column-glow" aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-10 items-start">
          {/* Carousel Nos réalisations en premier bloc */}
          <div className="lg:col-span-8 order-1">
            <div className="glowCard relative bg-white/90 backdrop-blur-sm border border-black/5 rounded-3xl shadow-[0_18px_60px_rgba(0,0,0,0.08)] overflow-hidden">
              <RealisationsCarousel images={images} title={metier.title} />
            </div>
          </div>

          {/* Sidebar services + contact + points clés */}
          <div className="lg:col-span-4 order-2 lg:row-span-2 flex flex-col gap-6">
            <div className="glowCard bg-white/90 border border-black/5 rounded-3xl shadow-[0_14px_40px_rgba(0,0,0,0.07)] p-6 md:p-7">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-black/50 mb-1">Nos métiers</p>
                  <h3 className="text-lg font-semibold text-black/90">Parcourir les expertises</h3>
                </div>
              </div>
              <div className="space-y-3">
                {metiers.map((item) => {
                  const isActive = item.id === metier.id
                  return (
                    <Link
                      key={item.id}
                      href={`/nos-metiers/${item.slug}`}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'border-[#93C166]/50 bg-[#93C166]/10 text-black shadow-[0_6px_18px_rgba(147,193,102,0.18)]'
                          : 'border-black/10 bg-white hover:border-[#93C166]/30 hover:bg-[#93C166]/10 text-black/80'
                      }`}
                      aria-label={`Accéder au métier ${item.title}`}
                    >
                      <span>{item.title}</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white text-black/60">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                          <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>

            <div className="glowCard bg-white/90 border border-black/5 rounded-3xl shadow-[0_14px_40px_rgba(0,0,0,0.07)] p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.16em] text-black/50 mb-2">Contact</p>
              <h3 className="text-lg font-semibold text-black/90 mb-4">Demander un devis</h3>
              <form className="space-y-3" onSubmit={handleContactSubmit}>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-black/70" htmlFor="contact-name">Nom</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    className="w-full rounded-2xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-black/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] focus:border-[#93C166]/50 focus:ring-2 focus:ring-[#93C166]/30 outline-none transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-black/70" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    aria-required="true"
                    className="w-full rounded-2xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-black/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] focus:border-[#93C166]/50 focus:ring-2 focus:ring-[#93C166]/30 outline-none transition"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-black/70" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    autoComplete="off"
                    rows={4}
                    required
                    aria-required="true"
                    className="w-full rounded-2xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-black/80 shadow-[0_1px_4px_rgba(0,0,0,0.03)] focus:border-[#93C166]/50 focus:ring-2 focus:ring-[#93C166]/30 outline-none transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-[#1F1F1F] text-white font-semibold text-sm py-3 shadow-[0_12px_30px_rgba(0,0,0,0.16)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C166]"
                  aria-label="Envoyer votre message"
                >
                  Envoyer
                </button>
              </form>
            </div>

            {/* Carte Points clés */}
            <div className="glowCard bg-white/90 border border-black/5 rounded-3xl shadow-[0_14px_40px_rgba(0,0,0,0.07)] p-6 md:p-7 lg:flex-1">
              <p className="text-xs uppercase tracking-[0.16em] text-black/50 mb-2">Points clés</p>
              <h3 className="text-lg font-semibold text-black/90 mb-4">Points clés</h3>
              <div className="space-y-3">
                {metier.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#93C166]/10 border border-[#93C166]/20 flex items-center justify-center shrink-0 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                      <div className="h-5 w-5 text-[#326C4A] [&>svg]:w-full [&>svg]:h-full [&>svg]:stroke-[#326C4A]">
                        {benefitIcons[index % benefitIcons.length]}
                      </div>
                    </div>
                    <div className="flex-1 pt-1.5">
                      <p className="text-sm font-semibold text-black/90 leading-snug">{benefit.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bloc Description */}
          <div className="lg:col-span-8 order-3 space-y-6">
            <div className="glowCard relative bg-white/90 backdrop-blur-sm border border-black/5 rounded-3xl shadow-[0_18px_60px_rgba(0,0,0,0.08)] p-8 md:p-10">
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold bg-[#93C166]/12 text-[#326C4A] border border-[#93C166]/25 mb-5">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                À savoir
              </div>
              <h3 className="text-2xl font-semibold text-black/90 tracking-tight mb-4">Description</h3>
              <p className="text-base md:text-lg leading-7 md:leading-8 text-black/70">
                {metier.description}
              </p>

              {/* Certification conservée en bas */}
              <div className="mt-8 pt-5 border-t border-black/5">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#93C166]/10 border border-[#93C166]/20 flex items-center justify-center">
                    <svg className="h-5 w-5 text-[#326C4A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m6 2.25a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative w-[140px] h-[70px]">
                      <Image
                        src="/logoqualibat1.jpeg"
                        alt="Certification Qualibat"
                        fill
                        sizes="140px"
                        className="object-contain opacity-90"
                        priority={false}
                      />
                    </div>
                    <span className="text-sm font-medium text-black/70">Certification Qualibat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ - Accordion premium */}
      {metier.faq.length > 0 && (
        <section className="metierSection">
          <div className="metierContainer">
            <h2 className="metierSectionTitle">Questions fréquentes</h2>
            <div className="metierFaqContainer">
              {metier.faq.map((item, index) => (
                <div key={index} className="metierFaqItem">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="metierFaqButton"
                    aria-expanded={openFaqIndex === index}
                  >
                    <span className="metierFaqQuestion">{item.question}</span>
                    <svg
                      className={`metierFaqChevron ${openFaqIndex === index ? 'metierFaqChevronOpen' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`metierFaqAnswer ${openFaqIndex === index ? 'metierFaqAnswerOpen' : ''}`}
                  >
                    <p className="metierFaqAnswerText">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Final */}
      <section className="metierCTASection pb-16 md:pb-24">
        <div className="metierContainer">
          <div className="metierCTAContent">
            <h2 className="metierCTATitle">Un projet en {metier.shortTitle.toLowerCase()} ?</h2>
            <p className="metierCTASubtitle">
              Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé
            </p>
            <Link href="/contact" className="metierCTABtn">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
