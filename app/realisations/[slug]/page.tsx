import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AnimatedGreenFilament from '@/components/AnimatedGreenFilament'
import { getRealisationBySlug, realisations } from '@/data/realisations'

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return realisations.map((realisation) => ({
    slug: realisation.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const realisation = getRealisationBySlug(params.slug)
  if (!realisation) {
    return {}
  }
  return {
    title: realisation.seo?.title || realisation.title,
    description: realisation.seo?.description || realisation.description,
    openGraph: {
      title: realisation.seo?.title || `${realisation.title} | Façon de Fer`,
      description: realisation.seo?.description || realisation.description,
    },
  }
}

export default function RealisationDetailPage({ params }: PageProps) {
  const realisation = getRealisationBySlug(params.slug)
  if (!realisation) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        {/* Hero */}
        <section className="py-12 md:py-16 lg:py-20 relative bg-gradient-to-br from-[#93C166] to-[#7FB054]">
          <div className="container-custom relative z-10">
            <Link
              href="/realisations"
              className="inline-flex items-center text-white/90 hover:text-white mb-4 md:mb-5 transition-colors"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
              Retour aux réalisations
            </Link>
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-sm font-medium text-white/80 uppercase">
                  {realisation.clientType}
                </span>
                <span className="text-sm text-white/60">•</span>
                <span className="text-sm text-white/80">{realisation.year}</span>
              </div>
              <h1 className="mb-3 md:mb-4 text-white text-4xl md:text-5xl lg:text-6xl font-bold">
                {realisation.title}
              </h1>
              <p className="text-lg text-white/95 mb-3 font-normal">{realisation.description}</p>
              {realisation.projectType && (
                <p className="text-sm text-white/80">{realisation.projectType}</p>
              )}
            </div>
          </div>
        </section>

        {/* Images */}
        <section className="bg-white border-y border-gray-200">
          <div className="container-custom py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {realisation.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-[16/10] bg-gray-200 rounded-xl overflow-hidden"
                >
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <svg
                      className="w-24 h-24"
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
              ))}
            </div>
          </div>
        </section>

        {/* Détails */}
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                {realisation.context && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Contexte</h2>
                    <p className="text-gray-700 leading-relaxed">{realisation.context}</p>
                  </div>
                )}
                {realisation.mission && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Notre mission</h2>
                    <p className="text-gray-700 leading-relaxed">{realisation.mission}</p>
                  </div>
                )}
                {realisation.details && (
                  <div>
                    <h2 className="text-2xl font-semibold mb-4">Détails techniques</h2>
                    <dl className="space-y-3">
                      {realisation.details.surface && (
                        <div className="flex">
                          <dt className="text-sm font-medium text-gray-500 w-32">Surface :</dt>
                          <dd className="text-gray-900">{realisation.details.surface}</dd>
                        </div>
                      )}
                      {realisation.details.structure && (
                        <div className="flex">
                          <dt className="text-sm font-medium text-gray-500 w-32">Structure :</dt>
                          <dd className="text-gray-900">{realisation.details.structure}</dd>
                        </div>
                      )}
                      {realisation.details.envelope && (
                        <div className="flex">
                          <dt className="text-sm font-medium text-gray-500 w-32">Enveloppe :</dt>
                          <dd className="text-gray-900">{realisation.details.envelope}</dd>
                        </div>
                      )}
                      {realisation.details.specificities && (
                        <div className="flex">
                          <dt className="text-sm font-medium text-gray-500 w-32">Spécificités :</dt>
                          <dd className="text-gray-900">{realisation.details.specificities}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                )}
              </div>
              <div className="lg:col-span-1">
                <div className="card p-6">
                  <h3 className="text-lg font-semibold mb-6">Informations du projet</h3>
                  <dl className="space-y-4">
                    <div>
                      <dt className="text-sm font-medium text-gray-500 mb-1">Lieu</dt>
                      <dd className="text-gray-900">{realisation.location}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500 mb-1">Année</dt>
                      <dd className="text-gray-900">{realisation.year}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500 mb-1">Type de client</dt>
                      <dd className="text-gray-900">{realisation.clientType}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500 mb-1">Type de projet</dt>
                      <dd className="text-gray-900">{realisation.projectType}</dd>
                    </div>
                    <div>
                      <dt className="text-sm font-medium text-gray-500 mb-1">Services</dt>
                      <dd className="text-gray-900">
                        <ul className="list-disc list-inside space-y-1">
                          {realisation.services.map((service, idx) => (
                            <li key={idx} className="text-sm">{service}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <Link href="/contact" className="btn-primary w-full text-center">
                      Demander un devis
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

