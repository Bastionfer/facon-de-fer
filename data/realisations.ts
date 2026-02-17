export interface Realisation {
  id: string
  slug: string
  title: string
  location: string
  year: number
  clientType: 'Industriel' | 'Agricole' | 'Tertiaire'
  projectType: string
  services: string[]
  description: string
  details?: {
    surface?: string
    structure?: string
    envelope?: string
    specificities?: string
  }
  context?: string
  mission?: string
  images: string[]
  metierIds?: string[]
  seo?: {
    title?: string
    description?: string
  }
}

export const realisations: Realisation[] = [
  {
    id: 'halle-industrielle-anglet',
    slug: 'halle-industrielle-anglet',
    title: 'Construction d\'une halle industrielle',
    location: 'Anglet (64)',
    year: 2023,
    clientType: 'Industriel',
    projectType: 'Bâtiment industriel',
    services: ['Construction métallique', 'Clos couvert', 'Bardage', 'Couverture'],
    description: 'Réalisation complète d\'une halle industrielle comprenant la conception, la fabrication et la pose de la charpente métallique, ainsi que la mise en œuvre du clos couvert.',
    details: {
      surface: '1 200 m²',
      structure: 'Charpente métallique',
      envelope: 'Bardage acier double peau, couverture bac acier',
      specificities: 'Délais contraints, coordination multi-lots',
    },
    context: 'Projet industriel nécessitant un espace de production important avec des contraintes de délais serrés.',
    mission: 'Conception, fabrication et pose de la charpente métallique, réalisation du bardage et de la couverture avec coordination des différents lots.',
    images: [
      '/images/realisations/réalisation 1.jpg',
      '/images/realisations/halle-anglet-01.jpg',
      '/images/realisations/halle-anglet-02.jpg',
      '/images/realisations/halle-anglet-03.jpg',
    ],
    metierIds: ['construction-metallique', 'clos-couvert-etancheite'],
    seo: {
      title: 'Construction métallique d\'une halle industrielle à Anglet | Façon de Fer',
      description: 'Façon de Fer a réalisé la construction métallique complète d\'une halle industrielle à Anglet : charpente, bardage et couverture.',
    },
  },
  {
    id: 'hangar-agricole-bayonne',
    slug: 'hangar-agricole-bayonne',
    title: 'Hangar agricole - Bayonne',
    location: 'Bayonne (64)',
    year: 2023,
    clientType: 'Agricole',
    projectType: 'Hangar agricole',
    services: ['Construction métallique', 'Clos couvert', 'Bardage'],
    description: 'Construction d\'un hangar agricole de 800m² avec charpente métallique et bardage.',
    details: {
      surface: '800 m²',
      structure: 'Charpente métallique',
      envelope: 'Bardage acier',
    },
    context: 'Projet de stockage pour exploitation agricole nécessitant un espace couvert important.',
    mission: 'Conception, fabrication et pose de la charpente métallique, réalisation du bardage et de la couverture.',
    images: ['/images/realisations/hangar-1.jpg'],
    metierIds: ['construction-metallique', 'clos-couvert-etancheite'],
  },
  {
    id: 'extension-batiment-industriel-biarritz',
    slug: 'extension-batiment-industriel-biarritz',
    title: 'Extension bâtiment industriel - Biarritz',
    location: 'Biarritz (64)',
    year: 2023,
    clientType: 'Industriel',
    projectType: 'Extension bâtiment',
    services: ['Construction métallique', 'Clos couvert'],
    description: 'Extension de 500m² d\'un bâtiment industriel avec structure métallique.',
    details: {
      surface: '500 m²',
      structure: 'Structure métallique',
    },
    context: 'Besoin d\'agrandissement pour augmenter la capacité de production.',
    mission: 'Étude, fabrication et pose de la structure métallique, réalisation du clos couvert.',
    images: ['/images/realisations/extension-1.jpg'],
    metierIds: ['construction-metallique'],
  },
  {
    id: 'desamiantage-toiture-anglet',
    slug: 'desamiantage-toiture-anglet',
    title: 'Désamiantage toiture - Anglet',
    location: 'Anglet (64)',
    year: 2023,
    clientType: 'Industriel',
    projectType: 'Désamiantage',
    services: ['Désamiantage'],
    description: 'Désamiantage complet d\'une toiture industrielle de 1200m².',
    details: {
      surface: '1 200 m²',
    },
    context: 'Mise en sécurité d\'un bâtiment industriel avant rénovation.',
    mission: 'Désamiantage certifié avec évacuation conforme des déchets amiantés.',
    images: ['/images/realisations/desamiantage-1.jpg'],
    metierIds: ['desamiantage'],
  },
  {
    id: 'portail-garde-corps-saint-jean-de-luz',
    slug: 'portail-garde-corps-saint-jean-de-luz',
    title: 'Portail et garde-corps - Saint-Jean-de-Luz',
    location: 'Saint-Jean-de-Luz (64)',
    year: 2023,
    clientType: 'Tertiaire',
    projectType: 'Métallerie',
    services: ['Métallerie & serrurerie'],
    description: 'Fabrication et pose de portail et garde-corps pour bâtiment tertiaire.',
    context: 'Rénovation de l\'accès principal d\'un bâtiment tertiaire.',
    mission: 'Conception sur-mesure, fabrication et pose de portail et garde-corps.',
    images: ['/images/realisations/metallerie-1.jpg'],
    metierIds: ['metallerie-serrurerie'],
  },
  {
    id: 'renovation-charpente-urrugne',
    slug: 'renovation-charpente-urrugne',
    title: 'Rénovation charpente - Urrugne',
    location: 'Urrugne (64)',
    year: 2022,
    clientType: 'Agricole',
    projectType: 'Rénovation',
    services: ['Rénovation & entretien', 'Construction métallique'],
    description: 'Rénovation complète de la charpente métallique d\'un bâtiment agricole.',
    context: 'Charpente vieillissante nécessitant une rénovation pour assurer la pérennité du bâtiment.',
    mission: 'Diagnostic, renforcement et remplacement des éléments défectueux, traitement anti-corrosion.',
    images: ['/images/realisations/renovation-1.jpg'],
    metierIds: ['renovation-entretien', 'construction-metallique'],
  },
  {
    id: 'batiment-tertiaire-bayonne',
    slug: 'batiment-tertiaire-bayonne',
    title: 'Bâtiment tertiaire - Bayonne',
    location: 'Bayonne (64)',
    year: 2022,
    clientType: 'Tertiaire',
    projectType: 'Bâtiment tertiaire',
    services: ['Construction métallique', 'Clos couvert'],
    description: 'Construction neuve d\'un bâtiment tertiaire de 600m² avec structure métallique.',
    details: {
      surface: '600 m²',
      structure: 'Structure métallique',
    },
    context: 'Projet de construction neuve pour bureaux et locaux commerciaux.',
    mission: 'Conception complète, fabrication et pose de la structure métallique, clos couvert.',
    images: ['/images/realisations/tertiaire-1.jpg'],
    metierIds: ['construction-metallique', 'clos-couvert-etancheite'],
  },
]

export function getRealisationBySlug(slug: string): Realisation | undefined {
  return realisations.find((r) => r.slug === slug)
}

export function getRealisationsByMetier(metierId: string): Realisation[] {
  return realisations.filter((r) => r.metierIds?.includes(metierId) || false)
}

export function getRealisationsByFilter(
  clientType?: string,
  service?: string
): Realisation[] {
  return realisations.filter((r) => {
    if (clientType && r.clientType.toLowerCase() !== clientType.toLowerCase()) return false
    if (service && !r.services.some((s) => s.toLowerCase().includes(service.toLowerCase()))) return false
    return true
  })
}

