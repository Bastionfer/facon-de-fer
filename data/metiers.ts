export interface Metier {
  id: string
  slug: string
  title: string
  shortTitle: string
  description: string
  heroSubtitle: string
  icon: string
  benefits: {
    title: string
    description: string
  }[]
  faq: {
    question: string
    answer: string
  }[]
}

export const metiers: Metier[] = [
  {
    id: 'construction-metallique',
    slug: 'construction-metallique',
    title: 'Construction Métallique',
    shortTitle: 'Construction métallique',
    description: 'Conception, fabrication et pose de structures métalliques sur mesure. Notre bureau d\'études interne assure la maîtrise complète du process, de l\'étude technique à la réalisation, pour tous types de projets industriels, agricoles et tertiaires. La fabrication est réalisée dans notre atelier, garantissant une traçabilité et un contrôle qualité à chaque étape. Nos équipes de pose qualifiées interviennent sur la Côte Basque et le Sud-Ouest pour l\'installation et le montage des structures.',
    heroSubtitle: 'Maîtrise complète du process : études, fabrication en atelier et pose par nos équipes qualifiées.',
    icon: '🏗️',
    benefits: [
      {
        title: 'Maîtrise technique complète',
        description: 'Bureau d\'études interne, atelier de fabrication et équipes de pose pour une maîtrise totale du process.',
      },
      {
        title: 'Performance technique maîtrisée',
        description: 'Conception adaptée aux contraintes techniques et réglementaires de chaque projet.',
      },
      {
        title: 'Maîtrise des délais et des coûts',
        description: 'Planification rigoureuse et suivi de chantier pour respecter les échéances et le budget.',
      },
    ],
    faq: [
      {
        question: 'Quels types de structures métalliques réalisez-vous ?',
        answer: 'Nous réalisons des structures métalliques sur mesure adaptées à votre projet (bâtiments industriels, agricoles, tertiaires, auvents, extensions, charpentes métalliques, etc.). Le dimensionnement et les choix techniques dépendent des contraintes du site et de l\'usage final.',
      },
      {
        question: 'Proposez-vous un accompagnement de l\'étude à la pose ?',
        answer: 'Oui. Nous pouvons assurer un accompagnement complet : étude, fabrication en atelier et pose, afin de garantir une cohérence technique et une exécution maîtrisée.',
      },
      {
        question: 'Quels sont les délais moyens pour un projet ?',
        answer: 'Les délais varient selon la complexité, les validations techniques et la charge atelier. Après échange et analyse, nous vous communiquons un planning réaliste.',
      },
    ],
  },
  {
    id: 'clos-couvert-etancheite',
    slug: 'clos-couvert-etancheite',
    title: 'Clos Couvert & Étanchéité',
    shortTitle: 'Clos couvert & étanchéité',
    description: 'Solutions complètes de clos couvert et d\'étanchéité pour la protection et la durabilité des bâtiments. Notre intervention couvre l\'étanchéité de toiture, le bardage, les façades et l\'isolation thermique. Nous maîtrisons les différentes techniques et matériaux (membranes EPDM, PVC, bitume) pour proposer la solution la plus adaptée à chaque contexte. La mise en œuvre est réalisée par nos équipes qualifiées, dans le respect des normes en vigueur et des règles de l\'art.',
    heroSubtitle: 'Solutions d\'étanchéité et de clos couvert adaptées aux contraintes techniques de chaque projet.',
    icon: '🏠',
    benefits: [
      {
        title: 'Expertise technique maîtrisée',
        description: 'Maîtrise des techniques d\'étanchéité et de clos couvert adaptées aux contraintes spécifiques de chaque projet.',
      },
      {
        title: 'Durabilité et performance',
        description: 'Sélection de matériaux adaptés et mise en œuvre soignée pour garantir la longévité des installations.',
      },
      {
        title: 'Conformité réglementaire',
        description: 'Respect des normes en vigueur et des règles de l\'art pour une conformité technique garantie.',
      },
    ],
    faq: [
      {
        question: 'Sur quels éléments intervenez-vous en clos couvert ?',
        answer: 'Nous intervenons sur des solutions de protection et d\'étanchéité adaptées au bâtiment : couverture, bardage, éléments de façade et détails techniques associés, selon le besoin du projet.',
      },
      {
        question: 'Comment choisissez-vous les matériaux (membranes, panneaux, etc.) ?',
        answer: 'Le choix dépend des contraintes techniques (support, pente, exposition, usage) et des objectifs de durabilité. Nous proposons une solution cohérente après diagnostic et échanges.',
      },
      {
        question: 'Intervenez-vous en rénovation comme en neuf ?',
        answer: 'Oui. Nous pouvons intervenir en rénovation/maintenance comme sur des projets neufs, selon l\'état existant et la faisabilité technique.',
      },
    ],
  },
  {
    id: 'metallerie-serrurerie',
    slug: 'metallerie-serrurerie',
    title: 'Métallerie & Serrurerie',
    shortTitle: 'Métallerie & serrurerie',
    description: 'Fabrication et pose d\'éléments métalliques sur mesure dans notre atelier. Nous réalisons portails, clôtures, garde-corps, escaliers, rampes d\'accès et menuiseries métalliques. Chaque élément est conçu et fabriqué selon vos spécifications techniques et esthétiques. Les traitements de surface et finitions sont appliqués en atelier pour garantir la durabilité et la résistance aux intempéries. La pose est assurée par nos équipes qualifiées pour une installation conforme aux normes de sécurité.',
    heroSubtitle: 'Fabrication en atelier et pose d\'éléments métalliques sur mesure pour vos projets de métallerie et serrurerie.',
    icon: '🔧',
    benefits: [
      {
        title: 'Fabrication sur mesure maîtrisée',
        description: 'Conception et fabrication en atelier adaptées aux dimensions et contraintes techniques spécifiques.',
      },
      {
        title: 'Finitions et traitements de qualité',
        description: 'Traitements de surface et finitions appliqués en atelier pour une durabilité et une résistance optimales.',
      },
      {
        title: 'Pose professionnelle conforme',
        description: 'Installation par nos équipes qualifiées dans le respect des normes de sécurité et des règles de l\'art.',
      },
    ],
    faq: [
      {
        question: 'Réalisez-vous des ouvrages sur mesure ?',
        answer: 'Oui. Nous réalisons des ouvrages sur mesure (garde-corps, escaliers, portails, grilles, éléments métalliques spécifiques) en fonction des dimensions, contraintes et finitions souhaitées.',
      },
      {
        question: 'Quelles finitions proposez-vous ?',
        answer: 'Selon les besoins, nous pouvons proposer différentes finitions (peinture, thermolaquage, traitement anticorrosion, etc.). La solution retenue dépend de l\'environnement (intérieur/extérieur) et du rendu attendu.',
      },
      {
        question: 'Pouvez-vous intervenir sur des réparations ?',
        answer: 'Oui. Nous pouvons assurer des réparations ou remises en état lorsque c\'est techniquement possible, après évaluation de la structure existante.',
      },
    ],
  },
  {
    id: 'renovation-entretien',
    slug: 'renovation-entretien',
    title: 'Rénovation & Entretien',
    shortTitle: 'Rénovation & entretien',
    description: 'Rénovation et entretien de structures métalliques existantes pour prolonger leur durée de vie et maintenir leurs performances techniques. Nous réalisons des diagnostics approfondis pour évaluer l\'état des structures, identifier les pathologies (corrosion, déformations, usure) et définir les interventions nécessaires. Nos interventions couvrent le traitement anti-corrosion, le renforcement structurel, la réparation d\'éléments dégradés et la maintenance préventive. Chaque intervention est planifiée pour minimiser l\'impact sur l\'activité.',
    heroSubtitle: 'Diagnostic, rénovation et maintenance de structures métalliques pour optimiser leur durée de vie et leurs performances.',
    icon: '🔨',
    benefits: [
      {
        title: 'Diagnostic technique approfondi',
        description: 'Analyse de l\'état des structures pour identifier les pathologies et définir les interventions nécessaires.',
      },
      {
        title: 'Interventions techniques ciblées',
        description: 'Traitement anti-corrosion, renforcement structurel et réparation adaptés aux besoins identifiés.',
      },
      {
        title: 'Réactivité opérationnelle',
        description: 'Planification des interventions pour minimiser l\'impact sur l\'activité et respecter les contraintes opérationnelles.',
      },
    ],
    faq: [
      {
        question: 'Quels types d\'interventions réalisez-vous en rénovation ?',
        answer: 'Nous réalisons des interventions de remise en état et d\'entretien sur des structures existantes : diagnostic, réparation d\'éléments dégradés, renforts, traitement anticorrosion, selon le besoin.',
      },
      {
        question: 'Faites-vous un diagnostic avant intervention ?',
        answer: 'Oui. Un diagnostic permet d\'identifier les causes (usure, corrosion, déformations…) et de définir une intervention adaptée, durable et cohérente avec l\'usage.',
      },
      {
        question: 'Peut-on planifier les travaux pour limiter l\'impact sur l\'activité ?',
        answer: 'Oui. Lorsque c\'est possible, nous organisons l\'intervention pour réduire l\'impact (phasage, planning, contraintes d\'accès), en accord avec le client.',
      },
    ],
  },
  {
    id: 'desamiantage',
    slug: 'desamiantage',
    title: 'Désamiantage',
    shortTitle: 'Désamiantage',
    description: 'Prestations de désamiantage certifiées Qualibat pour la mise en sécurité et la dépose d\'amiante dans le respect de la réglementation en vigueur. Nous intervenons sur tous types de matériaux contenant de l\'amiante : toitures, bardages, flocages, calorifugeages. Nos équipes certifiées appliquent des protocoles stricts de sécurité et utilisent un matériel adapté pour garantir la protection des personnes et de l\'environnement. La gestion des déchets amiantés est assurée selon la réglementation, avec traçabilité complète.',
    heroSubtitle: 'Désamiantage certifié Qualibat : interventions sécurisées dans le respect de la réglementation.',
    icon: '🛡️',
    benefits: [
      {
        title: 'Certification Qualibat',
        description: 'Équipes certifiées et matériel adapté pour des interventions sécurisées conformes à la réglementation.',
      },
      {
        title: 'Conformité réglementaire garantie',
        description: 'Respect strict de la réglementation en vigueur sur le désamiantage et la gestion des déchets amiantés.',
      },
      {
        title: 'Sécurité et traçabilité',
        description: 'Protocoles stricts de sécurité et traçabilité complète des interventions et des déchets.',
      },
    ],
    faq: [
      {
        question: 'Intervenez-vous sur des chantiers avec contraintes réglementaires ?',
        answer: 'Oui, lorsque le cadre du chantier l\'exige. Les modalités d\'intervention dépendent du diagnostic et des procédures applicables au projet.',
      },
      {
        question: 'Comment se déroule une intervention typique ?',
        answer: 'En général, l\'intervention suit des étapes : analyse du besoin, préparation du chantier, mise en sécurité, intervention encadrée, puis restitution du site. Les détails varient selon le contexte.',
      },
      {
        question: 'Proposez-vous un accompagnement en amont ?',
        answer: 'Oui. Nous pouvons échanger en amont pour cadrer le besoin, comprendre les contraintes du site et définir l\'organisation la plus adaptée.',
      },
    ],
  },
  {
    id: 'sous-traitance-pose',
    slug: 'sous-traitance-pose',
    title: 'Sous-traitance de Pose',
    shortTitle: 'Sous-traitance de pose',
    description: 'Mise à disposition d\'équipes qualifiées pour la pose de structures métalliques et d\'éléments de clos couvert. Nos équipes expérimentées interviennent en sous-traitance pour le montage et l\'installation de structures, bardages, toitures et éléments métalliques. Nous intervenons principalement sur la Côte Basque et le Sud-Ouest, avec une capacité d\'adaptation aux contraintes de planning et de chantier. Les interventions sont réalisées dans le respect des normes de sécurité et des règles de l\'art, avec un suivi de chantier rigoureux.',
    heroSubtitle: 'Équipes qualifiées pour la pose de structures métalliques et d\'éléments de clos couvert en sous-traitance.',
    icon: '👷',
    benefits: [
      {
        title: 'Équipes qualifiées et expérimentées',
        description: 'Personnel formé et expérimenté pour des poses de qualité conforme aux règles de l\'art.',
      },
      {
        title: 'Réactivité opérationnelle',
        description: 'Disponibilité et flexibilité pour s\'adapter aux contraintes de planning et de chantier.',
      },
      {
        title: 'Sécurité et conformité',
        description: 'Respect des normes de sécurité et prévention des risques sur chantier, avec suivi rigoureux.',
      },
    ],
    faq: [
      {
        question: 'Quels types de poses pouvez-vous prendre en charge ?',
        answer: 'Nous pouvons intervenir en sous-traitance de pose sur des ouvrages métalliques selon le périmètre défini : montage, ajustements, finitions, dans le respect des contraintes de chantier.',
      },
      {
        question: 'Travaillez-vous avec des entreprises partenaires ?',
        answer: 'Oui. Nous pouvons collaborer avec des entreprises et maîtres d\'œuvre, avec une communication claire sur le planning, le périmètre et les exigences de qualité.',
      },
      {
        question: 'Comment sécurisez-vous la coordination chantier ?',
        answer: 'Une bonne coordination passe par un cadrage précis (plans, accès, planning, moyens de levage, points de contrôle). Nous validons ces éléments avant intervention.',
      },
    ],
  },
]

export function getMetierBySlug(slug: string): Metier | undefined {
  return metiers.find((m) => m.slug === slug)
}

