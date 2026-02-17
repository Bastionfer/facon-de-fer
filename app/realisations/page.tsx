'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { realisations } from '@/data/realisations'

const clientTypeFilters = [
  { value: '', label: 'Tous les types' },
  { value: 'Industriel', label: 'Industriel' },
  { value: 'Agricole', label: 'Agricole' },
  { value: 'Tertiaire', label: 'Tertiaire' },
]

// Récupérer tous les services uniques
const allServices = Array.from(
  new Set(realisations.flatMap((r) => r.services))
).sort()

const serviceFilters = [
  { value: '', label: 'Tous les services' },
  ...allServices.map((service) => ({ value: service, label: service })),
]

export default function RealisationsPage() {
  const [selectedClientType, setSelectedClientType] = useState('')
  const [selectedService, setSelectedService] = useState('')

  const filteredRealisations = realisations.filter((r) => {
    if (selectedClientType && r.clientType !== selectedClientType) return false
    if (selectedService && !r.services.some((s) => s === selectedService)) return false
    return true
  })

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        {/* Hero */}
        <PageHero
          title="Nos réalisations"
          subtitle="Découvrez nos projets de construction métallique sur la Côte Basque et le Sud-Ouest"
          variant="realisations"
          backgroundImageSrc="/images/realisations/réalisation 1.jpg"
        />

        {/* Filtres */}
        <section className="bg-white border-y border-gray-200">
          <div className="container-custom py-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="client-type-filter" className="block text-sm font-medium text-gray-700 mb-2">
                  Type de client
                </label>
                <select
                  id="client-type-filter"
                  value={selectedClientType}
                  onChange={(e) => setSelectedClientType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                >
                  {clientTypeFilters.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label htmlFor="service-filter" className="block text-sm font-medium text-gray-700 mb-2">
                  Service
                </label>
                <select
                  id="service-filter"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900"
                >
                  {serviceFilters.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>
              </div>
              {(selectedClientType || selectedService) && (
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSelectedClientType('')
                      setSelectedService('')
                    }}
                    className="btn-outline"
                  >
                    Réinitialiser
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Grille réalisations */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            {filteredRealisations.length > 0 ? (
              <>
                <div className="mb-6 text-sm text-gray-600">
                  {filteredRealisations.length} réalisation{filteredRealisations.length > 1 ? 's' : ''} trouvée{filteredRealisations.length > 1 ? 's' : ''}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRealisations.map((realisation) => (
                    <Link
                      key={realisation.id}
                      href={`/realisations/${realisation.slug}`}
                      className="card group transition-all duration-300"
                    >
                      <div className="aspect-[16/10] bg-gray-200 relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                          <svg
                            className="w-16 h-16"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-gray-500 uppercase">
                            {realisation.clientType}
                          </span>
                          <span className="text-xs text-gray-500">{realisation.year}</span>
                        </div>
                        <h3 className="text-base font-semibold mb-2 group-hover:text-gray-600 transition-colors">
                          {realisation.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">{realisation.description}</p>
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-sm text-gray-500">{realisation.location}</div>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {realisation.services.slice(0, 2).map((service, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded"
                            >
                              {service}
                            </span>
                          ))}
                          {realisation.services.length > 2 && (
                            <span className="text-xs text-gray-500">+{realisation.services.length - 2}</span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-gray-600 mb-4">
                  Aucune réalisation ne correspond à vos critères.
                </p>
                <button
                  onClick={() => {
                    setSelectedClientType('')
                    setSelectedService('')
                  }}
                  className="btn-outline"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

