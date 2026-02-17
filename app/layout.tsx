import type { Metadata } from 'next'
import './globals.css'
import StructuredData from '@/components/StructuredData'
import FloatingCallButton from '@/components/FloatingCallButton'
import Loader from '@/components/Loader'
import RecruitmentSlider from '@/components/RecruitmentSlider'

export const metadata: Metadata = {
  title: {
    default: 'Façon de Fer - Construction Métallique Côte Basque & Sud-Ouest',
    template: '%s | Façon de Fer',
  },
  description: 'Spécialiste de la construction métallique, clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest. Bureau d\'études, atelier de fabrication et équipes de pose.',
  keywords: ['construction métallique', 'Côte Basque', 'Sud-Ouest', 'métallerie', 'désamiantage', 'charpente métallique'],
  authors: [{ name: 'Façon de Fer' }],
  icons: {
    icon: '/logo1.jpeg.png',
    shortcut: '/logo1.jpeg.png',
    apple: '/logo1.jpeg.png',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://www.facondefer.fr',
    siteName: 'Façon de Fer',
    title: 'Façon de Fer - Construction Métallique Côte Basque & Sud-Ouest',
    description: 'Spécialiste de la construction métallique, clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest.',
    images: [
      {
        url: '/logo1.jpeg.png',
        width: 1200,
        height: 630,
        alt: 'Façon de Fer',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Façon de Fer',
  description: 'Spécialiste de la construction métallique, clos couvert, métallerie et désamiantage sur la Côte Basque et le Sud-Ouest.',
  url: 'https://www.facondefer.fr',
  telephone: '+33559703386',
  email: 'assistante@facondefer.fr',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'PA de Lahonce, 192 rue Sagardy',
    addressLocality: 'Lahonce',
    postalCode: '64990',
    addressRegion: 'Nouvelle-Aquitaine',
    addressCountry: 'FR',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: '43.4832',
      longitude: '-1.5586',
    },
    geoRadius: {
      '@type': 'Distance',
      name: 'Côte Basque & Sud-Ouest',
    },
  },
  serviceType: [
    'Construction métallique',
    'Clos couvert & étanchéité',
    'Métallerie & serrurerie',
    'Rénovation & entretien',
    'Désamiantage',
    'Sous-traitance de pose',
  ],
  foundingDate: '2000',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      {/* Certains navigateurs/extension injectent des attributs (ex: cz-shortcut-listen) ; suppressHydrationWarning évite les faux warnings de mismatch. */}
      <body suppressHydrationWarning>
        <Loader />
        <StructuredData data={localBusinessSchema} />
        {children}
        <FloatingCallButton />
        <RecruitmentSlider />
      </body>
    </html>
  )
}

