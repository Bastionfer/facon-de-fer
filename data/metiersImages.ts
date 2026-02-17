// Images pour chaque métier
// Les images doivent être placées dans public/images/metiers/[metier-id]/

export const metiersImages: Record<string, string[]> = {
  'construction-metallique': [
    '/images/metiers/construction-métallique/realisation-1.jpeg',
    '/images/metiers/construction-métallique/realisation-2.jpeg',
    '/images/metiers/construction-métallique/realisation-3.jpeg',
    '/images/metiers/construction-métallique/realisation-4.jpeg',
    '/images/metiers/construction-métallique/realisation-5.jpeg',
    '/images/metiers/construction-métallique/réalisation-6.jpeg',
    '/images/metiers/construction-métallique/realisation-7.jpeg',
  ],
  'clos-couvert-etancheite': [
    '/images/metiers/closcouvert-étanchéité/realisation-1.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-2.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-3.jpeg',
    '/images/metiers/closcouvert-étanchéité/réalisation-4.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-5.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-6.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-7.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-8.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-9.jpeg',
    '/images/metiers/closcouvert-étanchéité/realisation-10.jpeg',
  ],
  'metallerie-serrurerie': [
    '/images/metiers/métallerie-serrurerie/realisation-1.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-2.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-3.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-4.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-5.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-6.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-7.jpeg',
    '/images/metiers/métallerie-serrurerie/realisation-8.jpeg',
  ],
  'renovation-entretien': [
    '/images/metiers/rénovation-entretien/realisation-1.jpeg',
    '/images/metiers/rénovation-entretien/realisation-2.jpeg',
    '/images/metiers/rénovation-entretien/realisation-3.jpeg',
    '/images/metiers/rénovation-entretien/realisation-4.jpeg',
  ],
  'desamiantage': [
    '/images/metiers/désamiantage/realisation-1.jpeg',
    '/images/metiers/désamiantage/realisation-2.jpeg',
    '/images/metiers/désamiantage/realisation-3.jpeg',
    '/images/metiers/désamiantage/realisation-4.jpeg',
    '/images/metiers/désamiantage/realisation-5.jpeg',
  ],
  'sous-traitance-pose': [
    '/images/metiers/Sous-traitance-de-pose/realisation-1.jpg',
  ],
}

export function getMetierImages(metierId: string): string[] {
  return metiersImages[metierId] || []
}








