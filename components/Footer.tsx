import Link from 'next/link'
import Image from 'next/image'

const navigation = {
  metiers: [
    { name: 'Construction métallique', href: '/nos-metiers/construction-metallique' },
    { name: 'Clos couvert & étanchéité', href: '/nos-metiers/clos-couvert-etancheite' },
    { name: 'Métallerie & serrurerie', href: '/nos-metiers/metallerie-serrurerie' },
    { name: 'Rénovation & entretien', href: '/nos-metiers/renovation-entretien' },
    { name: 'Désamiantage', href: '/nos-metiers/desamiantage' },
    { name: 'Sous-traitance de pose', href: '/nos-metiers/sous-traitance-pose' },
  ],
  entreprise: [
    { name: 'Nous contacter', href: '/contact' },
    { name: 'Recrutement', href: '/recrutement' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-6 md:py-8 lg:py-8">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 lg:gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            {/* Logo agrandi + noir&blanc */}
            <div className="relative w-[180px] md:w-[220px] lg:w-[240px] h-auto">
              <Image
                src="/logo1.jpeg.png"
                alt="Façon de Fer"
                width={240}
                height={240}
                className="w-full h-auto object-contain grayscale contrast-110 brightness-110 opacity-90"
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 220px, 180px"
                priority={false}
              />
            </div>
          </div>

          {/* Métiers */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Nos métiers</h4>
            <ul className="space-y-1.5 text-sm text-white/70">
              {navigation.metiers.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Entreprise</h4>
            <ul className="space-y-1.5 text-sm text-white/70">
              {navigation.entreprise.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (certifications supprimées) */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-semibold text-white">Contact</h4>

            <address className="text-sm not-italic space-y-2.5 text-white/70">
              <p className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 text-white flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=PA+de+Lahonce,+192+rue+Sagardy,+64990+Lahonce"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  PA de Lahonce
                  <br />
                  192 rue Sagardy
                  <br />
                  64990 Lahonce
                </a>
              </p>

              <p className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-white flex-shrink-0"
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

                <a
                  href="tel:+33559703386"
                  className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  05 59 70 33 86
                </a>
              </p>

              <p className="flex items-center gap-3">
                <svg
                  className="w-4 h-4 text-white flex-shrink-0"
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

                <a
                  href="mailto:assistante@facondefer.fr"
                  className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  assistante@facondefer.fr
                </a>
              </p>

              <p className="pt-1">
                <a
                  href="https://fr.linkedin.com/company/facon-de-fer?trk=public_profile_topcard-current-company"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-white/15 text-white transition-colors duration-200 hover:text-[#93C166] hover:border-[#93C166]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  aria-label="LinkedIn Facon de Fer"
                >
                  <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-white/70">
              &copy; {new Date().getFullYear()} Façon de Fer. Tous droits réservés.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-white/70 sm:justify-end">
              <Link
                href="/mentions-legales"
                className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Mentions légales
              </Link>
              <Link
                href="/politique-de-confidentialite"
                className="transition-colors duration-200 hover:text-[#93C166] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C166]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Confidentialité
              </Link>
              <span className="text-white/70">Site réalisé par MINARY GROUP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
