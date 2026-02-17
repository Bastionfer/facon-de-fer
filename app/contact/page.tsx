'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LocationMap from '@/components/LocationMap'
import PageHero from '@/components/PageHero'
import ScrollReveal from '@/components/ScrollReveal'
import CustomSelect from '@/components/CustomSelect'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    email: '',
    typeProjet: '',
    ville: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> | { target: { name: string; value: string } }) => {
    const name = e.target.name
    const value = e.target.value
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <PageHero
          title="Nous contacter"
          subtitle="Un projet en construction métallique ? Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé."
          variant="contact"
        />

        {/* Coordonnées et Formulaire */}
        <ScrollReveal direction="up">
          <section className="bg-neutral-50/60 py-10 md:py-14">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start lg:items-stretch">
                {/* Colonne gauche - Coordonnées + Accès */}
                <ScrollReveal direction="up" delay={100}>
                  <div className="flex flex-col gap-6">
                {/* Card 1 : Nos coordonnées */}
                <div className="glowCard rounded-2xl p-6 md:p-7">
                  <h2 className="text-lg font-semibold tracking-tight text-neutral-900 mb-6">Nos coordonnées</h2>
                  
                  <div className="space-y-5">
                    {/* Téléphone */}
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/5">
                      <div className="min-w-0">
                        <label className="text-xs font-semibold tracking-wide text-neutral-500 uppercase block">
                          Téléphone
                        </label>
                        <a
                          href="tel:+33559703386"
                          className="mt-1 text-sm font-medium text-neutral-900 hover:text-accent transition-colors block"
                        >
                          05 59 70 33 86
                        </a>
                      </div>
                      <a
                        href="tel:+33559703386"
                        className="h-10 w-10 rounded-full border border-black/10 bg-white grid place-items-center shadow-sm hover:bg-neutral-50 hover:border-accent/25 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                        aria-label="Appeler"
                      >
                        <svg
                          className="w-5 h-5 text-neutral-700"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </a>
                    </div>

                    {/* Email */}
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/5">
                      <div className="min-w-0">
                        <label className="text-xs font-semibold tracking-wide text-neutral-500 uppercase block">
                          Email
                        </label>
                        <a
                          href="mailto:assistante@facondefer.fr?subject=Contact%20-%20Façon%20de%20Fer"
                          className="mt-1 text-sm font-medium text-neutral-900 hover:text-accent transition-colors block break-all"
                        >
                          assistante@facondefer.fr
                        </a>
                      </div>
                      <a
                        href="mailto:assistante@facondefer.fr?subject=Contact%20-%20Façon%20de%20Fer"
                        className="h-10 w-10 rounded-full border border-black/10 bg-white grid place-items-center shadow-sm hover:bg-neutral-50 hover:border-accent/25 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                        aria-label="Envoyer un email"
                      >
                        <svg
                          className="w-5 h-5 text-neutral-700"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </a>
                    </div>

                    {/* Bloc Horaires */}
                    <div className="pt-0">
                      <div className="rounded-xl border border-black/5 bg-neutral-50 p-4">
                        <h3 className="text-sm font-semibold text-neutral-800 mb-3">Horaires d'ouverture</h3>
                        <div className="text-sm text-neutral-600 leading-relaxed space-y-1">
                          <p>Ouvert du lundi au vendredi</p>
                          <p>09h00 – 12h00</p>
                          <p>13h30 – 17h30</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card 2 : Accès & informations */}
                <div className="glowCard rounded-2xl p-6 md:p-7">
                  <h2 className="text-lg font-semibold tracking-tight text-neutral-900">Accès & informations</h2>
                  <div className="mt-3 h-px w-12 bg-accent/40" />
                  
                  <div className="mt-6 space-y-6">
                    {/* Zone d'intervention - Chips */}
                    <div>
                      <label className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-3 block">
                        Zone d'intervention
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                          Côte Basque
                        </span>
                        <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                          Sud des Landes
                        </span>
                        <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                          Sud-Ouest
                        </span>
                      </div>
                    </div>

                    {/* Adresse compacte */}
                    <div>
                      <label className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2 block">
                        Adresse
                      </label>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        PA de Lahonce — 64990 Lahonce
                      </p>
                    </div>

                    {/* Actions rapides */}
                    <div>
                      <label className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-3 block">
                        Actions rapides
                      </label>
                      <div className="flex flex-col gap-2">
                        <a
                          href="https://www.google.com/maps/search/?api=1&query=PA+de+Lahonce,+192+rue+Sagardy,+64990+Lahonce"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-accent text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:bg-accent-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                        >
                          Itinéraire
                        </a>
                      </div>
                    </div>

                    {/* Ligne de réassurance */}
                    <div className="pt-4 border-t border-black/5">
                      <p className="text-sm text-neutral-600 leading-relaxed italic">
                        Réponse sous 48h ouvrées.
                      </p>
                    </div>
                  </div>
                </div>
                  </div>
                </ScrollReveal>

                {/* Colonne droite - Formulaire */}
                <ScrollReveal direction="up" delay={200}>
                  <div className="h-full">
                <div className="glowCard rounded-2xl p-6 md:p-7 h-full lg:min-h-[620px] flex flex-col">
                  <h2 className="text-lg font-semibold tracking-tight text-neutral-900 mb-6">Envoyez-nous un message</h2>
                  {isSubmitted ? (
                    <div className="text-center py-8 flex-1 flex flex-col justify-center">
                      <div className="text-5xl mb-4">✓</div>
                      <h3 className="text-xl font-semibold mb-2 text-neutral-900">Message envoyé !</h3>
                      <p className="text-neutral-600 mb-6">
                        Nous vous répondrons dans les plus brefs délais (sous 48h).
                      </p>
                      <button
                        onClick={() => {
                          setIsSubmitted(false)
                          setFormData({
                            nom: '',
                            telephone: '',
                            email: '',
                            typeProjet: '',
                            ville: '',
                            message: '',
                          })
                        }}
                        className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors"
                      >
                        Envoyer un autre message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex h-full flex-col">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Nom */}
                        <div className="md:col-span-1">
                          <label htmlFor="nom" className="block text-sm font-medium text-neutral-700 mb-2">
                            Nom *
                          </label>
                          <input
                            type="text"
                            id="nom"
                            name="nom"
                            autoComplete="name"
                            required
                            aria-required="true"
                            value={formData.nom}
                            onChange={handleChange}
                            className="w-full rounded-xl border border-black/10 px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
                          />
                        </div>

                        {/* Téléphone */}
                        <div className="md:col-span-1">
                          <label
                            htmlFor="telephone"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Téléphone *
                          </label>
                        <input
                          type="tel"
                          id="telephone"
                          name="telephone"
                          autoComplete="tel"
                          inputMode="tel"
                          required
                          aria-required="true"
                          value={formData.telephone}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-black/10 px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
                        />
                        </div>

                        {/* Email */}
                        <div className="md:col-span-1">
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Email *
                          </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          autoComplete="email"
                          inputMode="email"
                          required
                          aria-required="true"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-black/10 px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
                        />
                        </div>

                        {/* Ville */}
                        <div className="md:col-span-1">
                          <label
                            htmlFor="ville"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Ville
                          </label>
                        <input
                          type="text"
                          id="ville"
                          name="ville"
                          autoComplete="address-level2"
                          value={formData.ville}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-black/10 px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all"
                        />
                        </div>

                        {/* Type de projet */}
                        <div className="md:col-span-2">
                          <label
                            htmlFor="typeProjet"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Type de projet
                          </label>
                          <CustomSelect
                            id="typeProjet"
                            name="typeProjet"
                            value={formData.typeProjet}
                            onChange={handleChange}
                            placeholder="Sélectionnez un type"
                            options={[
                              { value: 'construction-metallique', label: 'Construction métallique' },
                              { value: 'clos-couvert', label: 'Clos couvert & étanchéité' },
                              { value: 'metallerie', label: 'Métallerie & serrurerie' },
                              { value: 'renovation', label: 'Rénovation & entretien' },
                              { value: 'desamiantage', label: 'Désamiantage' },
                              { value: 'sous-traitance', label: 'Sous-traitance de pose' },
                              { value: 'autre', label: 'Autre' },
                            ]}
                          />
                        </div>

                        {/* Message */}
                        <div className="md:col-span-2">
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-neutral-700 mb-2"
                          >
                            Message *
                          </label>
                        <textarea
                          id="message"
                          name="message"
                          autoComplete="off"
                          required
                          aria-required="true"
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all resize-none min-h-[180px] md:min-h-[220px]"
                        />
                        </div>
                      </div>

                      {/* Boutons */}
                      <div className="mt-auto pt-6 flex flex-col gap-3">
                        <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-full bg-accent text-white px-6 py-3 text-sm font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                          </button>
                          <a
                            href="tel:+33559703386"
                            className="rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-neutral-800 hover:bg-neutral-50 transition-colors text-center"
                          >
                            Être rappelé
                          </a>
                        </div>

                        {/* Note */}
                        <p className="text-xs text-neutral-500">
                          * Champs obligatoires. Nous vous répondrons sous 48h.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Localisation */}
        <LocationMap />
      </main>
      <Footer />
    </>
  )
}
