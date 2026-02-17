import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Mentions légales',
  description: 'Mentions légales du site Façon de Fer - Informations sur l\'éditeur, l\'hébergement et les données personnelles.',
}

export default function MentionsLegalesPage() {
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
                <span>Informations</span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-4">
                Mentions légales
              </h1>
              <p className="text-base md:text-lg text-black/70 max-w-2xl mx-auto">
                Informations légales concernant l'édition et l'hébergement du site
              </p>
            </div>

            {/* Trait fin vert */}
            <div className="flex justify-center mb-10">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#93C166] to-transparent" />
            </div>

            {/* Card principale */}
            <div className="bg-white rounded-3xl border border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-8 md:p-10 lg:p-12">
              <div className="prose prose-lg max-w-none">
                {/* Éditeur du site */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Éditeur du site</h2>
                  <div className="text-black/70 space-y-2">
                    <p>
                      <strong className="text-black">Façon de Fer</strong>
                    </p>
                    <p>
                      PA de Lahonce<br />
                      192 rue Sagardy<br />
                      64990 Lahonce
                    </p>
                    <p>
                      Téléphone : <a href="tel:+33559703386" className="text-[#93C166] hover:underline">05 59 70 33 86</a>
                    </p>
                    <p>
                      Email : <a href="mailto:assistante@facondefer.fr" className="text-[#93C166] hover:underline">assistante@facondefer.fr</a>
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Informations légales */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Informations légales</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      <strong className="text-black">Forme juridique :</strong> [À compléter - ex: SARL, SAS, etc.]
                    </p>
                    <p>
                      <strong className="text-black">SIRET :</strong> [À compléter]
                    </p>
                    <p>
                      <strong className="text-black">RCS / RM :</strong> [À compléter - ex: RCS Bayonne B XXX XXX XXX]
                    </p>
                    <p>
                      <strong className="text-black">N° TVA intracommunautaire :</strong> [À compléter]
                    </p>
                    <p>
                      <strong className="text-black">Directeur de publication :</strong> [À compléter - nom et prénom]
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Hébergement */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Hébergement</h2>
                  <div className="text-black/70 space-y-2">
                    <p>
                      Le site est hébergé par : <strong className="text-black">[À compléter - nom de l'hébergeur]</strong>
                    </p>
                    <p className="text-sm italic text-black/60">
                      Note : Mettre l'hébergeur réel du site (ex: Vercel, OVH, etc.)
                    </p>
                    <p>
                      Adresse : [À compléter - adresse de l'hébergeur]
                    </p>
                    <p>
                      Téléphone : [À compléter]
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Propriété intellectuelle */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Propriété intellectuelle</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
                    </p>
                    <p>
                      La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse de l'éditeur.
                    </p>
                    <p>
                      La reproduction des textes de ce site sur un support papier est autorisée, notamment dans un cadre pédagogique, sous réserve du respect des trois conditions suivantes :
                    </p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>gratuité de la diffusion</li>
                      <li>respect de l'intégrité des documents reproduits (pas de modification ni altération)</li>
                      <li>citation claire et lisible de la source sous la forme : "Document issu du site www.facondefer.fr - Droits de reproduction réservés et limités"</li>
                    </ul>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Responsabilité */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Responsabilité</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.
                    </p>
                    <p>
                      Si vous constatez une lacune, erreur ou ce qui parait être un dysfonctionnement, merci de bien vouloir le signaler par email à <a href="mailto:assistante@facondefer.fr" className="text-[#93C166] hover:underline">assistante@facondefer.fr</a>, en décrivant le problème de la façon la plus précise possible.
                    </p>
                    <p>
                      Tout contenu téléchargé se fait aux risques et périls de l'utilisateur et sous sa seule responsabilité. En conséquence, Façon de Fer ne saurait être tenu responsable d'un quelconque dommage subi par l'ordinateur de l'utilisateur ou d'une quelconque perte de données consécutive au téléchargement.
                    </p>
                    <p>
                      Les liens hypertextes mis en place dans le cadre du présent site en direction d'autres ressources présentes sur le réseau Internet ne sauraient engager la responsabilité de Façon de Fer.
                    </p>
                  </div>
                </section>

                {/* Séparateur */}
                <div className="h-px bg-gradient-to-r from-transparent via-black/10 to-transparent my-10" />

                {/* Données personnelles */}
                <section className="mb-10">
                  <h2 className="text-2xl font-semibold text-black mb-4">Données personnelles</h2>
                  <div className="text-black/70 space-y-3">
                    <p>
                      Conformément aux dispositions de la loi n° 78-17 du 6 janvier 1978 modifiée relative à l'informatique, aux fichiers et aux libertés, vous disposez d'un droit d'accès, de modification et de suppression des données qui vous concernent.
                    </p>
                    <p>
                      Vous pouvez exercer ce droit en nous contactant à l'adresse : <a href="mailto:assistante@facondefer.fr" className="text-[#93C166] hover:underline">assistante@facondefer.fr</a>
                    </p>
                    <p>
                      Pour plus d'informations sur le traitement de vos données personnelles, consultez notre <Link href="/politique-de-confidentialite" className="text-[#93C166] hover:underline font-medium">politique de confidentialité</Link>.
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
