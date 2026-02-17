import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import ScrollReveal from '@/components/ScrollReveal'
import { metiers } from '@/data/metiers'

// Mapping des images pour chaque métier
const metierImages: Record<string, string> = {
  'construction-metallique': '/images/metiers/contructionmétallique.jpeg.jpeg',
  'clos-couvert-etancheite': '/images/metiers/closcouvert.jpeg.jpeg',
  'metallerie-serrurerie': '/images/metiers/metallerie.jpeg',
  'renovation-entretien': '/images/metiers/rénovation.jpeg',
  'desamiantage': '/images/metiers/désamiantage.jpeg',
  'sous-traitance-pose': '/images/metiers/sous-traitance.jpeg',
}

export const metadata: Metadata = {
  title: 'Nos métiers',
  description: 'Découvrez nos 6 domaines d\'expertise : construction métallique, clos couvert, métallerie, rénovation, désamiantage et sous-traitance de pose.',
}

export default function MetiersPage() {
  return (
    <>
      <Header />
      <main className="pb-20 md:pb-28 bg-gradient-to-b from-transparent to-black/[0.02]">
        {/* Hero */}
        <PageHero
          title="Nos métiers"
          subtitle="Six domaines d'expertise pour répondre à tous vos besoins en construction métallique"
          variant="metiers"
          backgroundImageSrc="/fondmétier.jpeg"
        />

        {/* Liste des métiers - Cartes paysage */}
        <ScrollReveal direction="up">
          <section className="section-padding bg-white pb-16 md:pb-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
              {/* Liste des cartes paysage */}
              <div className="space-y-6">
                {metiers.map((metier, index) => {
                const imagePath = metierImages[metier.slug] || '/images/metiers/contructionmétallique.jpeg.jpeg'
                
                return (
                  <ScrollReveal key={metier.id} direction="up" delay={100 + (index * 100)}>
                    <Link
                      href={`/nos-metiers/${metier.slug}`}
                      className="glowCardMetier group relative overflow-hidden rounded-2xl bg-white grid grid-cols-1 md:grid-cols-[360px_1fr] md:divide-x md:divide-black/10 focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:ring-offset-2"
                    >
                    {/* Zone image */}
                    <div className="relative w-full md:w-[360px] aspect-[16/10] md:aspect-auto md:min-h-[220px] bg-neutral-200 rounded-xl md:rounded-none md:rounded-l-2xl overflow-hidden">
                      <Image
                        src={imagePath}
                        alt={metier.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 360px"
                      />
                      {/* Overlay très discret */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
                    </div>

                    {/* Zone texte */}
                    <div className="p-6 flex flex-col justify-between bg-white">
                      <div>
                        {/* Titre avec accent line */}
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-1 h-6 bg-accent/40 rounded-full flex-shrink-0 mt-1" />
                          <h3 className="text-lg md:text-xl font-semibold tracking-tight text-neutral-900">
                            {metier.title}
                          </h3>
                        </div>
                        
                        {/* Description scannable */}
                        <p className="mt-2 text-sm md:text-base text-neutral-600 leading-relaxed line-clamp-2 md:line-clamp-3">
                          {metier.description}
                        </p>
                      </div>

                      {/* CTA premium pill */}
                      <div className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/15 hover:border-accent/35 transition-all duration-200 w-fit group-hover:translate-x-[2px]">
                        <span>Voir la fiche métier</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[2px]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </Link>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>
        </section>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  )
}
