import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité de Façon de Fer - Protection des données personnelles et conformité RGPD.',
}

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F5F5F5] relative overflow-hidden">
        {/* Halo radial très discret en arrière-plan */}
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_50%_0%,rgba(147,193,102,0.02),transparent_55%)] pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 py-12 md:py-16 lg:py-20">
          <div className="container-custom max-w-4xl">
            {/* Badge pill */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#93C166]/12 px-4 py-1.5 text-xs font-semibold text-[#326C4A] border border-[#93C166]/25">
                <div className="w-2 h-2 rounded-full bg-[#93C166]" />
                <span>Confidentialité</span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-4">
                Politique de confidentialité
              </h1>
              <p className="text-base md:text-lg text-black/70 max-w-2xl mx-auto">
                Protection de vos données personnelles et conformité au RGPD
              </p>
            </div>

            {/* Trait fin vert */}
            <div className="flex justify-center mb-10">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#93C166] to-transparent" />
            </div>

            {/* Card principale */}
            <div className="bg-white rounded-3xl border border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-8 md:p-10 lg:p-12">
              <div className="prose prose-lg max-w-none">
                {/* Responsable du traitement */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Responsable du traitement</h2>
                  <div className="text-black/70 space-y-2">
                    <p>
                      Le responsable du traitement des données personnelles est :
                    </p>
                    <p>
                      <strong className="text-black">Façon de Fer</strong><br />
                      PA de Lahonce<br />
                      192 rue Sagardy<br />
                      64990 Lahonce
                    </p>
                    <p>
                      Téléphone : <a href="tel:+33559703386" className="text-[#93C166] hover:underline">05 59 70 33 86</a><br />
                      Email : <a href="mailto:assistante@facondefer.fr" className="text-[#93C166] hover:underline">assistante@facondefer.fr</a>
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Données collectées */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Données collectées</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Dans le cadre de l'utilisation de notre site, nous sommes amenés à collecter les données personnelles suivantes :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong className="text-black">Formulaire de contact :</strong> nom, prénom, téléphone, email, ville, type de projet, message</li>
                      <li><strong className="text-black">Formulaire de devis :</strong> nom, prénom, téléphone, email, adresse, description du projet</li>
                      <li><strong className="text-black">Données de navigation :</strong> adresse IP, type de navigateur, pages visitées, durée de visite (via cookies techniques)</li>
                    </ul>
                    <p>
                      Ces données sont collectées directement auprès de vous lorsque vous remplissez nos formulaires ou naviguez sur notre site.
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Finalités */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Finalités du traitement</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Vos données personnelles sont traitées pour les finalités suivantes :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Répondre à vos demandes de contact et de devis</li>
                      <li>Vous contacter concernant votre projet de construction métallique</li>
                      <li>Améliorer nos services et notre site web</li>
                      <li>Respecter nos obligations légales et réglementaires</li>
                      <li>Gérer la relation client et le suivi des projets</li>
                    </ul>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Base légale */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Base légale</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Le traitement de vos données personnelles est fondé sur :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong className="text-black">Votre consentement</strong> lorsque vous remplissez nos formulaires de contact</li>
                      <li><strong className="text-black">L'exécution d'un contrat</strong> ou de mesures précontractuelles pour la réalisation de votre projet</li>
                      <li><strong className="text-black">Notre intérêt légitime</strong> pour l'amélioration de nos services et la gestion de la relation client</li>
                      <li><strong className="text-black">Le respect d'obligations légales</strong> en matière comptable et fiscale</li>
                    </ul>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Durée de conservation */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Durée de conservation</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Vos données personnelles sont conservées pour les durées suivantes :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong className="text-black">Données de contact :</strong> 3 ans à compter du dernier contact [À compléter si tu veux préciser]</li>
                      <li><strong className="text-black">Données clients :</strong> durée de la relation contractuelle + 10 ans (obligations comptables)</li>
                      <li><strong className="text-black">Données de navigation :</strong> 13 mois maximum (cookies)</li>
                    </ul>
                    <p className="text-sm italic text-black/60">
                      Note : [À compléter si tu veux préciser les durées exactes selon tes besoins]
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Destinataires */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Destinataires des données</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Vos données personnelles sont destinées à :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>Les services internes de Façon de Fer (commercial, administratif, technique)</li>
                      <li>Nos prestataires techniques (hébergeur, outils de gestion) dans le cadre strict de leurs missions</li>
                      <li>Les autorités compétentes en cas d'obligation légale</li>
                    </ul>
                    <p>
                      Nous ne vendons ni ne louons vos données personnelles à des tiers à des fins commerciales.
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Droits RGPD */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Vos droits</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez des droits suivants :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong className="text-black">Droit d'accès :</strong> vous pouvez obtenir une copie de vos données personnelles</li>
                      <li><strong className="text-black">Droit de rectification :</strong> vous pouvez demander la correction de vos données inexactes</li>
                      <li><strong className="text-black">Droit à l'effacement :</strong> vous pouvez demander la suppression de vos données dans certains cas</li>
                      <li><strong className="text-black">Droit à la limitation :</strong> vous pouvez demander la limitation du traitement de vos données</li>
                      <li><strong className="text-black">Droit à la portabilité :</strong> vous pouvez récupérer vos données dans un format structuré</li>
                      <li><strong className="text-black">Droit d'opposition :</strong> vous pouvez vous opposer au traitement de vos données pour des motifs légitimes</li>
                      <li><strong className="text-black">Droit de retirer votre consentement :</strong> à tout moment, sans affecter le traitement effectué avant le retrait</li>
                    </ul>
                    <p>
                      Pour exercer ces droits, vous pouvez nous contacter à l'adresse suivante :
                    </p>
                    <p>
                      <strong className="text-black">Email :</strong> <a href="mailto:assistante@facondefer.fr" className="text-[#93C166] hover:underline">assistante@facondefer.fr</a><br />
                      <strong className="text-black">Par courrier :</strong> Façon de Fer, PA de Lahonce, 192 rue Sagardy, 64990 Lahonce
                    </p>
                    <p>
                      Vous avez également le droit d'introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL) si vous estimez que le traitement de vos données personnelles constitue une violation de la réglementation applicable.
                    </p>
                    <p className="text-sm">
                      <strong className="text-black">CNIL :</strong> 3 Place de Fontenoy - TSA 80715 - 75334 PARIS CEDEX 07<br />
                      Téléphone : 01 53 73 22 22 | Site web : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-[#93C166] hover:underline">www.cnil.fr</a>
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Cookies */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Cookies</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Notre site utilise des cookies techniques nécessaires au fonctionnement du site. Ces cookies ne nécessitent pas votre consentement préalable.
                    </p>
                    <p>
                      Nous n'utilisons pas de cookies de suivi publicitaire ou de cookies de réseaux sociaux nécessitant votre consentement.
                    </p>
                    <p>
                      Vous pouvez configurer votre navigateur pour refuser les cookies, mais certaines fonctionnalités du site pourraient ne plus être accessibles.
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Sécurité */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Sécurité des données</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Nous mettons en œuvre toutes les mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, perte, destruction ou altération.
                    </p>
                    <p>
                      Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n'est totalement sécurisée. Nous ne pouvons donc garantir une sécurité absolue.
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Dernière mise à jour */}
                <section>
                  <p className="text-sm text-black/60 italic">
                    Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </section>
              </div>
            </div>

            {/* CTA Retour */}
            <div className="flex justify-center mt-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-[#93C166] text-white px-6 py-3 font-semibold hover:bg-[#7FB054] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
